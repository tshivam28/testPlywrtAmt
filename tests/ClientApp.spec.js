const {test, expect} = require('@playwright/test');


// one test unit case = It is considered a single test unit
// remember the syntax
// test ("title: string, body:function")

// test("First Playwright Test Case", async function(){

// fixtures - are basically global variables, available to all the project
// test("First Playwright Test Case", async ({fixtures}) => {
// test("First Playwright Test Case", async ({browser}) => {
    //Playwright code
    //step 1 - open browser
    //step 2 - enter id-pass - 2sec
    //step 3 - click
    
    // await - added in code, as javascript is asynchronous, therefore tries to run multiple steps
    // async await is always used in combination,
    // If no awaut is used in your code, no need to define function as async

// })
test("Client App Login", async ({page}) => {

    // const userName = page.locator('#userEmail') ;
    // const password = page.locator("[type='password']") ;
    // const signIn = page.locator('#signInBtn');
    // const cardTitles = page.locator(".card-body a");

    await page.goto("https://rahulshettyacademy.com/client/");
    console.log(await page.title());

    await page.locator('#userEmail').fill("pekijiv135@luxpolar.com");
    await page.locator("#userPassword").fill("Pekijiv135@luxpolar.com");
    await page.locator("[value = 'Login']").click();

    // wait until something is loaded
    // after login network must be busy in making all the calls
    // therefore we are asking just to wait till all the network calls are made and loaded
    
    await page.waitForLoadState('networkidle');
    //alternative for networkidle
    //await page.locator(".card-body b").first().waitFor();
    
    await page.screenshot({ path: 'screenshot.png' });

    const titles = await page.locator(".card-body b").allTextContents();
    console.log("titles => ",titles);

    const products = page.locator(".card-body");
    const productName = 'IPHONE 13 PRO';
    
    const count = await products.count();

    for (let i = 0; i < count; ++i) {
        if(await products.nth(i).locator('b').textContent() === productName)
        {
            await products.nth(i).locator('button:has-text("Add To Cart")').click();
            break;
        }
    }
    // await page.locator('nav button:has-text("Cart")').click();
    await page.locator("[routerlink*='cart']").click();
    await page.locator("div li").first().waitFor();
    const bool = await page.locator(`h3:has-text("${productName}")`).isVisible();
    expect(bool).toBeTruthy();

    await page.locator(".subtotal button").click();

    const email = "pekijiv135@luxpolar.com";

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
    // await page.waitForTimeout(3000);
    // await page.locator(".payment__type--cc").click();
    await page.locator(".actions .action__submit ").click();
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

    /* ---------------------- BruteForce
    //await page.waitForTimeout(3000);
    //await page.waitForLoadState('networkidle');
    const allOrderIds = await page.locator("tbody tr th").allTextContents();
    console.log("allOrderIds => ", allOrderIds);
    // --------------
    const match = orderId.match(/\|\s*([a-f0-9]+)\s*\|/i);
    const orderIdSimple = match ? match[1] : null;
    console.log("orderIdSimple =>",orderIdSimple); // Output: 6880c67a6f585eb60d3ccb9d
    // --------------

    for (let i = 0; i < allOrderIds.length; ++i) {
        const elementToNotice = allOrderIds[i];
        
        if (orderIdSimple.toString() === elementToNotice.toString()) {
            console.log("FOUND");
            //const allDetails = await page.locator('tbody tr button:has-text("View")').nth(i).allTextContents();
            //const allDetails = await page.locator('tbody tr').nth(i).allTextContents();
            //console.log("allDetails=>",allDetails);
            await page.locator('tbody tr button:has-text("View")').nth(i).click();
            await page.waitForTimeout(3000);
            await page.waitForLoadState('networkidle');
            break;
        }
        else{
            console.log("NOT FOUND");
        }
    }
    */
    
    await page.pause();
})