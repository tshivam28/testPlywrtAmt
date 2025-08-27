const { test, expect } = require('@playwright/test');

test("Popup validations", async ({page}) => {
    // page navigation back and forward
    await page.goto("https://rahulshettyacademy.com/AutomationPractice");
    // await page.goto("https://google.com/");
    // await page.goBack();
    // await page.goForward();
    // await page.goBack();

    await expect(page.locator("#displayed-text")).toBeVisible();
    await page.locator("#hide-textbox").click();
    await expect(page.locator("#displayed-text")).toBeHidden();
    

    //#confirmbtn
    await page.locator("#confirmbtn").click();
    page.on('dialog', dialog => dialog.accept());

    await page.locator("#confirmbtn").click();
    page.on('dialog', dialog => dialog.dismiss());

    // hover
    await page.locator("#mousehover").hover();



    // first switch to the frames
    // and then work in it
    const framesPage = page.frameLocator("#courses-iframe");
    await framesPage.locator("li a[href*='lifetime-access']:visible").click();
    const textCheck = await framesPage.locator(".text h2").textContent();
    console.log(textCheck.split(" ")[1]);
    
    await page.pause();

})











test("Screenshot and Visual comparison", async ({page}) => {
    // page navigation back and forward
    await page.goto("https://rahulshettyacademy.com/AutomationPractice");
    await expect(page.locator("#displayed-text")).toBeVisible();
    await page.locator("#displayed-text").screenshot({path:'partialScreenshot.png'});
    await page.locator("#hide-textbox").click();
    await page.screenshot({path:'screenshot.png'})
    await expect(page.locator("#displayed-text")).toBeHidden();
})









// test("visual", async ({ page }) => {
//     await page.goto("https://www.google.com/");
//     expect(await page.screenshot()).toMatchSnapshot('landing.png');
// });
