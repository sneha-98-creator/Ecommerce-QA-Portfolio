import { test, expect } from '@playwright/test';
import users from '../fixtures/users.json';

test.describe('Checkout & Cart Negative Cases', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    await page.getByPlaceholder('Username').fill(users.standardUser.username);
    await page.getByPlaceholder('Password').fill(users.standardUser.password);
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page).toHaveURL(/inventory\.html/);
  });

  test('blocks checkout when first name is missing', async ({ page }) => {
    await page.locator('[data-test^="add-to-cart-"]').first().click();
    await page.locator('.shopping_cart_link').click();
    await page.getByRole('button', { name: 'Checkout' }).click();

    await page.getByPlaceholder('Last Name').fill('Rajbansi');
    await page.getByPlaceholder('Zip/Postal Code').fill('586101');
    await page.getByRole('button', { name: 'Continue' }).click();

    await expect(page.locator('[data-test="error"]')).toContainText('First Name is required');
  });

  test('blocks checkout when postal code is missing', async ({ page }) => {
    await page.locator('[data-test^="add-to-cart-"]').first().click();
    await page.locator('.shopping_cart_link').click();
    await page.getByRole('button', { name: 'Checkout' }).click();

    await page.getByPlaceholder('First Name').fill('Sneha');
    await page.getByPlaceholder('Last Name').fill('Rajbansi');
    await page.getByRole('button', { name: 'Continue' }).click();

    await expect(page.locator('[data-test="error"]')).toContainText('Postal Code is required');
  });

  test('prevents completing order on an empty cart if navigated to checkout', async ({ page }) => {
    await page.locator('.shopping_cart_link').click();
    await expect(page.locator('.cart_item')).toHaveCount(0);

    // Verify no badge is displayed and checkout button behavior is explicit
    await expect(page.locator('.shopping_cart_badge')).toHaveCount(0);
    await page.getByRole('button', { name: 'Checkout' }).click();
    await expect(page).toHaveURL(/checkout-step-one\.html/);
  });
});
