import { Check, Copy, RefreshCw, Square } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Shimmer } from "@/components/ai-elements/shimmer";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import type { GenerationStatus } from "@/hooks/use-ai-generation";

/** Shows an AI result in an editable box with Copy and Regenerate. */
export function OutputPanel({
  title,
  emptyHint,
  value,
  onChange,
  status,
  error,
  onRegenerate,
  onStop,
  canRegenerate,
}: {
  title: string;
  emptyHint: string;
  value: string;
  onChange: (value: string) => void;
  status: GenerationStatus;
  error: string | null;
  onRegenerate: () => void;
  onStop: () => void;
  canRegenerate: boolean;
}) {
  const [copied, setCopied] = useState(false);
  const busy = status === "submitted" || status === "streaming";
  const hasText = value.trim().length > 0;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      toast.success("Copied to clipboard");
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      toast.error("Couldn't copy. Select the text and copy it manually.");
    }
  };

  return (
    <section
      aria-label={title}
      className="flex min-h-[26rem] flex-col rounded-2xl border bg-card shadow-card"
    >
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-b px-5 py-3">
        <div className="min-w-0">
          <h2 className="truncate text-base font-semibold">{title}</h2>
          <p className="truncate text-xs text-muted-foreground">
            {busy ? "Writing…" : hasText ? "Edit the text directly before you use it" : "AI-generated, fully editable"}
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-1.5">
          {busy ? (
            <Button type="button" variant="outline" size="sm" onClick={onStop}>
              <Square /> Stop
            </Button>
          ) : (
            <>
              <Button type="button" variant="outline" size="sm" onClick={copy} disabled={!hasText}>
                {copied ? <Check /> : <Copy />}
                <span className="sr-only sm:not-sr-only">Copy</span>
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={onRegenerate}
                disabled={!canRegenerate}
              >
                <RefreshCw />
                <span className="sr-only sm:not-sr-only">Regenerate</span>
              </Button>
            </>
          )}
        </div>
      </div>

      {error ? (
        <p role="alert" className="border-b bg-destructive/10 px-5 py-2.5 text-sm text-destructive">
          {error}
        </p>
      ) : null}

      <div className="relative flex flex-1 flex-col p-3">
        {status === "submitted" ? (
          <div className="flex flex-1 items-center justify-center">
            <Shimmer className="text-sm">Thinking through your request…</Shimmer>
          </div>
        ) : hasText || busy ? (
          <Textarea
            aria-label={`${title} (editable)`}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            readOnly={busy}
            spellCheck
            className="min-h-[20rem] flex-1 resize-none border-0 bg-transparent p-2 text-sm leading-relaxed shadow-none focus-visible:ring-0"
          />
        ) : (
          <div className="flex flex-1 items-center justify-center rounded-xl border border-dashed bg-muted/50 p-6 text-center">
            <p className="max-w-xs text-sm text-muted-foreground">{emptyHint}</p>
          </div>
        )}
      </div>
    </section>
  );
}
