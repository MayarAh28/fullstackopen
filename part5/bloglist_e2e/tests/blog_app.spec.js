const { test, expect, beforeEach, describe } = require("@playwright/test");

describe("Blog app", () => {
  beforeEach(async ({ page, request }) => {
    const resetRes = await request.post("/api/testing/reset");

    const userRes = await request.post("/api/users", {
      data: {
        name: "mayar alahmad",
        username: "mayar",
        password: "test@1234",
      },
    });

    await page.goto("/");
  });

  test("Login form is shown", async ({ page }) => {
    await expect(page.getByLabel("username")).toBeVisible();
    await expect(page.getByLabel("password")).toBeVisible();
    await expect(page.getByRole("button", { name: "login" })).toBeVisible();
  });

  describe("Login", () => {
    test("succeeds with correct credentials", async ({ page }) => {
      await page.getByLabel("username").fill("mayar");
      await page.getByLabel("password").fill("test@1234");
      await page.getByRole("button", { name: "login" }).click();
      await expect(page.getByText("mayar alahmad logged in")).toBeVisible();
    });

    test("fails with wrong credentials", async ({ page }) => {
      await page.getByLabel("username").fill("mayas");
      await page.getByLabel("password").fill("test@1234");
      await page.getByRole("button", { name: "login" }).click();
      await expect(page.getByText("wrong user name or password")).toBeVisible();
    });
  });

  describe("When logged in", () => {
    beforeEach(async ({ page }) => {
      await page.getByLabel("username").fill("mayar");
      await page.getByLabel("password").fill("test@1234");
      await page.getByRole("button", { name: "login" }).click();
      await expect(page.getByText("mayar alahmad logged in")).toBeVisible();
    });

    test("a new blog can be created", async ({ page }) => {
      await page.getByRole("button", {name: "create new blog"}).click();
      await page.getByPlaceholder("title").fill("test title")
      await page.getByPlaceholder("author").fill("mayar alahmad")
      await page.getByPlaceholder("url").fill("https://www.google.com")
      await page.getByRole("button", {name: "create"}).click();
      await expect(page.getByText("a new blog test title by mayar alahmad added")).toBeVisible()
    });
  });
});
