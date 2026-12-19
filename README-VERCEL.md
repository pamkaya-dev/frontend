# NURO Downloader — Single Vercel Project

## Deploy
1. Extract this ZIP and push the project folder to a GitHub repository.
2. In Vercel, create a project from that repository.
3. Keep the Root Directory as `./`.
4. Vercel should detect the Node.js project. Deploy.

The frontend and backend use the same domain. The browser API base URL is empty in `config.js`, so API requests go to `/api/...` on the deployed Vercel domain.

## Configure API keys (one file)

Open `config/variables.js` and paste your API keys into the matching fields:

- `SUPUN_API_KEY` — Supun provider key (TikTok / YouTube)
- `SUBVERSE_API_KEY` — SUBVERSE provider key (Facebook / Instagram)
- `GEMINI_API_KEY` — optional SEO AI feature
- `GEMINI_MODEL` — AI model name
- `DTZ_API_BASE_URL` — DTZ API base URL
- `PROXY_SECRET` — change the default value to a long random secret

You do not need to add these values in Vercel Environment Variables. Keep `config/variables.js` private and never move its keys into frontend files. `config.js` at the project root is only for the public frontend API base URL; leave it empty to use the same Vercel domain.

## Local run
```bash
npm install
npm start
```
Open `http://localhost:3000`. Add private API keys to `config/variables.js` before starting.

## Project structure
- `index.html`, `seo.html` — original frontend pages
- `css/style.css`, `js/script.js` — original frontend assets, moved without redesign
- `css/seo.css`, `js/seo.js` — SEO workspace assets
- `config.js` — browser config (same-origin API)
- `config/variables.js` — the single server-side file for API keys and settings
- `backend-app.js`, `routes/`, `services/` — backend
- `api/[...path].js` — Vercel serverless API handler
- `vercel.json` — Vercel routing and function settings
