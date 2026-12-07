import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ListChecks, Mail, MessagesSquare, PencilLine, SearchCheck, ShieldCheck, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dashboard | AI Workplace Productivity Assistant" },
      {
        name: "description",
        content: "Your AI workspace: generate emails, prioritise tasks, research topics and chat with an assistant.",
      },
      { property: "og:title", content: "AI Workplace Productivity Assistant" },
      {
        property: "og:description",
        content: "Your AI workspace: generate emails, prioritise tasks, research topics and chat with an assistant.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Dashboard,
});

const tools = [
  {
    to: "/email",
    icon: Mail,
    title: "Email Generator",
    text: "Turn a few notes into a polished, ready-to-send email in the tone you choose.",
    cta: "Write an email",
  },
  {
    to: "/tasks",
    icon: ListChecks,
    title: "Task Prioritiser",
    text: "Paste your to-do list and get it ranked by urgency and importance, with reasons.",
    cta: "Prioritise tasks",
  },
  {
    to: "/research",
    icon: SearchCheck,
    title: "Research Assistant",
    text: "Summarise a topic or article and get key insights and recommendations.",
    cta: "Start researching",
  },
  {
    to: "/chat",
    icon: MessagesSquare,
    title: "AI Chat",
    text: "Ask anything about your workday and get answers as you would from a sharp colleague.",
    cta: "Open chat",
  },
] as const;

const principles = [
  { icon: Zap, title: "Real AI responses", text: "Every result is written fresh for your input, never a template." },
  { icon: PencilLine, title: "Always editable", text: "Tweak, copy or regenerate any output before you use it." },
  { icon: ShieldCheck, title: "Nothing stored", text: "No sign-in and no saved history. Closing the tab clears your work." },
] as const;

function Dashboard() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
      <section className="relative overflow-hidden rounded-3xl bg-brand-gradient px-6 py-10 text-primary-foreground shadow-glow sm:px-10 sm:py-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-24 size-72 rounded-full bg-primary-foreground/15 blur-2xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 right-32 size-64 rounded-full bg-primary-foreground/10 blur-2xl"
        />
        <p className="relative text-xs font-semibold uppercase tracking-[0.18em] opacity-90">Your AI workspace</p>
        <h1 className="relative mt-3 max-w-2xl text-3xl font-bold leading-tight sm:text-5xl">
          Get the busywork done in minutes, not hours.
        </h1>
        <p className="relative mt-4 max-w-xl text-sm leading-relaxed opacity-95 sm:text-base">
          Draft emails, sort your priorities, digest research and talk things through with an assistant
          built for professionals.
        </p>
        <div className="relative mt-7 flex flex-wrap gap-3">
          <Button asChild size="lg" variant="secondary" className="bg-background font-semibold text-primary hover:bg-background/90">
            <Link to="/chat">
              Ask the assistant <ArrowRight />
            </Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-primary-foreground/50 bg-transparent font-semibold text-primary-foreground hover:bg-primary-foreground/15 hover:text-primary-foreground"
          >
            <Link to="/email">Write an email</Link>
          </Button>
        </div>
      </section>

      <section aria-labelledby="tools-heading" className="mt-8">
        <h2 id="tools-heading" className="text-lg font-semibold">
          AI tools
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {tools.map((tool) => (
            <Link
              key={tool.to}
              to={tool.to}
              className="group flex flex-col rounded-2xl border bg-card p-5 shadow-card transition hover:-translate-y-0.5 hover:border-primary/40 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span className="flex size-11 items-center justify-center rounded-xl bg-brand-soft-gradient text-primary">
                <tool.icon className="size-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-lg font-semibold">{tool.title}</h3>
              <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted-foreground">{tool.text}</p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                {tool.cta}
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section aria-label="How it works" className="mt-8 grid gap-4 rounded-2xl border bg-card p-5 shadow-card sm:grid-cols-3 sm:p-6">
        {principles.map((item) => (
          <div key={item.title} className="flex items-start gap-3">
            <item.icon className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
            <div className="min-w-0">
              <h3 className="text-sm font-semibold">{item.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
