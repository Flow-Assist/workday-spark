import { createFileRoute } from "@tanstack/react-router";
import { ListChecks, WandSparkles } from "lucide-react";
import { useState, type FormEvent } from "react";
import { OutputPanel } from "@/components/output-panel";
import { ToolPage } from "@/components/tool-page";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useAiGeneration } from "@/hooks/use-ai-generation";
import type { AiRequest } from "@/lib/ai-schema";

export const Route = createFileRoute("/tasks")({
  head: () => ({
    meta: [
      { title: "Task Prioritiser | AI Workplace Productivity Assistant" },
      { name: "description", content: "Paste your to-do list and get it ranked by urgency and importance, with a reason for each task." },
      { property: "og:title", content: "Task Prioritiser" },
      { property: "og:description", content: "Paste your to-do list and get it ranked by urgency and importance, with a reason for each task." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TasksPage,
});

function TasksPage() {
  const [tasks, setTasks] = useState("");
  const [context, setContext] = useState("");
  const [last, setLast] = useState<AiRequest | null>(null);
  const ai = useAiGeneration();
  const busy = ai.status === "submitted" || ai.status === "streaming";

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const payload: AiRequest = { tool: "tasks", tasks, context };
    setLast(payload);
    void ai.generate(payload);
  };

  return (
    <ToolPage
      icon={ListChecks}
      title="Task Prioritiser"
      description="Paste everything on your plate. The assistant ranks it by urgency and importance and explains why."
      form={
        <form onSubmit={submit} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="tasks">Your tasks</Label>
            <Textarea
              id="tasks"
              required
              rows={10}
              maxLength={12000}
              value={tasks}
              onChange={(e) => setTasks(e.target.value)}
              placeholder={"One task per line. Add deadlines if you have them, e.g.\nFinish Q3 budget report (due Thursday)\nReply to client contract questions\nBook team offsite venue\nReview Sam's pull request"}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="context">
              Context <span className="font-normal text-muted-foreground">(optional)</span>
            </Label>
            <Input
              id="context"
              maxLength={1000}
              value={context}
              onChange={(e) => setContext(e.target.value)}
              placeholder="e.g. I'm a project manager with 4 free hours today"
            />
          </div>
          <Button type="submit" variant="brand" size="lg" className="w-full" disabled={busy}>
            <WandSparkles /> {busy ? "Prioritising…" : "Prioritise my tasks"}
          </Button>
        </form>
      }
      result={
        <OutputPanel
          title="Prioritised plan"
          emptyHint="Paste your task list and choose Prioritise my tasks. Your ranked plan appears here."
          value={ai.output}
          onChange={ai.setOutput}
          status={ai.status}
          error={ai.error}
          onStop={ai.stop}
          canRegenerate={last !== null}
          onRegenerate={() => last && void ai.generate(last)}
        />
      }
    />
  );
}
