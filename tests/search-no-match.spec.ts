import { expect, test } from "@playwright/test";
import { HomePage } from "../pages/HomePage";

test("searching for a term with no matches shows no products", async ({ page }) => {
  const searchTerm = "zzzz-no-match";
  const home = new HomePage(page);

  await home.open();
  await home.searchFor(searchTerm);

  await expect(
    page.getByRole("heading", { name: `Searched for: ${searchTerm}` }),
  ).toBeVisible();
  await expect(page.getByText("No products found")).toBeVisible();
  await expect(page.getByRole("heading", { level: 5 })).toHaveCount(0);
});
