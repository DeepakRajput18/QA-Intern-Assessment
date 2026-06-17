const { test, expect } = require('@playwright/test');
const LoginPage = require('../LoginPage');

test('Valid Login', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.open();

    await loginPage.login(
        'standard_user',
        'secret_sauce'
    );

    await expect(page).toHaveURL(/inventory/);
});

test('Invalid Login', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.open();

    await loginPage.login(
        'standard_user',
        'wrong_password'
    );

    await expect(
        page.locator('[data-test="error"]')
    ).toBeVisible();
});

test('Empty Username', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.open();

    await loginPage.login(
        '',
        'secret_sauce'
    );

    await expect(
        page.locator('[data-test="error"]')
    ).toBeVisible();
});

test('Empty Password', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.open();

    await loginPage.login(
        'standard_user',
        ''
    );

    await expect(
        page.locator('[data-test="error"]')
    ).toBeVisible();
});