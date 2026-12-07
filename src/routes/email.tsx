import { createFileRoute } from "@tanstack/react-router";
import { Mail, WandSparkles } from "lucide-react";
import { useState, type FormEvent } from "react";
import { OutputPanel } from "@/components/output-panel";
import { ToolPage } from "@/components/tool-page";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useAiGeneration } from "@/hooks/use-ai-generation";
import { EMAIL_TONES, type AiRequest } from "@/lib/ai-schema";

export const Route = createFileRoute("/email")({
  head: () => ({
    meta: [
      { title: "Email Generator | AI Workplace Productivity Assistant" },
      { name: "description", content: "Generate a professional, ready-to-send email from a few notes, in the tone you choose." },
      { property: "og:title", content: "Smart Email Generator" },
      { property: "og:description", content: "Generate a professional, ready-to-send email from a few notes, in the tone you choose." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: EmailPage,
});

type Tone = (typeof EMAIL_TONES)[number];

function EmailPage() {
  const [recipient, setRecipient] = useState("");
  const [purpose, setPurpose] = useState("");
  const [tone, setTone] = useState<Tone>("Professional");
  const [keyPoints, setKeyPoints] = useState("");
  const [last, setLast] = useState<AiRequest | null>(null);
  const ai = useAiGeneration();
  const busy = ai.status === "submitted" || ai.status === "streaming";

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const payload: AiRequest = { tool: "email", recipient, purpose, tone, keyPoints };
    setLast(payload);
    void ai.generate(payload);
  };

  return (
    <ToolPage
      icon={Mail}
      title="Smart Email Generator"
      description="Describe who it's for and what you need to say. The assistant writes the full email."
      form={
        <form onSubmit={submit} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="recipient">Recipient</Label>
            <Input
              id="recipient"
              required
              maxLength={300}
              value={recipient}
              onChange={(e) => setRecipient(e.target.value)}
              placeholder="e.g. Priya, our marketing director"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="purpose">Purpose</Label>
            <Input
              id="purpose"
              required
              maxLength={300}
              value={purpose}
              onChange={(e) => setPurpose(e.target.value)}
              placeholder="e.g. Ask to move the campaign launch by one week"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="tone">Tone</Label>
            <Select value={tone} onValueChange={(v) => setTone(v as Tone)}>
              <SelectTrigger id="tone">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {EMAIL_TONES.map((t) => (
                  <SelectItem key={t} value={t}>
                    {t}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="keyPoints">Key points</Label>
            <Textarea
              id="keyPoints"
              rows={6}
              maxLength={4000}
              value={keyPoints}
              onChange={(e) => setKeyPoints(e.target.value)}
              placeholder={"One point per line, e.g.\nDesign assets are delayed until Friday\nNew proposed launch date: 14 March"}
            />
          </div>
          <Button type="submit" variant="brand" size="lg" className="w-full" disabled={busy}>
            <WandSparkles /> {busy ? "Writing your email…" : "Generate email"}
          </Button>
        </form>
      }
      result={
        <OutputPanel
          title="Your email"
          emptyHint="Fill in the form and choose Generate email. Your draft appears here, ready to edit."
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
