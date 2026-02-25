import { test, expect } from '@playwright/test';
import { ProductPage } from '../pages/productPage';
import { testData } from '../utils/testData';

test.describe('Related Best Seller Products', () => {

  test('Verify related section is visible', async ({ page }) => {
    const productPage = new ProductPage(page);
    await productPage.navigateToProduct(testData.productURL);

    await expect(productPage.relatedSection).toBeVisible();
  });

  test('Verify maximum 6 related products', async ({ page }) => {
    const productPage = new ProductPage(page);
    await productPage.navigateToProduct(testData.productURL);

    const count = await productPage.getRelatedCount();
    expect(count).toBeLessThanOrEqual(testData.maxRelated);
  });

  test('Verify navigation on clicking related product', async ({ page }) => {
    const productPage = new ProductPage(page);
    await productPage.navigateToProduct(testData.productURL);

    await productPage.clickRelatedProduct(0);
    await expect(page).not.toHaveURL(testData.productURL);
  });

  test('Verify price range validation', async ({ page }) => {
    const productPage = new ProductPage(page);
    await productPage.navigateToProduct(testData.productURL);

    const prices = await productPage.getProductPrices();

    const min = testData.mainPrice * (1 - testData.allowedVariation);
    const max = testData.mainPrice * (1 + testData.allowedVariation);

    for (const priceText of prices) {
      const price = parseFloat(priceText.replace(/[^0-9.]/g, ""));
      expect(price).toBeGreaterThanOrEqual(min);
      expect(price).toBeLessThanOrEqual(max);
    }
  });

});