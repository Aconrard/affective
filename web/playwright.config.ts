import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests/e2e",
  use: {
    baseURL: "http://127.0.0.1:3000",
    headless: true,
  },
  webServer: {
    command: "npm run dev",
    url: "http://127.0.0.1:3000",
    reuseExistingServer: true,
    env: {
      JWT_SECRET: "playwright-secret",
      NEXT_PUBLIC_APP_URL: "http://127.0.0.1:3000",
      RESEND_API_KEY: "test",
      INSTRUCTOR_EMAIL: "instructor@example.com",
    },
  },
});
