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
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- Shop name, phone, WhatsApp, map link, address and hours live only in `src/lib/shop.ts`; pages read from it. Why: the owner's details change in one place.
- The site is static pages with no server code: home (`src/routes/index.tsx`, hash-anchor sections) and the catalogue (`src/routes/products.tsx`, category in the `category` search param) and the payment screen (`src/routes/checkout.tsx`); header, footer and cart panel sit in `__root.tsx`. Why: the owner wants a fast, simple site.
- Categories and products live only in `src/lib/products.ts`. Why: one place to change the catalogue.
- The cart lives in a React context (`src/lib/cart-context.tsx`) with its rules in `src/lib/cart.ts`; paying on the payment screen is pretend: no gateway, no card or UPI details collected, it always succeeds. Why: the owner asked for no payment gateway.
