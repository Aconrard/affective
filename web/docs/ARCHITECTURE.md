# Architecture

## Goal

Provide a zero-cost, same-device workflow for instructor-led affective domain evaluations and student acknowledgment with client-side PDF generation.

## Client-Side Workflow

1. Instructor submits an evaluation from the main form.
2. App switches into handoff mode and locks the submitted data in a read-only summary.
3. Student reviews data on the same device and types their digital signature.
4. Browser generates a PDF locally and triggers native file download.
5. Instructor saves the file to local or organization-managed storage.

## Data Model

- Canonical schema is defined in `lib/evaluation-schema.ts`.
- Session state is held in the browser for the current workflow.
- No email delivery, server persistence, or database writes are used.

## Security Notes

- No external transmission is required for normal operation.
- Generated PDFs are handled locally by the user's browser/device.
- `/acknowledge` remains marked `noindex` to avoid indexing of legacy paths.
