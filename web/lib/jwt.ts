import jwt from "jsonwebtoken";
import type { EvaluationData } from "@/lib/evaluation-schema";

type EvaluationTokenPayload = {
  evaluation: EvaluationData;
};

const EXPIRATION = "7d";

function getSecret() {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error("JWT_SECRET is not configured.");
  }
  return secret;
}

export function signEvaluationToken(evaluation: EvaluationData) {
  return jwt.sign({ evaluation } satisfies EvaluationTokenPayload, getSecret(), {
    expiresIn: EXPIRATION,
  });
}

export function verifyEvaluationToken(token: string) {
  const decoded = jwt.verify(token, getSecret()) as EvaluationTokenPayload;
  return decoded.evaluation;
}
