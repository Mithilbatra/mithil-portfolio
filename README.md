# Mithil Batra: Engineering Log

My portfolio, live at <https://www.mithil.me>. It is styled like an incident
console, because one of the projects, Resolvr, is an incident-management app.
Every project has a case study with the problem, how it works, the hard part and
its known limits.

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS and three.js.

## Run it

Needs Node 20.9 or newer.

```bash
npm install
npm run dev     # http://localhost:3000
```

| Command | What it does |
|---|---|
| `npm test` | Unit tests for the logic in `lib/*.mjs` (Node's built-in runner) |
| `npm run lint` | ESLint with the Next.js rules |
| `npm run build` | Production build, including the type check. Needs internet for the fonts. |

GitHub Actions runs all three on every pull request and on `main`.

### Environment variables

Only the "ask mithil" chat needs one. Without it the chat says it is offline and
everything else works. Set them in `.env.local`, and in the Vercel project.

| Name | Required | Notes |
|---|---|---|
| `GEMINI_API_KEY` | for the chat | Google Gemini API key, read only on the server |
| `GEMINI_MODEL` | no | Defaults to `gemini-2.5-flash` |

## Where things are

All text, links and grades are in [`lib/data.ts`](lib/data.ts). The page, the
console and the chat read from it, so a fact is only ever changed there. To add a
project, add an entry to `CASES`; the home page shows the first six. The
résumé is `public/resume.pdf` and screenshots are in `public/evidence/`.

| Feature | Code |
|---|---|
| Project list and case studies (`/projects`, `/projects/<slug>`) | `components/ProjectCard.tsx`, `components/CaseStudy.tsx`, `app/projects` |
| 3D severity core and the page-wide severity colour | `components/severity/` |
| Command console (`⌘K` or `~`) | `components/Console.tsx`, `lib/console.mjs` |
| "Ask mithil" chat | `components/AskMithil.tsx`, `app/api/chat`, `lib/chat.mjs` |
| Resolvr replica | `components/IncidentReplay.tsx`, `lib/incident.mjs` |
| Next race and podium forecast from Pit Wall | `components/RaceWidget.tsx`, `app/api/pitwall` |
| Status checks | `components/StatusPage.tsx`, `lib/status.ts` |
| GitHub, LeetCode and Codeforces heatmap | `components/Activity.tsx`, `lib/activity.mjs` |

Colours, type and component conventions are in [`DESIGN_SYSTEM.md`](DESIGN_SYSTEM.md).

## Known limits

- The chat's rate limit and the API caches live in memory, per server instance.
- The contact form opens the visitor's mail app. It doesn't send anything itself.
- Pit Wall runs on a small VM. Its first forecast after a quiet spell can take about 20 seconds.
