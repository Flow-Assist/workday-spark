import { createFileRoute } from "@tanstack/react-router";
import type { ChatStatus } from "ai";
import { Check, Copy, RotateCcw } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import {
  Conversation,
  ConversationContent,
  ConversationScrollButton,
} from "@/components/ai-elements/conversation";
import { Message, MessageAction, MessageActions, MessageContent, MessageResponse } from "@/components/ai-elements/message";
import {
  PromptInput,
  PromptInputFooter,
  PromptInputSubmit,
  PromptInputTextarea,
  type PromptInputMessage,
} from "@/components/ai-elements/prompt-input";
import { Shimmer } from "@/components/ai-elements/shimmer";
import { BrandMark } from "@/components/brand-mark";
import { Button } from "@/components/ui/button";
import { isAbort, streamAi } from "@/lib/ai-client";

export const Route = createFileRoute("/chat")({
  head: () => ({
    meta: [
      { title: "AI Chat | AI Workplace Productivity Assistant" },
      { name: "description", content: "Chat with an AI workplace assistant about writing, planning, meetings and priorities." },
      { property: "og:title", content: "AI Workplace Chat" },
      { property: "og:description", content: "Chat with an AI workplace assistant about writing, planning, meetings and priorities." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ChatPage,
});

type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  parts: { type: "text"; text: string }[];
};

const textOf = (m: ChatMessage) => m.parts.map((p) => p.text).join("");

const suggestions = [
  "Draft an agenda for a 30-minute project kickoff",
  "How do I push back on an unrealistic deadline politely?",
  "Give me a template for a weekly status update",
  "Help me prepare for my performance review",
];

function ChatPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [status, setStatus] = useState<ChatStatus>("ready");
  const [error, setError] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const idRef = useRef(0);
  const busy = status === "submitted" || status === "streaming";

  useEffect(() => () => abortRef.current?.abort(), []);
  useEffect(() => {
    if (!busy) inputRef.current?.focus();
  }, [busy]);

  const send = useCallback(
    async (raw: string) => {
      const text = raw.trim();
      if (!text || busy) return;
      const userMessage: ChatMessage = {
        id: `m${++idRef.current}`,
        role: "user",
        parts: [{ type: "text", text }],
      };
      const assistantId = `m${++idRef.current}`;
      const history = [...messages, userMessage];
      setMessages(history);
      setError(null);
      setStatus("submitted");

      const controller = new AbortController();
      abortRef.current = controller;
      try {
        await streamAi(
          {
            tool: "chat",
            messages: history.slice(-30).map((m) => ({ role: m.role, text: textOf(m).slice(0, 12000) })),
          },
          {
            signal: controller.signal,
            onDelta: (chunk) => {
              setStatus("streaming");
              setMessages((prev) => {
                const lastMessage = prev[prev.length - 1];
                if (lastMessage && lastMessage.id === assistantId) {
                  return [
                    ...prev.slice(0, -1),
                    { ...lastMessage, parts: [{ type: "text", text: textOf(lastMessage) + chunk }] },
                  ];
                }
                return [...prev, { id: assistantId, role: "assistant", parts: [{ type: "text", text: chunk }] }];
              });
            },
          },
        );
        setStatus("ready");
      } catch (err) {
        if (controller.signal.aborted || isAbort(err)) {
          setStatus("ready");
          return;
        }
        setError(
          err instanceof Error && err.message && !/network|stream|fetch/i.test(err.message)
            ? err.message
            : "The connection was interrupted. Please send your message again.",
        );
        setStatus("error");
      }
    },
    [busy, messages],
  );

  const stop = () => {
    abortRef.current?.abort();
    setStatus("ready");
  };

  const reset = () => {
    abortRef.current?.abort();
    setMessages([]);
    setError(null);
    setStatus("ready");
    inputRef.current?.focus();
  };

  const copy = async (m: ChatMessage) => {
    try {
      await navigator.clipboard.writeText(textOf(m));
      setCopiedId(m.id);
      window.setTimeout(() => setCopiedId(null), 1500);
    } catch {
      toast.error("Couldn't copy. Select the text and copy it manually.");
    }
  };

  const onSubmit = (message: PromptInputMessage) => {
    void send(message.text);
  };

  return (
    <div className="mx-auto flex h-full w-full max-w-3xl flex-col px-3 sm:px-6">
      <div className="grid shrink-0 grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <BrandMark className="size-8 rounded-lg" />
          <div className="min-w-0">
            <h1 className="truncate text-base font-bold">AI Workplace Chat</h1>
            <p className="truncate text-xs text-muted-foreground">This conversation isn't saved</p>
          </div>
        </div>
        <Button type="button" variant="outline" size="sm" onClick={reset} disabled={messages.length === 0}>
          <RotateCcw /> New chat
        </Button>
      </div>

      <Conversation className="min-h-0 flex-1">
        <ConversationContent className="px-0">
          {messages.length === 0 ? (
            <div className="flex flex-col items-center px-2 py-8 text-center sm:py-14">
              <BrandMark className="size-14 rounded-2xl" />
              <h2 className="mt-5 text-2xl font-bold">How can I help with your workday?</h2>
              <p className="mt-2 max-w-md text-sm text-muted-foreground">
                Ask about writing, planning, meetings or priorities. Try one of these to get started.
              </p>
              <div className="mt-6 grid w-full gap-2 sm:grid-cols-2">
                {suggestions.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => void send(s)}
                    className="rounded-xl border bg-card px-4 py-3 text-left text-sm font-medium shadow-card transition hover:border-primary/40 hover:bg-accent focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            messages.map((m) => (
              <Message key={m.id} from={m.role}>
                <MessageContent className="group-[.is-user]:rounded-2xl group-[.is-user]:bg-primary group-[.is-user]:text-primary-foreground">
                  {m.parts.map((part, i) =>
                    m.role === "assistant" ? (
                      <MessageResponse key={i}>{part.text}</MessageResponse>
                    ) : (
                      <p key={i} className="whitespace-pre-wrap">
                        {part.text}
                      </p>
                    ),
                  )}
                </MessageContent>
                {m.role === "assistant" && !(busy && m === messages[messages.length - 1]) ? (
                  <MessageActions>
                    <MessageAction tooltip="Copy reply" label="Copy reply" onClick={() => void copy(m)}>
                      {copiedId === m.id ? <Check /> : <Copy />}
                    </MessageAction>
                  </MessageActions>
                ) : null}
              </Message>
            ))
          )}
          {status === "submitted" ? (
            <Message from="assistant">
              <MessageContent>
                <Shimmer className="text-sm">Thinking…</Shimmer>
              </MessageContent>
            </Message>
          ) : null}
          {error ? (
            <p role="alert" className="rounded-xl bg-destructive/10 px-4 py-2.5 text-sm text-destructive">
              {error}
            </p>
          ) : null}
        </ConversationContent>
        <ConversationScrollButton />
      </Conversation>

      <div className="shrink-0 pb-3 pt-2">
        <PromptInput onSubmit={onSubmit}>
          <PromptInputTextarea
            ref={inputRef}
            autoFocus
            aria-label="Message the assistant"
            placeholder="Ask your workplace assistant…"
          />
          <PromptInputFooter className="justify-end">
            <PromptInputSubmit status={status === "error" ? "ready" : status} onStop={stop} />
          </PromptInputFooter>
        </PromptInput>
      </div>
    </div>
  );
}
