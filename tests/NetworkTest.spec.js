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

const fakePayLoadOrders = {data:[], message:"No Orders"};


let response;
// before executing any test this will execute
test.beforeAll( async() => {
    const apiContext = await request.newContext();
    const apiUtils = new ApiUtils(apiContext, loginPayLoad);
    response = await apiUtils.createOrder(orderPayLoad);
})



test("@API Place order", async ({page}) => {
    //javascript code part
    // we use these code parts to store the code in session local storage
    page.addInitScript(value => {
        window.localStorage.setItem('token', value)
    },response.token);

    await page.goto("https://rahulshettyacademy.com/client/");
    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*", 
        async route => {
            //intercepting responses - api response -> we insert fake response -> browser -> rende data on front end
            const response = await page.request.fetch(route.request());
            let body = JSON.stringify(fakePayLoadOrders);
            route.fulfill({
                response, 
                body,
            });
        }
    )
    //await page.pause();
    // await page.locator("tr button").click();
    await page.locator("button[routerlink*='myorders']").click();
    await page.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*");
    console.log(await page.locator(".mt-4").textContent());
    
    await page.pause();
})