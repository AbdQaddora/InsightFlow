import { chat, toServerSentEventsResponse } from "@tanstack/ai";
import { createGeminiChat } from "@tanstack/ai-gemini";

export async function POST(request) {
    if (!process.env.GEMINI_API_KEY) {
        return new Response(
            JSON.stringify({ error: "GEMINI_API_KEY not configured" }),
            { status: 500, headers: { "Content-Type": "application/json" } },
        );
    }

    const { messages } = await request.json();

    const abortController = new AbortController();
    request.signal?.addEventListener("abort", () => abortController.abort());

    try {
        const adapter = createGeminiChat(
            "gemini-2.5-flash",
            process.env.GEMINI_API_KEY,
        );

        const stream = chat({
            adapter,
            messages,
            systemPrompts: [
                "You are a helpful, concise assistant inside a Next.js tools dashboard.",
            ],
            abortController,
        });

        return toServerSentEventsResponse(stream, { abortController });
    } catch (error) {
        return new Response(
            JSON.stringify({
                error: error instanceof Error ? error.message : "An error occurred",
            }),
            { status: 500, headers: { "Content-Type": "application/json" } },
        );
    }
}
