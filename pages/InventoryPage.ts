import { Page, Locator } from '@playwright/test';

export class InventoryPage {
  readonly title: Locator;
  readonly cartBadge: Locator;
  readonly sortSelect: Locator;
  readonly prices: Locator;

  constructor(private page: Page) {
    this.title = page.locator('[data-test="title"]');
    this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    this.sortSelect = page.locator('[data-test="product-sort-container"]');
    this.prices = page.locator('[data-test="inventory-item-price"]');
  }

  // Finds the product card by its name and clicks its "Add to cart" button
  async addToCart(productName: string) {
    await this.page
      .locator('[data-test="inventory-item"]')
      .filter({ hasText: productName })
      .getByRole('button', { name: 'Add to cart' })
      .click();
  }

  async sortBy(option: 'az' | 'za' | 'lohi' | 'hilo') {
    await this.sortSelect.selectOption(option);
  }

  // Returns prices as numbers, in the order they appear on the page
  async getPrices(): Promise<number[]> {
    const texts = await this.prices.allTextContents();
    return texts.map((text) => Number(text.replace('$', '')));
  }

  async openCart() {
    await this.page.locator('[data-test="shopping-cart-link"]').click();
  }
}
