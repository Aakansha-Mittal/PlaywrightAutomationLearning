const {test, expect} = require('@playwright/test');

test("FirstTest", async function( {browser}) {
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://www.instagram.com/");
    console.log(await page.title());
    await expect(page).toHaveTitle("Instagram");

});

test("FirstTestAnonymousMethodBrowserFixture", async ({browser}) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/");
    console.log(await page.title());
});

test("FirstTestPageFixture", async ({page}) => {
    await page.goto("https://www.google.com/");
    console.log(await page.title());
});

test("InvalidLoginPractice", async ({page}) => {
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await page.title());
    const username = page.locator("input#username");
    const signIn = page.locator("input#signInBtn");
    const cardTitle = page.locator('.card-body a');
    await username.fill("rahulshetty");
    await page.locator("[type='password']").fill("Learning@830$3mK2");
    await signIn.click();
    console.log(await page.locator("[style*='block']").textContent());
    await expect(await page.locator("[style*='block']")).toContainText("Incorrect ");
    await username.fill("");
    await username.fill("rahulshettyacademy");
    await signIn.click();
    //console.log(await page.locator('.card-body a').first().textContent());
    //console.log(await page.locator('.card-body a').nth(2).textContent());
    console.log(await cardTitle.allTextContents());

});

test.only("UI Controls", async({page}) => {
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const username = page.locator("input#username");
    const signIn = page.locator("input#signInBtn");
    const dropdown = page.locator("select.form-control");
    const password = page.locator("[type='password']");
    const terms = page.locator("#terms");
    const docLink = page.locator("[href*='documents-request']");
    await username.fill("rahulshettyacademy");
    await password.fill("Learning@830$3mK2")
    await dropdown.selectOption("consult");
    await page.locator(".radiotextsty").nth(1).check();
    await page.locator("button#okayBtn").click();
    await expect(page.locator(".radiotextsty").nth(1)).toBeChecked();
    await terms.check();
    await expect(terms).toBeChecked();
    await terms.uncheck();
    expect(await terms.isChecked()).toBeFalsy();
    await expect(terms).not.toBeChecked();
    await expect(docLink).toHaveAttribute('class', 'blinkingText')
    

});