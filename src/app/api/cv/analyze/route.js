import { chat } from "@tanstack/ai";
import { createGeminiChat } from "@tanstack/ai-gemini";
import { googleSearchTool } from "@tanstack/ai-gemini/tools";

const PROFILE_SCHEMA = {
    type: "object",
    properties: {
        category: {
            type: "string",
            description:
                "Primary professional category, e.g. 'Software Engineering', 'Data Science', 'Product Design'.",
        },
        subCategories: {
            type: "array",
            description: "More specific specialisations within the main category.",
            items: { type: "string" },
        },
        skills: {
            type: "array",
            description: "Concrete skills, tools, frameworks, and languages.",
            items: { type: "string" },
        },
        seniorityLevel: {
            type: "string",
            enum: ["intern", "junior", "mid", "senior", "lead", "principal"],
        },
        experienceYears: {
            type: "number",
            description: "Total years of professional experience, best estimate.",
        },
        summary: {
            type: "string",
            description: "A 1-2 sentence professional summary of the candidate.",
        },
    },
    required: [
        "category",
        "subCategories",
        "skills",
        "seniorityLevel",
        "experienceYears",
        "summary",
    ],
};

const ALLOWED_MIME = new Set([
    "application/pdf",
    "text/plain",
    "text/markdown",
]);

async function collectStreamText(stream) {
    let text = "";
    for await (const chunk of stream) {
        if (chunk.type === "TEXT_MESSAGE_CONTENT" && chunk.delta) {
            text += chunk.delta;
        }
        if (chunk.type === "RUN_ERROR") {
            throw new Error(chunk.error?.message ?? "Stream error");
        }
    }
    return text;
}

function parseJsonLoose(text) {
    try {
        return JSON.parse(text);
    } catch {}
    const fence = text.match(/```(?:json)?\s*([\s\S]*?)```/i);
    if (fence) {
        try {
            return JSON.parse(fence[1]);
        } catch {}
    }
    const first = text.indexOf("{");
    const last = text.lastIndexOf("}");
    if (first !== -1 && last > first) {
        try {
            return JSON.parse(text.slice(first, last + 1));
        } catch {}
    }
    return null;
}

async function extractProfile({ apiKey, mimeType, base64 }) {
    const adapter = createGeminiChat("gemini-2.5-flash", apiKey);
    const stream = chat({
        adapter,
        systemPrompts: [
            "You are a CV/resume analyzer. Read the attached CV carefully and return ONLY a JSON object that matches the requested schema. Be concise and concrete. Skills should be normalised (e.g. 'React' not 'ReactJS').",
        ],
        messages: [
            {
                role: "user",
                content: [
                    {
                        type: "text",
                        content: "Analyse this CV and produce the structured profile.",
                    },
                    {
                        type: "document",
                        source: { type: "data", value: base64, mimeType },
                    },
                ],
            },
        ],
        modelOptions: {
            responseMimeType: "application/json",
            responseJsonSchema: PROFILE_SCHEMA,
        },
    });

    const text = await collectStreamText(stream);
    const profile = parseJsonLoose(text);
    if (!profile) {
        throw new Error("Profile extraction did not return valid JSON");
    }
    return profile;
}

async function suggestTopics({ apiKey, profile }) {
    const adapter = createGeminiChat("gemini-2.5-flash", apiKey);
    const stream = chat({
        adapter,
        tools: [googleSearchTool()],
        systemPrompts: [
            "You are a learning coach. Use Google Search to find current, high-quality reading material tailored to the user's professional profile. Prefer recent articles, official docs, well-known engineering blogs, and books. Return the final answer as a single JSON object with shape: { \"topics\": [ { \"topic\": string, \"reason\": string, \"resources\": [ { \"title\": string, \"url\": string } ] } ] }. Output only the JSON object — no prose, no code fences.",
        ],
        messages: [
            {
                role: "user",
                content: `Suggest 6-10 reading topics for someone with this profile. For each topic, include 1-3 concrete resources you actually found via search.\n\nProfile:\n${JSON.stringify(
                    profile,
                    null,
                    2,
                )}`,
            },
        ],
    });

    const text = await collectStreamText(stream);
    const parsed = parseJsonLoose(text);
    if (!parsed || !Array.isArray(parsed.topics)) {
        return [];
    }
    return parsed.topics;
}

function topicsErrorMessage(error) {
    const raw = error instanceof Error ? error.message : String(error);
    if (raw.includes("RESOURCE_EXHAUSTED") || raw.includes("429")) {
        return "Reading suggestions skipped — Gemini quota exceeded. Try again later.";
    }
    return "Reading suggestions unavailable right now.";
}

export async function POST(request) {
    if (!process.env.GEMINI_API_KEY) {
        return Response.json(
            { error: "GEMINI_API_KEY not configured" },
            { status: 500 },
        );
    }

    let formData;
    try {
        formData = await request.formData();
    } catch {
        return Response.json(
            { error: "Expected multipart/form-data" },
            { status: 400 },
        );
    }

    const file = formData.get("file");
    if (!file || typeof file === "string") {
        return Response.json({ error: "No file uploaded" }, { status: 400 });
    }

    const mimeType = file.type || "application/pdf";
    if (!ALLOWED_MIME.has(mimeType)) {
        return Response.json(
            { error: `Unsupported file type: ${mimeType}. Use PDF, TXT, or MD.` },
            { status: 415 },
        );
    }

    const MAX_BYTES = 10 * 1024 * 1024;
    if (file.size > MAX_BYTES) {
        return Response.json(
            { error: "File exceeds 10MB limit" },
            { status: 413 },
        );
    }

    const arrayBuffer = await file.arrayBuffer();
    const base64 = Buffer.from(arrayBuffer).toString("base64");
    const apiKey = process.env.GEMINI_API_KEY;

    let profile;
    try {
        profile = await extractProfile({ apiKey, mimeType, base64 });
    } catch (error) {
        return Response.json(
            {
                error:
                    error instanceof Error ? error.message : "An error occurred",
            },
            { status: 500 },
        );
    }

    let suggestedTopics = [];
    let topicsError;
    try {
        suggestedTopics = await suggestTopics({ apiKey, profile });
    } catch (error) {
        topicsError = topicsErrorMessage(error);
    }

    return Response.json({
        profile: { ...profile, suggestedTopics },
        ...(topicsError ? { topicsError } : {}),
    });
}
