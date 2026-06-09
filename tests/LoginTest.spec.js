const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const loginData = require('../Utility/loginData');

test.describe('Login Tests', () => {

    for (const testdata of loginData) {

    test(`${testdata.testName}`, async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.navigate();
        await loginPage.login(testdata.username, testdata.password);});
  }  })
