import { beforeEach, describe, expect, it, vi } from "vitest";
import { validEvaluation } from "@/tests/fixtures";

const sendMock = vi.fn();

vi.mock("@/lib/resend", () => ({
  EMAIL_FROM: "Affective Domain <onboarding@resend.dev>",
  getResendClient: () => ({
    emails: {
      send: sendMock,
    },
  }),
}));

import { POST } from "@/app/api/evaluate/route";

describe("POST /api/evaluate", () => {
  beforeEach(() => {
    process.env.JWT_SECRET = "test-secret";
    process.env.NEXT_PUBLIC_APP_URL = "http://localhost:3000";
    sendMock.mockReset();
    sendMock.mockResolvedValue({ id: "email_123" });
  });

  it("returns acknowledge url for valid payload", async () => {
    const request = new Request("http://localhost/api/evaluate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(validEvaluation),
    });

    const response = await POST(request);
    const json = (await response.json()) as { acknowledgeUrl: string };

    expect(response.status).toBe(200);
    expect(json.acknowledgeUrl).toContain("/acknowledge?token=");
    expect(sendMock).toHaveBeenCalledTimes(1);
  });

  it("returns 400 for invalid payload", async () => {
    const request = new Request("http://localhost/api/evaluate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...validEvaluation, studentEmail: "not-an-email" }),
    });

    const response = await POST(request);
    expect(response.status).toBe(400);
  });
});
