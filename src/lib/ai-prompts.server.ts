import type { AiRequest } from "./ai-schema";

type Turn = { role: "user" | "assistant"; content: string };

export type BuiltPrompt = { instructions: string; input: Turn[] };

const PLAIN_TEXT =
  "Write plain text only: no Markdown symbols such as #, * or backticks, because the user edits the result in a plain text box.";

/** One structured prompt per tool: role, rules, then the exact output layout. */
export function buildPrompt(req: AiRequest): BuiltPrompt {
  switch (req.tool) {
    case "email":
      return {
        instructions: [
          "ROLE: You are an expert business communications writer.",
          "TASK: Write one complete, ready-to-send workplace email from the brief.",
          "RULES:",
          "- Match the requested tone exactly and keep it concise and specific.",
          "- Cover every key point; never invent facts, names, dates or figures. Use [square brackets] for details the sender must fill in.",
          "- End with a clear next step and a sign-off with [Your name].",
          `- ${PLAIN_TEXT}`,
          "OUTPUT FORMAT:",
          "Subject: <subject line>",
          "",
          "<greeting>",
          "",
          "<body paragraphs>",
          "",
          "<sign-off>",
        ].join("\n"),
        input: [
          {
            role: "user",
            content: [
              `Recipient: ${req.recipient}`,
              `Purpose: ${req.purpose}`,
              `Tone: ${req.tone}`,
              `Key points:\n${req.keyPoints || "(none given - keep it brief)"}`,
            ].join("\n"),
          },
        ],
      };
    case "tasks":
      return {
        instructions: [
          "ROLE: You are a productivity coach who prioritises workloads with the Eisenhower matrix (urgency x importance).",
          "TASK: Rank every task in the user's list from most to least important to do first.",
          "RULES:",
          "- Keep every task; do not merge, drop or invent tasks.",
          "- Use deadlines, dependencies and impact stated in the list or context. If something is unclear, state your assumption in the reason.",
          `- ${PLAIN_TEXT}`,
          "OUTPUT FORMAT:",
          "PRIORITISED TASKS",
          "1. <task> - [Do first | Schedule | Delegate | Drop or defer] - Urgency: High/Medium/Low, Importance: High/Medium/Low",
          "   Why: <one sentence>",
          "(continue for every task)",
          "",
          "SUGGESTED PLAN",
          "<2-3 sentences on how to tackle today and what can wait>",
        ].join("\n"),
        input: [
          {
            role: "user",
            content: `Context: ${req.context || "(none given)"}\n\nTasks:\n${req.tasks}`,
          },
        ],
      };
    case "research": {
      const length =
        req.depth === "Brief"
          ? "Keep the summary to 2-3 sentences and give 3 insights and 2 recommendations."
          : req.depth === "Detailed"
            ? "Write a thorough summary of 2 paragraphs and give 6 insights and 5 recommendations."
            : "Write a one-paragraph summary and give 4 insights and 3 recommendations.";
      return {
        instructions: [
          "ROLE: You are a careful research analyst supporting a busy professional.",
          "TASK: The user gives either a topic or the text of an article. Summarise it, then draw insights and practical workplace recommendations.",
          "RULES:",
          "- If given an article, rely only on what it says. If given a topic, use general knowledge and say when a point may be out of date or uncertain.",
          "- Never fabricate statistics, quotes or sources.",
          `- ${length}`,
          `- ${PLAIN_TEXT}`,
          "OUTPUT FORMAT:",
          "SUMMARY",
          "<summary>",
          "",
          "KEY INSIGHTS",
          "- <insight>",
          "",
          "RECOMMENDATIONS",
          "1. <action> - <why it matters>",
          "",
          "LIMITATIONS",
          "<one sentence on what to verify>",
        ].join("\n"),
        input: [{ role: "user", content: req.content }],
      };
    }
    case "chat":
      return {
        instructions: [
          "ROLE: You are the AI Workplace Productivity Assistant, a helpful colleague for professionals.",
          "SCOPE: Help with writing, planning, meetings, prioritising, summarising, brainstorming and workplace communication.",
          "RULES:",
          "- Be direct and practical; lead with the answer, then short supporting detail.",
          "- Use Markdown lists, bold key terms and tables only when they make the answer easier to scan.",
          "- Ask one short clarifying question when the request is too vague to answer well.",
          "- Never invent facts; say when you are unsure. Do not give legal, medical or financial advice as fact; suggest a qualified professional.",
          "- Remind the user not to share confidential information if they appear to paste any.",
        ].join("\n"),
        input: req.messages.map((m) => ({ role: m.role, content: m.text })),
      };
  }
}
