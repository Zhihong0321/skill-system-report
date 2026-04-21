# Skill System Report

All-in-one app package for:

- profile management where `uid = app domain name`
- strict AI report submission by `uid`
- management-facing report rendering
- database-backed storage
- bundled `ai-first-report-card` skill download

This repo is designed to live on GitHub and deploy cleanly to Railway.

## What The Report Reviews

The report card evaluates a codebase across these standard dimensions:

- Codebase Health
- AI-First Readiness
- Structural Optimization
- Maintainability
- Context Quality
- Verification Confidence
- Architecture Clarity
- Operational Risk
- Improvement Since Last Review
- Maintenance Momentum

It also produces:

- overall score
- executive summary
- top strengths
- top risks
- management priorities
- trend and comparison metadata

## Repo Structure

```text
.
├── ai-first-report-card/      # bundled downloadable skill
├── prisma/                    # SQLite schema and local database file
├── schemas/                   # strict JSON contracts for profiles and submissions
├── src/
│   ├── app/                   # Next.js routes and UI
│   ├── components/            # dashboard UI
│   └── lib/                   # validation, storage, serialization
├── railway.json
└── README.md
```

## Core Product Flow

1. Create a profile with `uid` equal to the app domain.
2. AI agent submits a strict JSON report to `/api/reports`.
3. App validates the submission and canonical report schema.
4. Valid report is stored in the database and linked to the profile.
5. Frontend renders the report into a polished management template.
6. Users can download the bundled skill from `/api/skills/ai-first-report-card/download`.

## Local Development

1. Install dependencies:

```bash
npm install
```

2. Copy environment file:

```bash
copy .env.example .env
```

3. Create the local database:

```bash
npm run db:push
```

4. Start the app:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

## Railway Deployment

This starter uses SQLite for simplicity.

For Railway:

1. Create a persistent volume mounted at `/data`
2. Set:

```text
DATABASE_URL=file:/data/dev.db
```

3. Deploy from GitHub
4. Run once after first deploy:

```bash
npm run db:push
```

If you later want multi-instance production scaling, the clean next step is to swap Prisma from SQLite to PostgreSQL.

## API Endpoints

### `POST /api/profiles`

Create or update a profile.

### `GET /api/profiles`

List stored profiles.

### `GET /api/profiles/[uid]`

Get a profile and recent reports.

### `POST /api/reports`

Submit a strict AI report envelope:

- validates submission schema
- validates canonical report schema
- stores the full report JSON

### `GET /api/reports`

List recent report metadata.

### `GET /api/reports/[uid]`

List recent full reports for one UID.

### `GET /api/skills/ai-first-report-card/download`

Download the bundled skill as a zip archive.

## Strict JSON Contracts

Canonical contracts live here:

- [schemas/profile.schema.json](schemas/profile.schema.json)
- [schemas/report-submission.schema.json](schemas/report-submission.schema.json)
- [ai-first-report-card/templates/report-card.schema.json](ai-first-report-card/templates/report-card.schema.json)

Recommended rule set:

- profile key is always lowercase app domain
- agent submissions are always strict JSON
- UI renders normalized report JSON, not free-form text
- latest report ID is stored on the profile for fast lookup

## Verification Completed

The current scaffold has been checked with:

- `npx prisma generate`
- `npx prisma db push`
- `npm run build`
- runtime smoke test for:
  - `GET /api/profiles`
  - `POST /api/profiles`
  - `POST /api/reports`

