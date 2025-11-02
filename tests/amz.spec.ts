import {test} from '@playwright/test'

test ("amazon login", async({page})=>{
    await page.goto("https://www.amazon.in/")
    let mobile = await page.getByPlaceholder("Search Amazon.in")
    await mobile.waitFor()
    await mobile.fill("iphone")
    await mobile.press("Enter")
    await page.waitForTimeout(5000);

    const rupe1 = await page.locator(`//span[starts-with(text(),"₹27")]`)
    const rupe2 = await page.locator(`//span[starts-with(text(),"₹40")]`)
    await page.click(`//span[starts-with(text(),"₹27")]`);
    

    //await page.getByText(`₹40,000 - ₹62,000`).click()

    
    
})