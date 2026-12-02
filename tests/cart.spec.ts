import { test, expect } from '@playwright/test';
import { CartPage, ProductDetailsPage, ProductsPage } from '../Pages/cart-page';
import { cartTestData } from './test-data/cart-test-data';

test.describe('Cart', () => {
  test('adds a product and verifies its name and price', async ({ page }) => {
    const products = new ProductsPage(page);
    const cart = new CartPage(page);

    await products.open();
    await products.addProduct(cartTestData.blueTop.id);

    await expect(products.addedToCartModal()).toContainText('Your product has been added to cart');
    await products.viewCart();

    await expect(cart.productName(cartTestData.blueTop.name)).toHaveText(cartTestData.blueTop.name);
    await expect(cart.price(cartTestData.blueTop.name)).toHaveText(cartTestData.blueTop.price);
  });

  test('adds multiple products to the cart', async ({ page }) => {
    const products = new ProductsPage(page);
    const cart = new CartPage(page);

    await products.open();
    await products.addProduct(cartTestData.blueTop.id);
    await expect(products.addedToCartModal()).toBeVisible();
    await products.continueShopping();

    await products.addProduct(cartTestData.menTshirt.id);
    await expect(products.addedToCartModal()).toBeVisible();
    await products.viewCart();

    await expect(cart.cartRows()).toHaveCount(2);
    await expect(cart.productName(cartTestData.blueTop.name)).toBeVisible();
    await expect(cart.productName(cartTestData.menTshirt.name)).toBeVisible();
  });

  test('adds the same product twice and increases its quantity', async ({ page }) => {
    const products = new ProductsPage(page);
    const cart = new CartPage(page);

    await products.open();
    await products.addProduct(cartTestData.blueTop.id);
    await expect(products.addedToCartModal()).toBeVisible();
    await products.continueShopping();

    await products.addProduct(cartTestData.blueTop.id);
    await expect(products.addedToCartModal()).toBeVisible();
    await products.viewCart();

    await expect(cart.cartRows()).toHaveCount(1);
    await expect(cart.quantity(cartTestData.blueTop.name)).toHaveText('2');
  });

  test('updates the quantity from product details', async ({ page }) => {
    const details = new ProductDetailsPage(page);
    const cart = new CartPage(page);

    await details.open(cartTestData.blueTop.id);
    await details.setQuantity(3);
    await details.addToCart();

    await expect(page.locator('#cartModal')).toContainText('Your product has been added to cart');
    await page.locator('#cartModal a[href="/view_cart"]').click();

    await expect(cart.quantity(cartTestData.blueTop.name)).toHaveText('3');
    await expect(cart.total(cartTestData.blueTop.name)).toHaveText('Rs. 1500');
  });

  test('removes one product while retaining another', async ({ page }) => {
    const products = new ProductsPage(page);
    const cart = new CartPage(page);

    await products.open();
    await products.addProduct(cartTestData.blueTop.id);
    await products.continueShopping();
    await products.addProduct(cartTestData.menTshirt.id);
    await products.viewCart();

    await cart.removeProduct(cartTestData.blueTop.name);

    await expect(cart.productName(cartTestData.blueTop.name)).toHaveCount(0);
    await expect(cart.productName(cartTestData.menTshirt.name)).toBeVisible();
  });

  test('removes the last product and displays the empty cart state', async ({ page }) => {
    const products = new ProductsPage(page);
    const cart = new CartPage(page);

    await products.open();
    await products.addProduct(cartTestData.blueTop.id);
    await products.viewCart();

    await cart.removeProduct(cartTestData.blueTop.name);

    await expect(cart.cartRows()).toHaveCount(0);
    await expect(page.getByText('Cart is empty!', { exact: false })).toBeVisible();
  });

  test('preserves the cart after navigating to other pages', async ({ page }) => {
    const products = new ProductsPage(page);
    const cart = new CartPage(page);

    await products.open();
    await products.addProduct(cartTestData.blueTop.id);
    await products.viewCart();

    await page.goto('https://automationexercise.com/');
    await expect(page).toHaveURL('https://automationexercise.com/');

    await page.goto('https://automationexercise.com/products');
    await cart.open();

    await expect(cart.productName(cartTestData.blueTop.name)).toBeVisible();
    await expect(cart.quantity(cartTestData.blueTop.name)).toHaveText('1');
  });

  test('shows the guest checkout login prompt', async ({ page }) => {
    const products = new ProductsPage(page);
    const cart = new CartPage(page);

    await products.open();
    await products.addProduct(cartTestData.blueTop.id);
    await products.viewCart();

    await cart.proceedToCheckoutButton().click();

    await expect(cart.checkoutModal()).toBeVisible();
    await expect(cart.checkoutModal()).toContainText('Register / Login account to proceed on checkout');
    await expect(cart.registerOrLoginLink()).toBeVisible();
  });
});
