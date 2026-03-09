import { expect, test } from "@playwright/test";

test("same-device handoff generates local PDF", async ({ page }) => {
  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60_000);
  const todayIso = local.toISOString().slice(0, 10);

  await page.goto("/");
  await page.fill('input[type="date"]', todayIso);
  await page.fill('input[type="email"]', "jane@example.com");
  await page.fill('input[name="studentLastName"]', "Doe");
  await page.fill('input[name="studentFirstName"]', "Jane");
  await page.fill("textarea", "Great progress");
  const ratingInputs = page.locator('input[type="radio"][value="4"]');
  const ratingCount = await ratingInputs.count();
  for (let index = 0; index < ratingCount; index += 1) {
    await ratingInputs.nth(index).click();
  }
  await page.getByRole("button", { name: /pass to student for review/i }).click();

  await expect(page.getByText(/device handoff mode is active/i)).toBeVisible();
  await expect(page.getByText("Student Acknowledgment")).toBeVisible();

  await page.getByLabel("Student signature").fill("Jane Doe");
  const downloadPromise = page.waitForEvent("download");
  await page
    .getByRole("button", { name: /i acknowledge & download pdf/i })
    .click();
  const download = await downloadPromise;

  await expect(
    page.getByText(/acknowledgment complete\. pdf generated for local save\/print/i),
  ).toBeVisible();
  expect(download.suggestedFilename()).toContain("_Affective_Evaluation.pdf");
});
