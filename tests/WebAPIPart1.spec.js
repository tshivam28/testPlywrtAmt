const { test, expect, request } = require('@playwright/test');
const {ApiUtils} = require('./utils/APIUtils');

const loginPayLoad = {
    userEmail : "pekijiv135@luxpolar.com", 
    userPassword : "Pekijiv135@luxpolar.com"
};
const orderPayLoad = {
    orders:[
        {
            country:"India",
            productOrderedId:"67a8df56c0d3e6622a297ccd"
        }
    ]
}

let response;
// before executing any test this will execute
test.beforeAll( async() => {
    const apiContext = await request.newContext();
    const apiUtils = new ApiUtils(apiContext, loginPayLoad);
    response = await apiUtils.createOrder(orderPayLoad);
})


// // test1, test2, test3
// //this executed everytime before each test
// test.beforeEach("API testing", async ({page}) => {
//     //s
// })



test("@API Place order", async ({page}) => {
    //javascript code part
    // we use these code parts to store the code in session local storage
    page.addInitScript(value => {
        window.localStorage.setItem('token', value)
    },response.token);

    await page.goto("https://rahulshettyacademy.com/client/");

    // await page.locator("tr button").click();
    await page.locator("button[routerlink*='myorders']").click();
    await page.locator("tbody").waitFor();

    /* ----------- Optimized ---------------------------*/
    const rows = page.locator("tbody tr");

    for (let i = 0; i < await rows.count(); ++i) {
        const rowOrderId = await rows.nth(i).locator("th").textContent();
        if (response.orderId.includes(rowOrderId)) {
            await rows.nth(i).locator("button").first().click();
            break;
        }
    }
    const orderIdDetails = await page.locator(".col-text").textContent();
    await page.pause();
    expect(response.orderId.includes(orderIdDetails)).toBeTruthy();
    /* -------------------------------------------------*/

    /// Verify if the order created is showing in history page
    // Precondition - create order
    
    await page.pause();
})