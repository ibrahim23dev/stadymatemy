# StudyMate

StudyMate is a responsive international education discovery platform, initially focused on Malaysia. The Next.js app can read its public catalog from a NestJS REST API, with demo catalog data retained for local development when no API URL is configured.

## Requirements

- Node.js 20.9 or newer
- npm

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

To connect a NestJS API, copy `.env.example` to `.env.local` and set `API_BASE_URL` and `NEXT_PUBLIC_API_BASE_URL` to its origin (for example `http://localhost:3001`). The API is expected to expose routes under `/api/v1`. The public URL is used by browser auth/form requests; configure NestJS CORS to allow the frontend origin and credentials when using HttpOnly refresh cookies.

## Available commands

```bash
npm run typecheck
npm run lint
npm run build
npm start
```

## What's included

- Public landing page, destination index and Malaysia study guide
- University catalog with search, location/type filters and sorting
- University profiles with an account gate for detailed admissions information
- Program discovery filters, scholarships, FAQ, about, services and contact pages
- Frontend-only registration/login demonstration and student dashboard
- Responsive navigation, saved university interactions, profile editing and consultation form feedback
- Structured mock catalog data in `src/data/index.ts`, shared interfaces in `src/types/index.ts`

## API integration and rendering

- The home page, destination index, Malaysia guide, university/program/scholarship catalogs, FAQ, and university detail are server components that fetch API data before rendering. Server responses are cached and revalidated every five minutes.
- Search and filter controls remain client components for responsive interaction; they currently filter the server-rendered catalog payload in memory.
- Registration, login, password recovery, logout, and contact enquiries call the versioned API from the browser using `credentials: include`. Use secure HttpOnly cookies in the API; do not return refresh tokens to JavaScript.
- `API_BASE_URL` is server-only. `NEXT_PUBLIC_API_BASE_URL` is an origin and must not contain credentials or secrets.
- If `API_BASE_URL` is unset, public catalog reads use `src/data/index.ts` as local demo fallback. Missing (404) catalog routes and empty catalog lists also fall back with a concise warning so an incomplete or unseeded NestJS catalog does not crash or render empty catalog sections. This fallback is enabled by default; set `API_DEMO_FALLBACK=false` once all catalog endpoints are implemented and seeded. Other API failures (such as 500 or network errors) are surfaced instead of silently showing sample data.
- API catalog DTOs should match the current frontend interfaces in `src/types/index.ts`; list responses may be either arrays or `{ "data": [...], "meta": {...} }`.

The repository still has no NestJS backend. Student profile, saved university, application, consultation, notification, and dashboard content remain demo/local state until the corresponding API endpoints are available and connected. University, tuition, scholarship, living-cost and visa details should be verified with the institution and official sources.

## Architecture

The app uses the Next.js App Router and TypeScript strict mode. Public catalog content is fetched in server components for SEO and fast first paint. Client components handle controls that need browser state and API mutations such as authentication and enquiry submission. Mock data remains a local-only fallback.
