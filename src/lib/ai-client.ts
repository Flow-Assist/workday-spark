import type { AiRequest } from "./ai-schema";

/** Calls /api/ai and reports text as it arrives. Rejects with a readable message on failure. */
export async function streamAi(
  payload: AiRequest,
  opts: { signal: AbortSignal; onDelta: (chunk: string) => void },
): Promise<void> {
  const res = await fetch("/api/ai", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    signal: opts.signal,
  });

  if (!res.ok || !res.body) {
    let message = "Something went wrong while generating. Please try again.";
    try {
      const data: unknown = await res.json();
      if (data && typeof data === "object" && "error" in data && typeof data.error === "string") {
        message = data.error;
      }
    } catch {
      // keep the default message
    }
    throw new Error(message);
  }

  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    const chunk = decoder.decode(value, { stream: true });
    if (chunk) opts.onDelta(chunk);
  }
}

export function isAbort(error: unknown): boolean {
  return error instanceof DOMException && error.name === "AbortError";
}
