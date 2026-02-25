import { Page, Locator } from '@playwright/test';

export class ProductPage {
  readonly page: Page;
  readonly relatedSection: Locator;
  readonly relatedProducts: Locator;

  constructor(page: Page) {
    this.page = page;
    this.relatedSection = page.locator('#related-best-sellers');
    this.relatedProducts = page.locator('.related-product-item');
  }

  async navigateToProduct(url: string) {
    await this.page.goto(url);
  }

  async getRelatedCount() {
    return await this.relatedProducts.count();
  }

  async clickRelatedProduct(index: number) {
    await this.relatedProducts.nth(index).click();
  }

  async getProductPrices() {
    return await this.relatedProducts.locator('.price').allTextContents();
  }
}