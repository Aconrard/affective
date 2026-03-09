# API Contracts

This project now uses a zero-cost client-side architecture.

## Current Contract Status

- No application API endpoints are required for the main evaluation workflow.
- Form validation, student acknowledgment state, and PDF generation all run in the browser.
- Generated PDF output is downloaded directly to the user's device.

## Data Shapes (Client-Side)

The app continues to use the same strongly typed payload model from `lib/evaluation-schema.ts`:

- `EvaluationData` for instructor inputs
- `studentSignature: string`
- `studentComments?: string`
- `timestamp: string` (ISO)

These values are assembled in the browser when creating the local PDF.
