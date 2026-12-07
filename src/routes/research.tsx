import { createFileRoute } from "@tanstack/react-router";
import { SearchCheck, WandSparkles } from "lucide-react";
import { useState, type FormEvent } from "react";
import { OutputPanel } from "@/components/output-panel";
import { ToolPage } from "@/components/tool-page";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useAiGeneration } from "@/hooks/use-ai-generation";
import { RESEARCH_DEPTHS, type AiRequest } from "@/lib/ai-schema";

export const Route = createFileRoute("/research")({
  head: () => ({
    meta: [
      { title: "Research Assistant | AI Workplace Productivity Assistant" },
      { name: "description", content: "Summarise any topic or article and get key insights and practical recommendations." },
      { property: "og:title", content: "AI Research Assistant" },
      { property: "og:description", content: "Summarise any topic or article and get key insights and practical recommendations." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ResearchPage,
});

type Depth = (typeof RESEARCH_DEPTHS)[number];

function ResearchPage() {
  const [content, setContent] = useState("");
  const [depth, setDepth] = useState<Depth>("Standard");
  const [last, setLast] = useState<AiRequest | null>(null);
  const ai = useAiGeneration();
  const busy = ai.status === "submitted" || ai.status === "streaming";

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const payload: AiRequest = { tool: "research", content, depth };
    setLast(payload);
    void ai.generate(payload);
  };

  return (
    <ToolPage
      icon={SearchCheck}
      title="AI Research Assistant"
      description="Enter a topic or paste an article. Get a summary, key insights and recommendations."
      form={
        <form onSubmit={submit} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="content">Topic or article text</Label>
            <Textarea
              id="content"
              required
              rows={11}
              maxLength={12000}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder={"Type a topic, e.g. \"Hybrid work and team productivity\"\n\nor paste the full text of an article here."}
            />
            <p className="text-xs text-muted-foreground">{content.length.toLocaleString("en")} / 12,000 characters</p>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="depth">Level of detail</Label>
            <Select value={depth} onValueChange={(v) => setDepth(v as Depth)}>
              <SelectTrigger id="depth">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {RESEARCH_DEPTHS.map((d) => (
                  <SelectItem key={d} value={d}>
                    {d}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <Button type="submit" variant="brand" size="lg" className="w-full" disabled={busy}>
            <WandSparkles /> {busy ? "Researching…" : "Summarise and analyse"}
          </Button>
        </form>
      }
      result={
        <OutputPanel
          title="Research brief"
          emptyHint="Enter a topic or paste an article, then choose Summarise and analyse. Your brief appears here."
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
