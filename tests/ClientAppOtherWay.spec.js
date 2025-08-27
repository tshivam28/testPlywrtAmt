const { test, expect } = require('@playwright/test');

test("@WebstClient App Login", async ({page}) => {

    const email = "pekijiv135@luxpolar.com" ;
    const password = "Pekijiv135@luxpolar.com" ;
    
    const signIn = page.locator('#signInBtn');
    const productName = 'IPHONE 13 PRO';

    const products = page.locator(".card-body");
    const cardTitles = page.locator(".card-body a");

    await page.goto("https://rahulshettyacademy.com/client/");
   // console.log(await page.title());

    await page.getByPlaceholder('email@example.com').fill(email);
    await page.getByPlaceholder('enter your passsword').fill(password);
    await page.getByRole('button', {name:"Login"}).click();
    await page.waitForLoadState('networkidle');
    await page.screenshot({ path: 'screenshot.png' });

    await page.locator(".card-body").filter({hasText:productName}).getByRole("button", {name:"Add to Cart"}).click();

    await page.getByRole("listitem").getByRole('button', {name:"Cart"}).click();
    
    await page.locator("div li").first().waitFor();
    await expect(page.getByText(productName)).toBeVisible();
    await page.getByRole('button', {name:"Checkout"})
    

    await page.locator(".subtotal button").click();
    await page.waitForTimeout(3000);
    
    await page.getByPlaceholder("Select Country").pressSequentially("indi",{delay:2000});
    
    await page.getByRole("button", {name:"India"}).nth(1).click();

    await page.getByText("PLACE ORDER").click();
    
    await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ")
    
    
    const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
    console.log("orderId=>",orderId);

    //tr button
    await page.locator("tr button").click();
    await page.locator("button[routerlink*='myorders']").click();
    await page.locator("tbody").waitFor();

    /* ----------- Optimized ---------------------------*/
    const rows = await page.locator("tbody tr");

    for (let i = 0; i < await rows.count(); ++i) {
        const rowOrderId = await rows.nth(i).locator("th").textContent();
        if (orderId.includes(rowOrderId)) {
            await rows.nth(i).locator("button").first().click();
            break;
        }
    }
    const orderIdDetails = await page.locator(".col-text").textContent();
    expect(orderId.includes(orderIdDetails)).toBeTruthy();
    /* -------------------------------------------------*/
    
    await page.pause();
})