import { Page, Locator } from '@playwright/test';

export class CartPage {
  readonly items: Locator;

  constructor(private page: Page) {
    this.items = page.locator('[data-test="inventory-item"]');
  }

  async checkout() {
    await this.page.getByRole('button', { name: 'Checkout' }).click();
  }
}
