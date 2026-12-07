import { ShieldAlert } from "lucide-react";

export function AiDisclaimer() {
  return (
    <footer
      role="note"
      aria-label="Responsible AI disclaimer"
      className="shrink-0 border-t bg-brand-soft px-4 py-2.5 sm:px-6"
    >
      <p className="mx-auto flex max-w-5xl items-start gap-2 text-xs leading-relaxed text-accent-foreground">
        <ShieldAlert className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
        <span>
          <strong className="font-semibold">Responsible AI:</strong> AI-generated content may be inaccurate.
          Review before use and do not enter confidential information.
        </span>
      </p>
    </footer>
  );
}
