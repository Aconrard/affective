import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json(
    {
      message:
        "Server acknowledgment is disabled. Use same-device handoff on the main page.",
    },
    { status: 410 },
  );
}
