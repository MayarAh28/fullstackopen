const { test, expect, beforeEach, describe } = require("@playwright/test");
const { loginWith, createBlog } = require("./helper");

describe("Blog app", () => {
  beforeEach(async ({ page, request }) => {
    await request.post("/api/testing/reset");

    await request.post("/api/users", {
      data: {
        name: "mayar alahmad",
        username: "mayar",
        password: "test@1234",
      },
    });
    await request.post("/api/users", {
      data: {
        name: "test eltestawy",
        username: "test",
        password: "test@1234",
      },
    });

    await page.goto("/");
  });

  // test("Login form is shown", async ({ page }) => {
  //   await expect(page.getByLabel("username")).toBeVisible();
  //   await expect(page.getByLabel("password")).toBeVisible();
  //   await expect(page.getByRole("button", { name: "login" })).toBeVisible();
  // });

  describe("Login", () => {
    test("succeeds with correct credentials", async ({ page }) => {
      await loginWith(page, "mayar", "test@1234");
      await expect(page.getByRole("button", { name: "logout" })).toBeVisible();
    });

    test("fails with wrong credentials", async ({ page }) => {
      await loginWith(page, "mayas", "test@4321");
      await expect(page.getByText("wrong user name or password")).toBeVisible();
    });
  });

  describe("When logged in", () => {
    beforeEach(async ({ page }) => {
      await loginWith(page, "mayar", "test@1234");
    });

    test("a new blog can be created", async ({ page }) => {
      await createBlog(
        page,
        "first blog",
        "mayar alahmad",
        "https://www.google.com"
      );

      await expect(
        page.getByText("a new blog first blog by mayar alahmad added")
      ).toBeVisible();
      await expect(page.getByRole("link", {name:"first blog by mayar alahmad"})).toBeVisible();
    });

    describe("and several blogs existed", () => {
      beforeEach(async ({ page }) => {
        await createBlog(
          page,
          "first blog",
          "mayar alahmad",
          "https://www.google.com"
        );
        await createBlog(
          page,
          "second blog",
          "mayar alahmad",
          "https://www.google.com"
        );
        await createBlog(
          page,
          "third blog",
          "mayar alahmad",
          "https://www.google.com"
        );
      });

      test("the blog can be liked", async ({ page }) => {
        await page.getByRole("link", { name: "first blog by mayar alahmad" }).click();
        await page.getByRole("button", { name: "like" }).click();
        await expect(page.getByText("likes 1")).toBeVisible();
      });
      
      test("the user who added the blog can delete the blog", async ({
        page,
      }) => {
        page.once("dialog", (dialog) => dialog.accept());
        await page.getByRole("link", { name: "first blog by mayar alahmad" }).click();
        await page.getByRole("button", { name: "remove" }).click();
        await expect(
          page.getByText("first blog mayar alahmad")
        ).not.toBeVisible();
      });

      // test("the user who added the blog sees the blog's delete button", async ({
      //   page,
      // }) => {
      //   const firstBlog = page
      //     .locator(".blog", { hasText: "first blog" })
      //     .first();
      //   await firstBlog.getByRole("button", { name: "show" }).click();
      //   await expect(
      //     firstBlog.getByRole("button", { name: "remove" })
      //   ).toBeVisible();
      //   await page.getByRole("button", { name: "logout" }).click();
      //   await loginWith(page, "test", "test@1234");
      //   await firstBlog.getByRole("button", { name: "show" }).click();
      //   await expect(
      //     firstBlog.getByRole("button", { name: "remove" })
      //   ).not.toBeVisible();
      // });

      // test("the blogs are arranged in the order according to the likes, the blog with the most likes first", async ({
      //   page,
      // }) => {
      //   const firstBlog = page
      //     .locator(".blog", { hasText: "first blog" })
      //     .first();
      //   const secondBlog = page
      //     .locator(".blog", { hasText: "second blog" })
      //     .first();
      //   const thirdBlog = page
      //     .locator(".blog", { hasText: "third blog" })
      //     .first();

      //   await firstBlog.getByRole("button", { name: "show" }).click();
      //   await secondBlog.getByRole("button", { name: "show" }).click();
      //   await thirdBlog.getByRole("button", { name: "show" }).click();

      //   await firstBlog.getByRole("button", { name: "like" }).click();
      //   await expect(firstBlog.getByText("likes 1")).toBeVisible();

      //   await secondBlog.getByRole("button", { name: "like" }).click();
      //   await expect(secondBlog.getByText("likes 1")).toBeVisible();
      //   await secondBlog.getByRole("button", { name: "like" }).click();
      //   await expect(secondBlog.getByText("likes 2")).toBeVisible();

      //   await thirdBlog.getByRole("button", { name: "like" }).click();
      //   await expect(thirdBlog.getByText("likes 1")).toBeVisible();
      //   await thirdBlog.getByRole("button", { name: "like" }).click();
      //   await expect(thirdBlog.getByText("likes 2")).toBeVisible();
      //   await thirdBlog.getByRole("button", { name: "like" }).click();
      //   await expect(thirdBlog.getByText("likes 3")).toBeVisible();

      //   const blogs = page.locator(".blog");
      //   await expect(blogs.first()).toContainText("third blog");
      // });
    });
  });
});
