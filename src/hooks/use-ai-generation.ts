import { useCallback, useEffect, useRef, useState } from "react";
import { isAbort, streamAi } from "@/lib/ai-client";
import type { AiRequest } from "@/lib/ai-schema";

export type GenerationStatus = "idle" | "submitted" | "streaming" | "error";

/** One-shot generation for the tool pages: streams into an editable text value. */
export function useAiGeneration() {
  const [output, setOutput] = useState("");
  const [status, setStatus] = useState<GenerationStatus>("idle");
  const [error, setError] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => () => abortRef.current?.abort(), []);

  const generate = useCallback(async (payload: AiRequest) => {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    setOutput("");
    setError(null);
    setStatus("submitted");
    try {
      await streamAi(payload, {
        signal: controller.signal,
        onDelta: (chunk) => {
          setStatus("streaming");
          setOutput((prev) => prev + chunk);
        },
      });
      setStatus("idle");
    } catch (err) {
      if (controller.signal.aborted || isAbort(err)) {
        if (abortRef.current === controller) setStatus("idle");
        return;
      }
      setError(
        err instanceof Error && err.message && !/network|stream|fetch/i.test(err.message)
          ? err.message
          : "The connection was interrupted. Anything already written is kept below.",
      );
      setStatus("error");
    }
  }, []);

  const stop = useCallback(() => {
    abortRef.current?.abort();
    setStatus("idle");
  }, []);

  return { output, setOutput, status, error, generate, stop };
}
