
import { test, expect } from "@playwright/test";
import { HomePage } from "../pages/HomePage";

test("Add Combination Pliers to the cart through the UI", async ({ page }) => {
  const homePage = new HomePage(page);

  // Open Toolshop and search for Combination Pliers.
  await homePage.open();
  await homePage.searchFor("Combination Pliers");

  // Verify that the search results contain the expected product.
  await homePage.expectOnlyProductsContaining("Combination Pliers");

  // Open the matching product.
  const productTitle = page
    .locator('[data-test="product-name"]')
    .filter({ hasText: "Combination Pliers" });

  await expect(productTitle).toBeVisible();
  await productTitle.click();

  // Verify that the product page has opened.
  await expect(page).toHaveURL(/\/product\//);

  // Add the product to the cart.
  const addToCartButton = page.locator('[data-test="add-to-cart"]');
  await expect(addToCartButton).toBeVisible();
  await addToCartButton.click();

  // Verify the cart indicator displays one item.
  const cartIndicator = page.locator('[data-test="nav-cart"]');
  await expect(cartIndicator).toContainText("1");
});
