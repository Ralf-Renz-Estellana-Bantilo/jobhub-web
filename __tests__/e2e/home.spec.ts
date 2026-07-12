import { test, expect } from "@playwright/test";

test.describe("Home Page", () => {
    test("redirects unauthenticated users to login", async ({ page }) => {
        await page.goto("/");
        await expect(page).toHaveURL(/\/login/);
        await expect(page.getByText("Welcome to JobHub AI")).toBeVisible();
    });

    test("login page has Google and GitHub buttons", async ({ page }) => {
        await page.goto("/login");
        await expect(page.getByText("Continue with Google")).toBeVisible();
        await expect(page.getByText("Continue with GitHub")).toBeVisible();
    });
});
