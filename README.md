# StudyMate

StudyMate is a responsive international education discovery platform, initially focused on Malaysia. Version 1 uses structured mock data and browser-only demonstration state so the public discovery experience is runnable without a backend.

## Requirements

- Node.js 20.9 or newer
- npm

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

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

## Demo behavior and scope

Authentication and saved universities use local browser storage. They are not secure accounts and do not synchronize between devices. The contact form displays a local success state; it does not send data. University, tuition, scholarship, living-cost and visa information is illustrative and should be verified with the institution and official Malaysian sources. Application tracking and several dashboard sections display sample or planned data. No backend, payment flow, real admissions integration or visa processing is included in V1.

## Architecture

The app uses the Next.js App Router and TypeScript strict mode. Page shells and static catalog content are server rendered; interactive filters, demo auth and dashboard interactions are isolated in client components. Mock data is kept separate from views to support a future API integration.
