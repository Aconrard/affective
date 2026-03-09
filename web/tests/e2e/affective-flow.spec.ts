import { expect, test } from "@playwright/test";
import jwt from "jsonwebtoken";

test("instructor and student flow triggers acknowledge API", async ({ page }) => {
  const evaluationPayload = {
    courseNumber: "#245001 (Gerke)",
    dateOfEvaluation: "2026-03-08",
    milestone: "Milestone #1",
    studentLastName: "Doe",
    studentFirstName: "Jane",
    studentEmail: "jane@example.com",
    metrics: {
      integrity: 4,
      compassion: 4,
      accountability: 4,
      respect: 4,
      empathy: 4,
      selfMotivation: 4,
      appearancePersonalHygiene: 4,
      selfConfidence: 4,
    },
    facultyComments: "Great progress",
  };

  const token = jwt.sign({ evaluation: evaluationPayload }, "playwright-secret", {
    expiresIn: "7d",
  });

  await page.route("**/api/evaluate", async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        message: "Evaluation submitted. Student acknowledgement email sent.",
        acknowledgeUrl: `http://127.0.0.1:3000/acknowledge?token=${token}`,
      }),
    });
  });

  let acknowledgePosted = false;
  await page.route("**/api/acknowledge", async (route) => {
    const body = route.request().postDataJSON() as { studentSignature?: string };
    acknowledgePosted = body.studentSignature === "Jane Doe";
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        message: "Acknowledgment recorded and PDF emailed to instructor.",
      }),
    });
  });

  await page.goto("/");
  await page.fill('input[type="date"]', "2026-03-08");
  await page.fill('input[type="email"]', "jane@example.com");
  await page.fill('input[name="studentLastName"]', "Doe");
  await page.fill('input[name="studentFirstName"]', "Jane");
  await page.fill("textarea", "Great progress");
  await page.click('button[type="submit"]');

  await expect(page.getByText(/student acknowledgement email sent/i)).toBeVisible();

  await page.goto(`/acknowledge?token=${token}`);
  await expect(page.getByText("Student Acknowledgment")).toBeVisible();
  await page.getByLabel("Student signature").fill("Jane Doe");
  await page.getByRole("button", { name: /i acknowledge/i }).click();

  await expect(
    page.getByText(/Acknowledgment recorded and PDF emailed to instructor/i),
  ).toBeVisible();
  expect(acknowledgePosted).toBe(true);
});
