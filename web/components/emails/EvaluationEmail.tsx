import {
  Body,
  Button,
  Container,
  Head,
  Html,
  Preview,
  Section,
  Text,
} from "@react-email/components";

type EvaluationEmailProps = {
  studentFirstName: string;
  acknowledgeUrl: string;
};

export function EvaluationEmail({
  studentFirstName,
  acknowledgeUrl,
}: EvaluationEmailProps) {
  return (
    <Html>
      <Head />
      <Preview>Affective Domain Evaluation acknowledgment required</Preview>
      <Body style={{ fontFamily: "Arial, sans-serif", backgroundColor: "#f8fafc" }}>
        <Container style={{ backgroundColor: "#ffffff", padding: "24px" }}>
          <Section>
            <Text>Hello {studentFirstName},</Text>
            <Text>
              Your instructor has completed your Affective Domain Evaluation.
              Please review and acknowledge it using the secure link below.
            </Text>
            <Button
              href={acknowledgeUrl}
              style={{
                backgroundColor: "#0f172a",
                color: "#ffffff",
                padding: "12px 16px",
                borderRadius: "6px",
                textDecoration: "none",
                display: "inline-block",
              }}
            >
              Review and Acknowledge
            </Button>
            <Text style={{ marginTop: "16px" }}>
              If the button does not work, copy/paste this URL:
            </Text>
            <Text>{acknowledgeUrl}</Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}
