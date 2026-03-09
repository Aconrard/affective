import { NextResponse } from "next/server";
import { ZodError } from "zod";
import { EvaluationEmail } from "@/components/emails/EvaluationEmail";
import { evaluationSchema } from "@/lib/evaluation-schema";
import { signEvaluationToken } from "@/lib/jwt";
import { EMAIL_FROM, getResendClient } from "@/lib/resend";

function getAppUrl() {
  return process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
}

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const parsed = evaluationSchema.parse(json);

    const token = signEvaluationToken(parsed);
    const acknowledgeUrl = `${getAppUrl()}/acknowledge?token=${encodeURIComponent(token)}`;

    const resend = getResendClient();
    await resend.emails.send({
      from: EMAIL_FROM,
      to: parsed.studentEmail,
      subject: "Affective Domain Evaluation Acknowledgment Required",
      react: EvaluationEmail({
        studentFirstName: parsed.studentFirstName,
        acknowledgeUrl,
      }),
    });

    return NextResponse.json({
      message: "Evaluation submitted. Student acknowledgement email sent.",
      acknowledgeUrl,
    });
  } catch (error) {
    if (error instanceof ZodError) {
      return NextResponse.json(
        {
          message: "Invalid payload.",
          details: error.flatten().fieldErrors,
        },
        { status: 400 },
      );
    }

    return NextResponse.json(
      {
        message:
          error instanceof Error
            ? error.message
            : "Failed to submit evaluation.",
      },
      { status: 500 },
    );
  }
}
