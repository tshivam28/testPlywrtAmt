const { test, expect } = require('@playwright/test');

test('Playwright Special Locators', async ({ page }) => {
    //https://rahulshettyacademy.com/angularpractice
    await page.goto("https://rahulshettyacademy.com/angularpractice");

    // getByLabel() -> works on selections
    await page.getByLabel("Check me out if you Love IceCreams!").click();
    await page.getByLabel("Employed").check();
    
    // selectOption("") -> only works on select by options
    await page.getByLabel("Gender").selectOption("Female");


    // getByPlaceholder
    await page.getByPlaceholder("Password").fill("ASHISH");

    // getByRole
    await page.getByRole("button",{name:'Submit'}).click();
    await page.getByText("Success! The Form has been submitted successfully!. ").isVisible();
    
    await page.getByRole("link", {name:"Shop"}).click();

    await page.locator("app-card").filter({hasText:'Nokia Edge'}).getByRole("button").click();
    // npx playwright test --ui => command to track the test in ui mode
    await page.pause();
})