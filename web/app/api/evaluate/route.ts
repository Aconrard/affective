import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json(
    {
      message:
        "Server evaluation submission is disabled. Use same-device handoff on the main page.",
    },
    { status: 410 },
  );
}
