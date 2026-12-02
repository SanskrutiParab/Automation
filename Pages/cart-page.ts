import { Locator, Page } from '@playwright/test';

export class ProductsPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async open(): Promise<void> {
    await this.page.goto('https://automationexercise.com/products');
  }

  productCard(productId: number): Locator {
    return this.page.locator('.product-image-wrapper').filter({
      has: this.page.locator(`.productinfo a[data-product-id="${productId}"]`),
    });
  }

  addToCartButton(productId: number): Locator {
    return this.productCard(productId).locator(`.productinfo a[data-product-id="${productId}"]`);
  }

  addedToCartModal(): Locator {
    return this.page.locator('#cartModal');
  }

  async addProduct(productId: number): Promise<void> {
    await this.addToCartButton(productId).click();
    await this.addedToCartModal().waitFor({ state: 'visible' });
  }

  async continueShopping(): Promise<void> {
    await this.page.locator('#cartModal button.close-modal').click();
    await this.addedToCartModal().waitFor({ state: 'hidden' });
  }

  async viewCart(): Promise<void> {
    await this.page.locator('#cartModal a[href="/view_cart"]').click();
  }
}

export class ProductDetailsPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async open(productId: number): Promise<void> {
    await this.page.goto(`https://automationexercise.com/product_details/${productId}`);
  }

  quantity(): Locator {
    return this.page.locator('#quantity');
  }

  addToCartButton(): Locator {
    return this.page.locator('button.btn.btn-default.cart');
  }

  async setQuantity(quantity: number): Promise<void> {
    await this.quantity().fill(String(quantity));
  }

  async addToCart(): Promise<void> {
    await this.addToCartButton().click();
  }
}

export class CartPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async open(): Promise<void> {
    await this.page.goto('https://automationexercise.com/view_cart');
  }

  cartRows(): Locator {
    return this.page.locator('#cart_info_table tbody tr');
  }

  rowByName(productName: string): Locator {
    return this.cartRows().filter({ hasText: productName });
  }

  productName(productName: string): Locator {
    return this.rowByName(productName).locator('.cart_description h4 a');
  }

  price(productName: string): Locator {
    return this.rowByName(productName).locator('.cart_price p');
  }

  quantity(productName: string): Locator {
    return this.rowByName(productName).locator('.cart_quantity button');
  }

  total(productName: string): Locator {
    return this.rowByName(productName).locator('.cart_total p');
  }

  removeButton(productName: string): Locator {
    return this.rowByName(productName).locator('.cart_quantity_delete');
  }

  async removeProduct(productName: string): Promise<void> {
    await this.removeButton(productName).click();
  }

  proceedToCheckoutButton(): Locator {
    return this.page.getByText('Proceed To Checkout', { exact: true });
  }

  checkoutModal(): Locator {
    return this.page.locator('#checkoutModal');
  }

  registerOrLoginLink(): Locator {
    return this.checkoutModal().getByRole('link', { name: 'Register / Login' });
  }
}
