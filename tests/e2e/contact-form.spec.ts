import { test, expect } from "@playwright/test";

test.describe("Contact Form", () => {
  test("should render the contact form", async ({ page }) => {
    await page.goto("/contact");
    await expect(page.locator("h1")).toContainText("Start a Conversation");
    await expect(page.locator("form")).toBeVisible();
  });

  test("contact form shows validation on empty submit", async ({ page }) => {
    await page.goto("/contact");
    await page.click('[type="submit"]');
    // HTML5 validation should trigger
    const nameInput = page.locator('[name="name"]');
    await expect(nameInput).toBeVisible();
  });

  test("successful form submission shows confirmation", async ({ page }) => {
    await page.goto("/contact");
    await page.fill('[name="name"]', "Test User");
    await page.fill('[name="email"]', "test@example.com");
    await page.fill('[name="message"]', "I am interested in structural engineering services for a large commercial project.");
    await page.click('[type="submit"]');
    await expect(page.getByText(/thank you|received/i)).toBeVisible({ timeout: 10000 });
  });
});

test.describe("Navigation", () => {
  test("home page loads", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("h1")).toBeVisible();
  });

  test("projects page loads", async ({ page }) => {
    await page.goto("/projects");
    await expect(page.locator("h1")).toContainText("Projects");
  });

  test("blog page loads", async ({ page }) => {
    await page.goto("/blog");
    await expect(page.locator("h1")).toContainText("Blog");
  });

  test("careers page loads", async ({ page }) => {
    await page.goto("/careers");
    await expect(page.locator("h1")).toContainText("Careers");
  });
});

test.describe("Admin Login", () => {
  test("login page renders", async ({ page }) => {
    await page.goto("/login");
    await expect(page.locator('input[type="email"]')).toBeVisible();
    await expect(page.locator('input[type="password"]')).toBeVisible();
  });

  test("invalid credentials show error", async ({ page }) => {
    await page.goto("/login");
    await page.fill('input[type="email"]', "wrong@example.com");
    await page.fill('input[type="password"]', "wrongpassword");
    await page.click('[type="submit"]');
    await expect(page.getByText(/failed|invalid|error/i)).toBeVisible({ timeout: 5000 });
  });
});
