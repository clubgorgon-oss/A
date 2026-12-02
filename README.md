# KLN Works

Strategic branding and commercial creative site. Project rules, design rules and architecture:
see **CLAUDE.md**. Assets: **docs/ASSETS.md**.

```sh
npm install
npm run dev        # http://localhost:5301
npm run build      # dist/client + dist/architecture_studio/index.js
npm run typecheck
```

The site shows no client projects. Visitors request the portfolio by email in the `#portfolio` section;
see CLAUDE.md for how requests are delivered (`PORTFOLIO_WEBHOOK`). All copy is in `src/content.ts`.
