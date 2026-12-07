import { z } from "zod";

// Shared request shape for /api/ai. Limits keep one request from sending a huge prompt.
const short = z.string().trim().max(300);
const long = z.string().trim().min(1).max(12000);

export const EMAIL_TONES = ["Professional", "Friendly", "Formal", "Persuasive", "Apologetic"] as const;
export const RESEARCH_DEPTHS = ["Brief", "Standard", "Detailed"] as const;

export const aiRequestSchema = z.discriminatedUnion("tool", [
  z.object({
    tool: z.literal("email"),
    recipient: short.min(1),
    purpose: short.min(1),
    tone: z.enum(EMAIL_TONES),
    keyPoints: z.string().trim().max(4000),
  }),
  z.object({
    tool: z.literal("tasks"),
    tasks: long,
    context: z.string().trim().max(1000),
  }),
  z.object({
    tool: z.literal("research"),
    content: long,
    depth: z.enum(RESEARCH_DEPTHS),
  }),
  z.object({
    tool: z.literal("chat"),
    messages: z
      .array(z.object({ role: z.enum(["user", "assistant"]), text: z.string().min(1).max(12000) }))
      .min(1)
      .max(40),
  }),
]);

export type AiRequest = z.infer<typeof aiRequestSchema>;
