import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import users from '../test-data/users.json';

test.describe('Checkout Flow Module', () => {
  test('should complete end-to-end purchase @smoke', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);

    // 1. Login
    await loginPage.goto();
    await loginPage.login(users.standardUser.username, users.standardUser.password);
    await expect(inventoryPage.pageTitle).toHaveText('Products');

    // 2. Add item to cart and open cart
    await inventoryPage.addProductToCart('sauce-labs-backpack');
    await expect(inventoryPage.cartBadge).toHaveText('1');
    await inventoryPage.openCart();

    // 3. Verify item in cart and proceed to checkout
    await expect(cartPage.cartItems).toHaveCount(1);
    await cartPage.proceedToCheckout();

    // 4. Fill customer info and complete order
    await cartPage.fillCustomerInfo('Sneha', 'Rajbansi', '586101');
    await cartPage.finishOrder();

    // 5. Verify order confirmation
    await expect(cartPage.confirmationHeader).toHaveText('Thank you for your order!');
  });
});
