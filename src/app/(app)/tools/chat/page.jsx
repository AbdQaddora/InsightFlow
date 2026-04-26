"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { useChat, fetchServerSentEvents } from "@tanstack/ai-react";
import ChatMessage from "@/components/chat/ChatMessage";
import ChatComposer from "@/components/chat/ChatComposer";

export default function ChatPage() {
  const { messages, sendMessage, isLoading, error, stop, clear } = useChat({
    connection: fetchServerSentEvents("/api/chat"),
  });

  const scrollRef = useRef(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, isLoading]);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-start justify-between">
        <div>
          <Link
            href="/tools"
            className="text-xs text-zinc-500 transition hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50"
          >
            ← Tools
          </Link>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight">
            Chat Bot
          </h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Streaming chat powered by Gemini.
          </p>
        </div>
        {messages.length > 0 && (
          <button
            type="button"
            onClick={clear}
            className="h-8 rounded-lg border border-black/[.1] px-3 text-xs font-medium transition hover:bg-black/[.04] dark:border-white/[.12] dark:hover:bg-white/[.04]"
          >
            New chat
          </button>
        )}
      </div>

      <div
        ref={scrollRef}
        className="flex h-[60vh] flex-col gap-3 overflow-y-auto rounded-2xl border border-black/[.08] bg-zinc-50 p-4 dark:border-white/[.08] dark:bg-zinc-900/40"
      >
        {messages.length === 0 ? (
          <div className="m-auto max-w-sm text-center text-sm text-zinc-500 dark:text-zinc-400">
            Start a conversation. Press <kbd className="rounded bg-black/[.06] px-1.5 py-0.5 text-xs dark:bg-white/[.08]">Enter</kbd> to send,
            {" "}<kbd className="rounded bg-black/[.06] px-1.5 py-0.5 text-xs dark:bg-white/[.08]">Shift+Enter</kbd> for newline.
          </div>
        ) : (
          messages.map((m) => <ChatMessage key={m.id} message={m} />)
        )}
        {isLoading &&
          messages[messages.length - 1]?.role === "user" && (
            <div className="flex w-full justify-start">
              <div className="rounded-2xl bg-white px-4 py-2.5 text-sm ring-1 ring-black/[.06] dark:bg-zinc-900 dark:ring-white/[.08]">
                <span className="inline-flex gap-1">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-zinc-400" />
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-zinc-400 [animation-delay:120ms]" />
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-zinc-400 [animation-delay:240ms]" />
                </span>
              </div>
            </div>
          )}
      </div>

      {error && (
        <div className="rounded-xl border border-red-500/30 bg-red-500/[.06] px-3 py-2 text-sm text-red-600 dark:text-red-400">
          {error.message}
        </div>
      )}

      <ChatComposer
        onSend={(text) => sendMessage(text)}
        isLoading={isLoading}
        onStop={stop}
      />
    </div>
  );
}
