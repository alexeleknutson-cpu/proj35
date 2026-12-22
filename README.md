# proj35

React + Vite + Tailwind CSS + shadcn/ui, running on Cloudflare Workers.

## Commands

| Command | What it does |
| --- | --- |
| `npm install` | Install dependencies (Node 22.19 or newer) |
| `npm run dev` | Local dev server, with the Worker running in the same process |
| `npm run build` | Type-check and build |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Lint |
| `npm run deploy` | Deploy to Cloudflare (run `npx cf auth login` first) |

## Layout

- `src/` – the React app; shadcn components are in `src/components/ui/`
- `worker/index.ts` – the Worker; requests to `/api/*` are handled here
- `cloudflare.config.ts` – Worker configuration

Add more components with `npx shadcn@latest add <name>`.

## Custom domain

Add the domain to your Cloudflare account, set it in `domains` in
`cloudflare.config.ts`, then run `npm run deploy`.
