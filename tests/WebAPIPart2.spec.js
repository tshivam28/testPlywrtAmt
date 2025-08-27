const {test, expect} = require('@playwright/test');

let webContext;
test.beforeAll( async({browser}) => {

    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/client/");
    console.log("await page.title() =>",await page.title());
    await page.locator('#userEmail').fill("pekijiv135@luxpolar.com");
    await page.locator("#userPassword").fill("Pekijiv135@luxpolar.com");
    await page.locator("[value = 'Login']").click();
    await page.waitForLoadState('networkidle');
    await page.screenshot({ path: 'screenshot.png' });
    await context.storageState({path : 'state.json'})

    // invoking new browser with same token details
    webContext = await browser.newContext({storageState : 'state.json'});

});

test("Test case 1 Login", async ({}) => {

    const email = "pekijiv135@luxpolar.com";
    const productName = 'IPHONE 13 PRO';
    const page = await webContext.newPage();
    await page.goto("https://rahulshettyacademy.com/client/");
    
    const products = page.locator(".card-body");
    const titles = await page.locator(".card-body b").allTextContents();
    console.log("titles => ",titles);
    const count = await products.count();

    for (let i = 0; i < count; ++i) {
        if(await products.nth(i).locator('b').textContent() === productName)
        {
            await products.nth(i).locator('button:has-text("Add To Cart")').click();
            break;
        }
    }

    await page.locator("[routerlink*='cart']").click();
    await page.locator("div li").first().waitFor();
    const bool = await page.locator(`h3:has-text("${productName}")`).isVisible();
    expect(bool).toBeTruthy();

    await page.locator(".subtotal button").click();

    

    await page.locator(".form__cc .input.txt.text-validated").fill("4542 9931 9292 1111");
    
    await expect(page.locator(".user__name [type='text']").first()).toHaveText(email);
    
    await page.waitForTimeout(3000);
    await page.locator("[placeholder*='Select Country']").pressSequentially("indi",{delay:2000});
    const dropdown = page.locator(".ta-results");
    await dropdown.first().waitFor();
    const optionsCount = await dropdown.locator("button").count();
    
    for (let i = 0; i < optionsCount; ++i) {
        // const element = array[i];
        const text = await dropdown.locator("button").nth(i).textContent();
        console.log("text => " , text);
        
        if (text === " India") {
            await dropdown.locator("button").nth(i).click();
            break;
        }
    }

    await page.locator(".actions .action__submit ").click();
    await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ")
    const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
    console.log("orderId=>",orderId);
    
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
});







test("Test case 2 Login", async ({}) => {

    const email = "pekijiv135@luxpolar.com";
    const productName = 'IPHONE 13 PRO';
    const page = await webContext.newPage();
    await page.goto("https://rahulshettyacademy.com/client/");
    
    const products = page.locator(".card-body");
    const titles = await page.locator(".card-body b").allTextContents();
    console.log("titles => ",titles);
    const count = await products.count();
})