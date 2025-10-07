import { test, expect } from "@playwright/test";
import { locatrs } from "../Pages/uk_selectors";
import dotenv from "dotenv"
dotenv.config({ path: "./data/uatkgi.env" })

test("login test", async ({ page }) => {
    await page.goto(process.env.uat_url as string);
    await page.locator(locatrs.loginfill).fill(process.env.U_username as string);
    await page.locator(locatrs.passwordfill).fill(process.env.U_password as string);
    await page.locator(locatrs.loginbtn).click();
    await page.waitForTimeout(5000)
    let F_symbol = await page.getByPlaceholder(locatrs.search)
    await F_symbol.fill("hoe");
    await page.waitForSelector(`text = "Hiap Hoe" `)
    await page.getByText("Hiap Hoe" , { exact: true }).click();



})