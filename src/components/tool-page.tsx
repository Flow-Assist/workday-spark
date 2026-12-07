import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

/** Shared page frame for the form-based tools: heading, then form and result side by side. */
export function ToolPage({
  icon: Icon,
  title,
  description,
  form,
  result,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
  form: ReactNode;
  result: ReactNode;
}) {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
      <header className="mb-6 flex items-start gap-3">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand-soft-gradient text-primary">
          <Icon className="size-5" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <h1 className="text-2xl font-bold sm:text-3xl">{title}</h1>
          <p className="mt-1 text-sm text-muted-foreground sm:text-base">{description}</p>
        </div>
      </header>
      <div className="grid gap-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <section className="rounded-2xl border bg-card p-5 shadow-card sm:p-6">{form}</section>
        {result}
      </div>
    </div>
  );
}
