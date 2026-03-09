# API Contracts

## `POST /api/evaluate`

Validates an instructor evaluation, signs JWT payload, and emails student link.

### Request

```json
{
  "courseNumber": "#245001 (Gerke)",
  "dateOfEvaluation": "2026-03-08",
  "milestone": "Milestone #1",
  "studentLastName": "Doe",
  "studentFirstName": "Jane",
  "studentEmail": "jane@example.com",
  "metrics": {
    "integrity": 4,
    "compassion": 5,
    "accountability": 4,
    "respect": 5,
    "empathy": 4,
    "selfMotivation": 4,
    "appearancePersonalHygiene": 5,
    "selfConfidence": 4
  },
  "facultyComments": "Strong communication with patients."
}
```

### Success Response

```json
{
  "message": "Evaluation submitted. Student acknowledgement email sent.",
  "acknowledgeUrl": "https://app.example.com/acknowledge?token=..."
}
```

### Error Response

```json
{
  "message": "Invalid payload.",
  "details": {
    "studentEmail": [
      "A valid student email is required."
    ]
  }
}
```

## `POST /api/acknowledge`

Verifies signed token, adds student signature metadata, generates PDF, and emails instructor.

### Request

```json
{
  "originalToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "studentSignature": "Jane Doe",
  "timestamp": "2026-03-08T19:00:00.000Z"
}
```

### Success Response

```json
{
  "message": "Acknowledgment recorded and PDF emailed to instructor."
}
```

### Error Response

```json
{
  "message": "Link expired or invalid."
}
```
