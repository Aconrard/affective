import { beforeEach, describe, expect, it, vi } from "vitest";
import { signEvaluationToken } from "@/lib/jwt";
import { validEvaluation } from "@/tests/fixtures";

const { sendMock, renderToBufferMock } = vi.hoisted(() => ({
  sendMock: vi.fn(),
  renderToBufferMock: vi.fn(),
}));

vi.mock("@react-pdf/renderer", () => ({
  renderToBuffer: renderToBufferMock,
  Document: ({ children }: { children: unknown }) => children,
  Page: ({ children }: { children: unknown }) => children,
  Text: ({ children }: { children: unknown }) => children,
  View: ({ children }: { children: unknown }) => children,
  StyleSheet: {
    create: <T,>(styles: T) => styles,
  },
}));

vi.mock("@/lib/resend", () => ({
  EMAIL_FROM: "Affective Domain <onboarding@resend.dev>",
  getResendClient: () => ({
    emails: {
      send: sendMock,
    },
  }),
}));

import { POST } from "@/app/api/acknowledge/route";

describe("POST /api/acknowledge", () => {
  beforeEach(() => {
    process.env.JWT_SECRET = "test-secret";
    process.env.INSTRUCTOR_EMAIL = "instructor@example.com";
    sendMock.mockReset();
    renderToBufferMock.mockReset();
    sendMock.mockResolvedValue({ id: "email_123" });
    renderToBufferMock.mockResolvedValue(Buffer.from("pdf"));
  });

  it("returns success and emails PDF when payload is valid", async () => {
    const token = signEvaluationToken(validEvaluation);
    const request = new Request("http://localhost/api/acknowledge", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        originalToken: token,
        studentSignature: "Jane Doe",
        timestamp: new Date().toISOString(),
      }),
    });

    const response = await POST(request);

    expect(response.status).toBe(200);
    expect(sendMock).toHaveBeenCalledTimes(1);
    expect(renderToBufferMock).toHaveBeenCalledTimes(1);
  });

  it("returns invalid-link error for bad token", async () => {
    const request = new Request("http://localhost/api/acknowledge", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        originalToken: "bad-token",
        studentSignature: "Jane Doe",
        timestamp: new Date().toISOString(),
      }),
    });

    const response = await POST(request);
    expect(response.status).toBe(400);
  });
});
