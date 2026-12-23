import { defineConfig, devices } from "@playwright/test";

/** Checks a build made with NEXT_PUBLIC_DEMO=1. No login setup: the admin is off there. */
export default defineConfig({
  testDir: "./tests",
  testMatch: "**/09-demo.spec.ts",
  forbidOnly: !!process.env.CI,
  reporter: "list",
  use: { baseURL: process.env.DEMO_URL ?? "http://localhost:3000" },
  projects: [
    { name: "demo-desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "demo-phone", use: { ...devices["iPhone 14"] } },
  ],
});
