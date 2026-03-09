import { Resend } from "resend";

let cachedClient: Resend | null = null;

export function getResendClient() {
  if (cachedClient) {
    return cachedClient;
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    throw new Error("RESEND_API_KEY is not configured.");
  }

  cachedClient = new Resend(apiKey);
  return cachedClient;
}

export const EMAIL_FROM =
  process.env.EMAIL_FROM_ADDRESS ?? "Affective Domain <onboarding@resend.dev>";
