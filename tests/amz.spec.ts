import {test} from '@playwright/test'

test ("amazon login", async({page})=>{
    await page.goto("https://www.amazon.in/")
    let mobile = await page.getByPlaceholder("Search Amazon.in")
    await mobile.waitFor()
    await mobile.fill("iphone")
    await mobile.press("Enter")
    await page.waitForTimeout(5000)
    try{
    const rupe1 = await page.locator(`//span[starts-with(text(),"₹2")]`).click()
    }catch(e){
    const rupe2 = await page.locator(`//span[starts-with(text(),"₹40")]`).click()
    }

    //await page.getByText(`₹40,000 - ₹62,000`).click()

    
    
})