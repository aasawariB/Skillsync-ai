# SkillSync AI — Frontend

Premium React frontend for the SkillSync AI Intelligent Skill Gap Analyzer.

## Tech Stack

- React 18 + TypeScript 5
- Vite 5
- Tailwind CSS 3
- Framer Motion 11
- React Router DOM 6
- Axios
- Lucide React

## Setup

```bash
# 1. Install dependencies
npm install

# 2. Create environment file
cp .env.example .env

# 3. Start dev server
npm run dev
```

Open http://localhost:5173

## Environment Variables

| Variable | Value |
|---|---|
| `VITE_API_BASE_URL` | `http://localhost:8000/api/v1` |

## TypeScript Config Note

This project uses the modern `paths` alias approach via `tsconfig.app.json` without the deprecated `baseUrl` option. Path resolution at build time is handled entirely by Vite's `resolve.alias` in `vite.config.ts`.

## Pages

| Route | Page |
|---|---|
| `/` | Landing page |
| `/login` | Sign in |
| `/register` | Create account |
| `/dashboard` | Home |
| `/dashboard/resume` | Upload resume |
| `/dashboard/analyze` | Skill gap analysis |
| `/dashboard/roadmap` | Learning roadmap |
| `/dashboard/projects` | Project recommendations |
| `/dashboard/profile` | User profile |
| `/dashboard/settings` | Settings |
