# Affective Domain Evaluation App - Replication Plan

## 1) Current Product Definition (As Built)

This project is a zero-cost, client-side application hosted on Vercel.

- No operational backend is required for the main workflow.
- No JWT, no transactional email, no database.
- Instructor and student use the same device in a handoff flow.
- PDF is generated in-browser and downloaded locally.
- UI includes Northwell branding and logo.

Primary workflow:
1. Instructor completes evaluation form.
2. Instructor clicks `Pass to Student for Review`.
3. App locks instructor inputs and shows read-only summary.
4. Student adds optional comments and required signature.
5. Student clicks `I Acknowledge & Download PDF`.
6. Browser downloads `[StudentLastName]_Affective_Evaluation.pdf`.

## 2) Tech Stack

- Framework: Next.js App Router (`web/`)
- Language: TypeScript
- UI: Tailwind CSS + React Hook Form + Zod
- Icons: `lucide-react`
- PDF: `@react-pdf/renderer` (client-side generation)
- Tests:
  - Unit: Vitest + Testing Library
  - E2E: Playwright

## 3) Project Layout and Key Files

Root:
- `Evaluation.md`: canonical field reference from source form
- `PLAN.md`: this replication plan
- `web/`: deployed application

Critical app files:
- `web/app/page.tsx` - main instructor + handoff experience
- `web/components/Header.tsx` - branded Northwell header
- `web/components/EvaluationForm.tsx` - instructor form + handoff state machine
- `web/components/ReadOnlyEvaluation.tsx` - locked review summary
- `web/components/LikertScale.tsx` - reusable 1-5 metric control
- `web/components/pdf/EvaluationDocument.tsx` - final PDF template
- `web/lib/evaluation-schema.ts` - typed schema and validation rules
- `web/public/northwell-health-logo.png` - logo asset used in UI/PDF
- `web/docs/ARCHITECTURE.md` - architecture summary
- `web/docs/API_CONTRACTS.md` - client-side contract summary

Legacy path:
- `web/app/acknowledge/page.tsx` remains as informational legacy page.

Compatibility stubs:
- `web/app/api/evaluate/route.ts`
- `web/app/api/acknowledge/route.ts`
These intentionally return HTTP 410 and are not part of the active workflow.

## 4) Required Form Fields and Rules

Course options:
- `#245001 (Gerke)`
- `#245010 (Guerne)`
- `#246002 (Gerke)`
- `#246011 (Guerne)`
- `#246100 (Rummel)`
- `#999999 (Conrardy)` (test account)

Milestones:
- `Milestone #1` through `Milestone #9`
- `Program Summative`

Demographics:
- Student Last Name
- Student First Name
- Student Email
- Date of Evaluation

Behavioral metrics (1-5):
- Integrity
- Compassion
- Accountability
- Respect
- Empathy
- Self-Motivation
- Appearance / Personal Hygiene
- Self-Confidence

Comments:
- Faculty Comments (required)
- Student Comments (optional, captured during handoff)

Validation constraints:
- All required fields must be completed.
- Ratings must be integers 1-5.
- Date must be local "today or future" (timezone-aware local date, not UTC).
- Signature is required to complete acknowledgment.

## 5) Branding Requirements

UI header must include:
- Northwell logo
- "Northwell Health Emergency Medical Institute"
- "Affective Domain Evaluation"

PDF must include:
- Northwell logo
- "Northwell Health Emergency Medical Institute"
- Affective Domain heading
- Required statement:
  - `Rate on a scale from 1 to 5. Ratings of 1-3 indicate the students needs improvement in this area.`

## 6) PDF Output Requirements

PDF filename:
- `[StudentLastName]_Affective_Evaluation.pdf`

PDF content sections:
- Program information and demographics
- Professional/behavioral ratings table
- Faculty comments
- Student comments (if provided)
- Signature footer:
  - `Digitally Signed By: [Name] on [Date/Time]`

## 7) Local Setup and Runbook

From repository root:
1. `cd web`
2. `npm install`
3. Start app:
   - `npm run dev`
4. Open:
   - `http://localhost:3000`

Notes:
- No environment variables are required for the active flow.

## 8) Quality Gates

Before deployment, run:
- `npm run lint`
- `npm run test`
- `npm run test:e2e`
- `npm run build`

Expected:
- All commands pass.
- E2E confirms handoff flow and PDF download event.

## 9) Vercel Deployment (Replication)

1. Push repository to GitHub.
2. Import project in Vercel.
3. Set project root to `web`.
4. Framework preset: Next.js.
5. Deploy.

Post-deploy smoke test:
- Open home page.
- Complete form with valid date (today/future).
- Pass to student.
- Enter student comments + signature.
- Confirm PDF downloads with expected filename and branding.

## 10) Manual UAT Checklist

- Form validates all required instructor fields.
- Past date is blocked in date picker.
- Past date submitted via manual input is rejected by schema validation.
- Handoff mode shows read-only evaluation data.
- Student comments appear above signature on handoff screen.
- Student comments appear in completion summary.
- Student comments appear in PDF when provided.
- PDF includes Northwell logo/institute heading and rating statement.

## 11) Maintenance Notes

- If API routes are fully removed, verify Next type generation/build behavior first.
- Keep logo file path stable: `web/public/northwell-health-logo.png`.
- If dependencies are trimmed later, run lint, tests, and build before deployment.
