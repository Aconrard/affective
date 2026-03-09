# Architecture

## Goal

Provide a stateless workflow for instructor-led affective domain evaluations, student acknowledgment, and final instructor delivery.

## Stateless Workflow

1. Instructor submits an evaluation from the main form.
2. `POST /api/evaluate` validates input and signs the payload as a JWT with a 7-day expiration.
3. API sends the student an email containing `/acknowledge?token=...`.
4. Student opens link, token is verified server-side, and a read-only view is rendered.
5. Student adds digital signature and submits `POST /api/acknowledge`.
6. API verifies token, combines signature metadata, generates PDF, and emails instructor.

## Data Model

- Canonical schema is defined in `lib/evaluation-schema.ts`.
- JWT payload includes full `EvaluationData`.
- No database writes are performed; payload integrity is guaranteed by JWT signature + expiry.

## Security Notes

- Signed token expires after 7 days.
- All server routes validate incoming JSON via Zod.
- `/acknowledge` route is marked `noindex` to prevent search indexing of tokenized URLs.
