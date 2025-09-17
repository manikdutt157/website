# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Deploying to Vercel (Monorepo)

This repo is configured for Vercel.

- Root `vercel.json` builds the client with `@vercel/static-build` and exposes a serverless API at `api/index.js`.
- All `/api/*` calls are routed to the serverless function.
- All other routes rewrite to the SPA `index.html`.

### Environment Variables (Vercel → Project → Settings → Environment Variables)

- `MONGO_URI`: MongoDB connection string
- Any other variables from `.env` used by the backend

### Steps

1. Push your changes to GitHub.
2. In Vercel, import this repository.
3. Root directory: keep default (repo root).
4. Build settings are auto-detected from `vercel.json`.
5. Set env vars for Production (and Preview as needed).
6. Deploy.
