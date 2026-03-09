import { renderToBuffer } from "@react-pdf/renderer";
import { NextResponse } from "next/server";
import { ZodError } from "zod";
import { EvaluationDocument } from "@/components/pdf/EvaluationDocument";
import { acknowledgeSchema } from "@/lib/evaluation-schema";
import { verifyEvaluationToken } from "@/lib/jwt";
import { EMAIL_FROM, getResendClient } from "@/lib/resend";

function getInstructorEmail(studentEmail: string) {
  return process.env.INSTRUCTOR_EMAIL ?? studentEmail;
}

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const payload = acknowledgeSchema.parse(json);

    const evaluation = verifyEvaluationToken(payload.originalToken);

    const pdfBuffer = await renderToBuffer(
      EvaluationDocument({
        evaluation,
        studentSignature: payload.studentSignature,
        timestamp: payload.timestamp,
      }),
    );

    const resend = getResendClient();
    await resend.emails.send({
      from: EMAIL_FROM,
      to: getInstructorEmail(evaluation.studentEmail),
      subject: `Affective Domain Evaluation - ${evaluation.studentLastName}`,
      text: "Attached is the completed Affective Domain Evaluation PDF.",
      attachments: [
        {
          filename: `${evaluation.studentLastName}_Affective_Evaluation.pdf`,
          content: pdfBuffer,
        },
      ],
    });

    return NextResponse.json({
      message: "Acknowledgment recorded and PDF emailed to instructor.",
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

    if (error instanceof Error && /jwt/i.test(error.message)) {
      return NextResponse.json(
        { message: "Link expired or invalid." },
        { status: 400 },
      );
    }

    return NextResponse.json(
      {
        message:
          error instanceof Error
            ? error.message
            : "Failed to complete acknowledgement.",
      },
      { status: 500 },
    );
  }
}
