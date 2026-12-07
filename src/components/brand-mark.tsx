import { cn } from "@/lib/utils";

/** The app's logo: a prioritised list with a completed tick, on the brand gradient. */
export function BrandMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex size-9 shrink-0 items-center justify-center rounded-xl bg-brand-gradient shadow-glow",
        className,
      )}
    >
      <svg viewBox="0 0 64 64" className="size-full">
        <rect x="15" y="17" width="34" height="7" rx="3.5" fill="currentColor" className="text-primary-foreground" />
        <rect x="15" y="29" width="24" height="7" rx="3.5" fill="currentColor" opacity=".85" className="text-primary-foreground" />
        <rect x="15" y="41" width="14" height="7" rx="3.5" fill="currentColor" opacity=".7" className="text-primary-foreground" />
        <path
          d="M35 44.5l5 5 10-11"
          fill="none"
          stroke="currentColor"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-primary-foreground"
        />
      </svg>
    </span>
  );
}
