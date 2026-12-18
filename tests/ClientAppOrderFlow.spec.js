const {test, expect} = require('@playwright/test');

test.only("LogIn", async({page}) => {
    const username = page.locator("#userEmail");
    const password = page.locator("#userPassword");
    const login = page.locator("#login");
    const cardTitle = page.locator(".card-body b");
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await expect(page).toHaveTitle("Let's Shop");
    await expect(page.locator("h1.login-title")).toContainText("Log in");
    await username.fill("testing_user@google.com");
    await password.fill("Testing_User123");
    await login.click();
    console.log(await cardTitle.allTextContents());
    expect(await cardTitle.first().textContent()).toEqual("ADIDAS ORIGINAL");
    console.log(await cardTitle.allTextContents());
    const products = page.locator(".card-body");
    const productName = "ZARA COAT 3";
    await products.first().textContent();
    const items = await products.count();
    for(let i=0 ; i<items ; i++){
        if (await products.nth(i).locator("b").textContent() === productName) {
            await products.nth(i).locator("text= Add To Cart").click();
            break;
        }
    }
    await page.locator("[routerlink*='cart']").click();
    //This locator locates multiple items so throw error
    //await page.locator("div ul li").waitFor();
    await page.locator("div ul li").first().waitFor();
    //isVisible method don't have auto waits so we had to put the above line for wait.
    const itemCheck = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
    expect(itemCheck).toBeTruthy();
    await page.locator("text=Checkout").click();
    //await page.locator(".icon-credit-card").waitFor()
    await expect(page.locator(".form__cc")).toBeVisible();
    await expect(page.locator("div.item__title")).toHaveText(" ZARA COAT 3 ");
    await expect(page.locator("div.item__quantity")).toHaveText(" Quantity: 1 ");
    //await page.locator("div.title input.txt").fill("")
    const inputs = await page.locator("input.input");
    await inputs.nth(1).fill('333');
    await inputs.nth(2).fill("Aakansha Mittal");
    await inputs.nth(3).fill("rahulshettyacademy");
    await page.locator("button.btn-primary").click();
    await expect(page.locator("p.ng-star-inserted")).toBeVisible();
    await expect(page.locator("p.ng-star-inserted")).toHaveText("* Coupon Applied");
    await expect(page.locator("div label")).toHaveText("testing_user@google.com");
    
    await page.locator("[placeholder*='Country']").pressSequentially("Ind", {delay : 150});
    const dropdown = page.locator("section.ta-results");
    await expect(dropdown).toBeVisible();

    const options = dropdown.locator("button");
    const optionsCount = await options.count();
    console.log(optionsCount);
    for(let i=0 ; i<optionsCount ; i++){
        const text = await options.nth(i).textContent();
        console.log(text);
        if (text === " India"){
            await options.nth(i).click();
            console.log("Clicked on India");
            break;
        }
    }

    await page.locator(".action__submit").click();
    await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
    const orderId = await page.locator("label.ng-star-inserted").textContent();
    console.log(orderId);
    
    await page.locator("label[routerlink*=myorders]").click();

    await page.locator("h1:has-text('Your Orders')").waitFor();
    await expect( page.locator(".table-responsive")).toBeVisible;
    const rows = page.locator("tr th[scope='row']");
    const orderIdCount = await rows.count();
    let actualOrderId;
    for(let i=0 ; i<orderIdCount ; i++){
        actualOrderId = await rows.nth(i).textContent();
        console.log(actualOrderId);
        if(orderId.includes(actualOrderId)) {
            await page.locator("//button[text()='View']").nth(i).click();
            break;
        }
    }

    await expect(page.locator("div.email-title")).toHaveText(" order summary ");

    /*const dropdown = page.locator(".ta-results");
    await dropdown.waitFor();
    const optionsCount = await dropdown.locator("button").count();
    console.log(optionsCount);
    for (let i = 0; i < optionsCount; ++i) {
      const text = await dropdown.locator("button").nth(i).textContent();
      console.log(text);
      if (text === " India") {
         await dropdown.locator("button").nth(i).click();
         break;
      }
    }*/
 

    /*
    await page.locator("[placeholder*='Country']").pressSequentially("Ind", {delay : 250});
    const dropdown = page.locator("section.ta-results");
    await expect(dropdown).toBeVisible();
    const options = dropdown.locator("button");
    const optionsCount = options.count();
    console.log(optionsCount);
    for(let i=0 ; i<optionsCount ; i++){
        const text = options.nth(i).textContent();
        console.log(text);
        if (text === " India"){
            options.nth(i).click();
            console.log("Clicked on India");
            break;
        }
    }*/


});

test ("AddToCart", async() => {
    const products = page.locator(".card-body");
    const productName = "ZARA COAT 3";
    await products.first().textContent();
    const items = await products.count();
    for(let i=0 ; i<items ; i++){
        if (await products.nth(i).locator("b").textContent() === productName) {
            await products.nth(i).locator("text= Add To Cart").click();
            break;
        }
    }


});