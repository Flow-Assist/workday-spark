import { createFileRoute } from "@tanstack/react-router";
import { GatewayError, streamResponse } from "@lovable.dev/ai-gateway";
import { buildPrompt } from "@/lib/ai-prompts.server";
import { aiRequestSchema } from "@/lib/ai-schema";

function json(status: number, error: string) {
  return new Response(JSON.stringify({ error }), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
  });
}

function explain(error: unknown): { status: number; message: string } {
  if (error instanceof GatewayError) {
    console.error("AI gateway error", error.code, error.httpStatus, error.ids);
    if (error.httpStatus === 429)
      return { status: 429, message: "The assistant is busy right now. Please wait a moment and try again." };
    if (error.httpStatus === 402)
      return { status: 402, message: "AI usage credits have run out for this workspace. Add credits to keep generating." };
    return { status: 502, message: "The AI service couldn't complete this request. Please try again." };
  }
  console.error("AI route failure", error);
  return { status: 500, message: "Something went wrong while generating. Please try again." };
}

// Streams the model's text as plain UTF-8 chunks; the screens in this app read it with fetch.
export const Route = createFileRoute("/api/ai")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let body: unknown;
        try {
          body = await request.json();
        } catch {
          return json(400, "Invalid request.");
        }
        const parsed = aiRequestSchema.safeParse(body);
        if (!parsed.success) return json(400, "Please fill in the required fields and keep the text shorter.");

        const { instructions, input } = buildPrompt(parsed.data);

        try {
          const stream = await streamResponse({
            model: "openai/gpt-6-astra",
            instructions,
            input,
          });

          const encoder = new TextEncoder();
          const text = new ReadableStream<Uint8Array>({
            async start(controller) {
              try {
                for await (const event of stream) {
                  if (event.type === "response.output_text.delta") {
                    controller.enqueue(encoder.encode(event.delta));
                  }
                }
                controller.close();
              } catch (error) {
                explain(error);
                controller.error(error);
              }
            },
          });

          return new Response(text, {
            headers: {
              "Content-Type": "text/plain; charset=utf-8",
              "Cache-Control": "no-store",
            },
          });
        } catch (error) {
          const { status, message } = explain(error);
          return json(status, message);
        }
      },
    },
  },
});
