const { test, expect } = require('@playwright/test');
require.promises;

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
test("Browser Playwright Test Case", async ({ browser }) => {

    const context = await browser.newContext();
    const page = await context.newPage();

    const userName = page.locator('#username');
    const password = page.locator("[type='password']");
    const signIn = page.locator('#signInBtn');
    const cardTitles = page.locator(".card-body a");


    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await page.title());

    //CSS, XPATH
    // Playwright predominantly uses CSS
    // ----------------------------------------
    // How to make CSS identification
    // 1. If ID is present
    // ==> CSS -> tagname#id (or) #id

    // 2. If class attribute is present
    // ==> CSS -> tagname.class (or) .class

    // 3. write CSS based on any attribute
    // ==> CSS -> [attribute='value']

    // 4. write CSS with traversing from parent to child
    // ==> CSS -> parenttagname >> childtagname

    // 5. If needs to write locator based on text
    // ==> text=''
    // ----------------------------------------

    // page.locator - helps to locate anything on the page
    // replace type (deprecated) wih fill
    await page.locator('#username').fill("rahulshetty");

    await page.locator("[type='password']").fill("learning");
    await page.locator("#signInBtn").click();
    // wait until this locator shown up on the page
    // extract text from the error message element
    console.log(await page.locator("[style*='block']").textContent());

    // to check if the error message has that particular text or not
    await expect(page.locator("[style*='block']")).toContainText('Incorrect'); // no-error
    // await expect(page.locator("[style*='block']")).toContainText('Ashish'); // error


    await userName.fill("");
    await userName.fill("rahulshettyacademy");
    await password.fill("learning");
    await signIn.click();
    console.log(await cardTitles.first().textContent());
    console.log(await cardTitles.nth(1).textContent());

    // get all the card titles in the list
    const allCardTitles = await cardTitles.allTextContents();
    console.log(allCardTitles);
})

// no need to add browser explicitely if we don't need to inject some cookies or other stuff
// we can directly open the page in browser, as page directly gives us the default feature of the browser fixture
test("UI Controls", async ({/*browser,*/ page }) => {

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");

    const userName = page.locator('#username');
    const password = page.locator("[type='password']");
    const signIn = page.locator('#signInBtn');

    // dropdown
    const dropdown = page.locator("select.form-control");
    await dropdown.selectOption("consult");
    //await page.pause();

    // radio button
    await page.locator(".radiotextsty").last().click();
    await page.locator("#okayBtn").click();

    console.log(await page.locator(".radiotextsty").last().isChecked());
    await expect(page.locator(".radiotextsty").last()).toBeChecked();

    // checkbox
    await page.locator("#terms").click();
    await expect(page.locator("#terms")).toBeChecked();
    await page.locator("#terms").uncheck();

    // expect -> assertion
    expect(await page.locator("#terms").isChecked()).toBeFalsy();
    await page.pause();


    //
    const documentLink = page.locator("[href*='documents-request']");
    await expect(documentLink).toHaveAttribute("class", "blinkingText");

    // 
})


test('Child Windows handling', async ({ browser }) => {

    // link opens on separate window/tab

    const context = await browser.newContext();
    // this page has scope only of the current/original page
    const page = await context.newPage();
    const userName = page.locator('#username');
    await page.pause();

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const documentLink = page.locator("[href*='documents-request']");
    await page.pause();

    //await page.pause();
    // before click, you have to tell playwright 
    // wait for an event of new page
    // therefore, switch to new page context
    // don't use await bcz we want to go both parallely

    const [newPage] = await Promise.all([
        context.waitForEvent('page'),
        documentLink.click(),
    ]);

    const text = await newPage.locator(".red").textContent();
    console.log(text);
    await page.pause();

    const arrayText = text.split("@");
    const domain = arrayText[1].split(" ")[0];
    console.log(domain);
    await page.pause();
    newPage.close();

    await userName.fill(domain);
    await page.pause();
})

//https://rahulshettyacademy.com/angularpractice