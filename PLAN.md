Detailed Project Plan: Affective Domain Evaluation App
Part 1: Project Setup & Scaffolding
Objective: Initialize the Next.js frontend/backend environment, configure styling, establish the Vercel deployment pipeline, and document the architecture.

Checklist
[ ] Initialize Next.js project using App Router (npx create-next-app@latest)

[ ] Configure TypeScript, Tailwind CSS, and ESLint

[ ] Set up environment variables locally (.env.local) and in Vercel

[ ] JWT_SECRET (for encrypting payload)

[ ] RESEND_API_KEY (for transactional emails)

[ ] NEXT_PUBLIC_APP_URL (for base routing)

[ ] Create docs/ARCHITECTURE.md detailing the stateless JWT workflow

[ ] Create docs/API_CONTRACTS.md defining request/response schemas for serverless functions

[ ] Connect repository to Vercel for continuous integration/deployment (CI/CD)

[ ] Get user review and sign-off on the setup and architecture

Tests & Success Criteria
Local build succeeds: npm run build completes without errors or linting warnings.

Vercel deployment: Pushing to the main branch successfully triggers a Vercel build and deploys a "Hello World" page.

Environment config: All required environment variables are documented in a .env.example file.

Part 2: Instructor Evaluation Form (Frontend)
Objective: Build a responsive, accessible form for instructors to input student demographics, milestones, and behavioral scores.

Checklist
[ ] Install form handling and validation libraries (react-hook-form, zod, lucide-react for icons)

[ ] Create Zod schema (evaluationSchema.ts) strictly mapping to the provided PDF fields:

[ ] Course Numbers: #245001 (Gerke), #245010 (Guerne), #246002 (Gerke), #246011 (Guerne), #246100 (Rummel) 

[ ] Milestones: #1 through #9, and Program Summative 
+4

[ ] Demographics: Student Last Name, First Name, Email, Date of Evaluation 
+1

[ ] 1-5 Scale Metrics: Integrity, Compassion, Accountability, Respect, Empathy, Self-Motivation, Appearance/Personal Hygiene, Self-Confidence 
+4

[ ] Comments section 

[ ] Build UI Components:

[ ] Header.tsx: Title and program branding

[ ] LikertScale.tsx: Reusable 1-5 radio button group for behavioral metrics

[ ] EvaluationForm.tsx: Main form assembling all inputs

[ ] Add form validation ensuring all required fields are filled before submission

[ ] Add unit tests for form rendering and validation logic

Tests & Success Criteria
Validation: Form cannot be submitted if any field (especially 1-5 ratings) is empty.

Accessibility: All form inputs are keyboard navigable and have proper aria-labels.

Responsive design: Form is easily readable and usable on both mobile and desktop screens.

Unit tests pass: React Testing Library confirms component mounting and validation triggers.

Part 3: Stateless Payload & Email Integration (Backend API)
Objective: Implement the serverless backend to encrypt the form submission into a JWT and email the unique link to the student.

Checklist
[ ] Install required backend libraries (jsonwebtoken, resend)

[ ] Create Next.js API Route: POST /api/evaluate

[ ] Validate incoming JSON payload against the Zod schema

[ ] Generate a secure JWT containing the form data, set to expire in 7 days

[ ] Construct the dynamic URL (${NEXT_PUBLIC_APP_URL}/acknowledge?token=${jwt})

[ ] Create email template using @react-email/components

[ ] Clear instructions for the student to click the link to review their evaluation

[ ] Integrate Resend API to dispatch the email to the provided Student Email

[ ] Add error handling for missing payloads, invalid emails, or Resend API failures

[ ] Write integration tests mocking the Resend API and JWT generation

Tests & Success Criteria
JWT Generation: API successfully converts a valid JSON payload into a signed JWT string.

Email Dispatch: POST request to /api/evaluate successfully triggers the Resend client.

Error Handling: Invalid email formats or missing data return a 400 Bad Request with specific error details.

Stateless execution: No database connections are made; zero persistence on the server.

Part 4: Student Acknowledgment View (Frontend)
Objective: Provide a secure, read-only interface where the student can review their evaluation and provide a digital signature.

Checklist
[ ] Create Next.js Page: /acknowledge (Server Component)

[ ] Extract token parameter from the URL

[ ] Decode and verify the JWT (display "Link Expired or Invalid" if verification fails)

[ ] Build UI Components:

[ ] ReadOnlyEvaluation.tsx: Formats the decoded JWT data clearly, highlighting areas needing improvement (scores 1-3)

[ ] AcknowledgmentForm.tsx: Input field for the student to type their full name as a signature, plus an "I Acknowledge" submit button

[ ] Create client-side submission logic to send the original JWT plus the new signature to the final API route

[ ] Add loading states and success overlays upon successful acknowledgment

Tests & Success Criteria
Token Validation: Altering the token string in the URL immediately results in an "Invalid Link" error state.

Accurate Display: All data from the instructor's original submission renders accurately in the read-only view.

Signature requirement: The student cannot submit the acknowledgment without typing their name.

User flow: Upon submission, the student sees a clear "Success! You may close this window" message.

Part 5: PDF Generation & Final Delivery (Backend API)
Objective: Compile the instructor's data and the student's signature into a professional PDF and email it back to the instructor for filing.

Checklist
[ ] Install PDF generation library (@react-pdf/renderer is highly recommended for Vercel Serverless/Edge compatibility)

[ ] Create Next.js API Route: POST /api/acknowledge

[ ] Accept payload: { originalToken: string, studentSignature: string, timestamp: string }

[ ] Verify the original token to extract the evaluation data

[ ] Create EvaluationDocument.tsx (React-PDF template)

[ ] Format header with "Affective Domain Evaluation" and Program Info

[ ] Render a table of scores and faculty comments

[ ] Append a "Digitally Signed By: [Name] on [Date]" section at the bottom

[ ] Render the React component to a PDF buffer within the serverless function

[ ] Configure Resend API to email the instructor

[ ] Attach the generated PDF buffer as [StudentLastName]_Affective_Evaluation.pdf

[ ] Add comprehensive error handling for the PDF rendering step

Tests & Success Criteria
PDF Formatting: The generated PDF is cleanly formatted, legible, and contains all data points and the signature.

Attachment Delivery: The Resend API successfully delivers the email with the attached PDF buffer.

Performance: The serverless function completes execution (verifying, rendering PDF, sending email) within Vercel's standard timeout limits (10-15 seconds).

Part 6: E2E Testing & Vercel Polish
Objective: Ensure the entire application works seamlessly end-to-end and is optimized for production deployment on Vercel.

Checklist
[ ] Install and configure Playwright (@playwright/test)

[ ] Write E2E Test Suite:

[ ] Instructor fills form -> intercepts token generation

[ ] Navigate to /acknowledge?token=... -> view data -> sign -> submit

[ ] Intercept final API call to ensure PDF generation is triggered

[ ] Configure Vercel Edge caching and optimal header security (e.g., preventing indexing of the /acknowledge route using X-Robots-Tag)

[ ] Review application against accessibility (a11y) standards (Lighthouse score > 90)

[ ] Final user testing and walkthrough

Tests & Success Criteria
E2E Tests Pass: Playwright successfully simulates the entire multi-user flow without manual intervention.

Production Ready: Vercel production build is green, responsive, and fast.

Security: The application correctly prevents search engines from indexing dynamic token routes.
