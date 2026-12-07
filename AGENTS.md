<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- All model calls go through `src/routes/api/ai.ts`; each tool's prompt lives in `src/lib/ai-prompts.server.ts`. Why: prompts and the gateway key stay on the server.
- The request shape for `/api/ai` is the Zod schema in `src/lib/ai-schema.ts`, shared by screens and the route. Why: one source for field names and length limits.
- Form tools use `useAiGeneration` + `OutputPanel` + `ToolPage`; chat uses AI Elements in `src/components/ai-elements`. Why: every output stays editable with the same Copy/Regenerate behaviour.
- No database, sign-in or browser storage. Why: the owner asked for nothing to be saved between visits.
- Brand colours and gradients are tokens/utilities in `src/styles.css` (`bg-brand-gradient`, Button `variant="brand"`). Why: keeps the look consistent.
