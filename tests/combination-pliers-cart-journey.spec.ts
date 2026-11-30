import { test, expect } from "@playwright/test";
import { HomePage } from "../pages/HomePage";

test("Add Combination Pliers to the shopping cart through the UI", async ({ page }) => {
  const homePage = new HomePage(page);

  await homePage.open();
  await homePage.searchFor("Combination Pliers");

  const productTitles = page.locator(".card-title");
  await expect(productTitles).toHaveText(["Combination Pliers"]);

  const productLink = page.getByRole("link", {
    name: /Combination Pliers/,
  });
  await expect(productLink).toHaveCount(1);
  await productLink.click();

  await expect(
    page.getByRole("heading", { name: "Combination Pliers", exact: true })
  ).toBeVisible();
  await expect(page.getByText("$14.15", { exact: true })).toBeVisible();

  await page.getByRole("button", { name: "Add to cart" }).click();
  await expect(page.getByRole("alert")).toHaveText(
    "Product added to shopping cart."
  );

  await page.getByRole("link", { name: "cart" }).click();

  const cartRow = page.getByRole("row").filter({
    has: page.getByRole("cell", { name: "Combination Pliers", exact: true }),
  });
  await expect(cartRow).toBeVisible();
  await expect(
    page.getByRole("spinbutton", { name: "Quantity for Combination Pliers" })
  ).toHaveValue("1");

  const table = page.getByRole("table");
  const headers = table.getByRole("row").first().getByRole("columnheader");
  const totalColumnIndex = (await headers.allTextContents()).findIndex(
    (header) => header.trim() === "Total"
  );

  expect(totalColumnIndex).toBeGreaterThanOrEqual(0);
  await expect(cartRow.getByRole("cell").nth(totalColumnIndex)).toHaveText(
    "$14.15"
  );
});
