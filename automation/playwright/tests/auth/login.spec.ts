import { test, expect, Page } from '@playwright/test';

const BASE_URL = 'https://www.saucedemo.com/';
const PASSWORD = 'secret_sauce';

const usernameInput = '[data-test="username"]';
const passwordInput = '[data-test="password"]';
const loginButton = '[data-test="login-button"]';
const errorMessage = '[data-test="error"]';
const errorCloseButton = '[data-test="error-button"]';
const pageTitle = '[data-test="title"]';

async function login(page: Page, username: string, password: string) {
  await page.locator(usernameInput).fill(username);
  await page.locator(passwordInput).fill(password);
  await page.locator(loginButton).click();
}

test.describe('SauceDemo Login Feature', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(BASE_URL);
  });

  test('TC01 - login page should display required elements', async ({ page }) => {
    await expect(page.locator(usernameInput)).toBeVisible();
    await expect(page.locator(passwordInput)).toBeVisible();
    await expect(page.locator(loginButton)).toBeVisible();
  });

  test('TC02 - user should login successfully with valid credentials', async ({ page }) => {
    await login(page, 'standard_user', PASSWORD);
    await expect(page).toHaveURL(/inventory\.html/);
    await expect(page.locator(pageTitle)).toHaveText('Products');
  });

  test('TC03 - login should fail with invalid username', async ({ page }) => {
    await login(page, 'wrong_user', PASSWORD);
    await expect(page.locator(errorMessage)).toBeVisible();
    await expect(page.locator(errorMessage)).toContainText('Username and password do not match any user in this service');
    await expect(page).toHaveURL(BASE_URL);
  });

  test('TC04 - login should fail with invalid password', async ({ page }) => {
    await login(page, 'standard_user', 'wrong_password');
    await expect(page.locator(errorMessage)).toBeVisible();
    await expect(page.locator(errorMessage)).toContainText('Username and password do not match any user in this service');
    await expect(page).toHaveURL(BASE_URL);
  });

  test('TC05 - username should be required', async ({ page }) => {
    await page.locator(passwordInput).fill(PASSWORD);
    await page.locator(loginButton).click();
    await expect(page.locator(errorMessage)).toContainText('Username is required');
  });

  test('TC06 - password should be required', async ({ page }) => {
    await page.locator(usernameInput).fill('standard_user');
    await page.locator(loginButton).click();
    await expect(page.locator(errorMessage)).toContainText('Password is required');
  });

  test('TC07 - login should fail when both fields are empty', async ({ page }) => {
    await page.locator(loginButton).click();
    await expect(page.locator(errorMessage)).toContainText('Username is required');
  });

  test('TC08 - locked user should not login', async ({ page }) => {
    await login(page, 'locked_out_user', PASSWORD);
    await expect(page.locator(errorMessage)).toContainText('locked out');
    await expect(page).toHaveURL(BASE_URL);
  });

  test('TC09 - password should be masked', async ({ page }) => {
    await expect(page.locator(passwordInput)).toHaveAttribute('type', 'password');
  });

  test('TC10 - error message should be dismissible', async ({ page }) => {
    await login(page, 'wrong_user', 'wrong_password');
    await expect(page.locator(errorMessage)).toBeVisible();
    await page.locator(errorCloseButton).click();
    await expect(page.locator(errorMessage)).toBeHidden();
  });

  test('TC11 - user should login using Enter key', async ({ page }) => {
    await page.locator(usernameInput).fill('standard_user');
    await page.locator(passwordInput).fill(PASSWORD);
    await page.locator(passwordInput).press('Enter');
    await expect(page).toHaveURL(/inventory\.html/);
    await expect(page.locator(pageTitle)).toHaveText('Products');
  });

  test('TC12 - problem user should login successfully', async ({ page }) => {
    await login(page, 'problem_user', PASSWORD);
    await expect(page).toHaveURL(/inventory\.html/);
  });

  test('TC13 - performance glitch user should login successfully', async ({ page }) => {
    await login(page, 'performance_glitch_user', PASSWORD);
    await expect(page).toHaveURL(/inventory\.html/, { timeout: 30_000 });
  });

  test('TC14 - error user should login successfully', async ({ page }) => {
    await login(page, 'error_user', PASSWORD);
    await expect(page).toHaveURL(/inventory\.html/);
  });

  test('TC15 - visual user should login successfully', async ({ page }) => {
    await login(page, 'visual_user', PASSWORD);
    await expect(page).toHaveURL(/inventory\.html/);
  });
});
