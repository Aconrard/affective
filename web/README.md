# Affective Domain Evaluation App

Client-side Affective Domain evaluation workflow for same-device instructor/student handoff.

## Overview

- Zero-cost runtime architecture (no operational backend required)
- Instructor completes evaluation and passes device to student for acknowledgment
- Student signs and downloads a locally generated PDF
- Northwell branding is included in the UI and PDF output

## Prerequisites

- Node.js 20+
- npm 10+

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

No environment variables are required for the active workflow.

## Quality Checks

```bash
npm run lint
npm run test
npm run test:e2e
npm run build
```

## Project Structure

- `app/page.tsx`: main evaluation workflow entry
- `components/EvaluationForm.tsx`: form, handoff stages, and local PDF trigger
- `components/pdf/EvaluationDocument.tsx`: PDF template
- `lib/evaluation-schema.ts`: Zod schema and typed data model
- `docs/ARCHITECTURE.md`: architecture notes
- `docs/API_CONTRACTS.md`: client-side contract details

## Deployment

Deploy on Vercel with project root set to `web`. No backend or API credentials are required for normal operation.
