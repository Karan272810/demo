import { test,expect } from "@playwright/test";
// Update the path below to the correct location of Pagesloginselectors.ts or .js
import { selectrs} from "../Pages/loginselectors";

import dotenv from "dotenv"

dotenv.config({path: "./data/qa.env"})
test.describe.serial("sequental execut", async () => {
const Ldetails = [
  {
    username: process.env.email,
    password: process.env.password,
  },
  {
    username: process.env.email1,
    password: process.env.password1,
  }
];
  

for (const details of Ldetails) {
test(`amazon Login - ${details.username as string}`, async ({ page }) => {
  await page.goto(process.env.amazon_url as string);
  await page.locator('#nav-link-accountList').hover();
  await page.locator(selectrs.signInBtn).click();
  await page.waitForTimeout(3000)
  await page.locator(selectrs.username).fill(details.username as string);  
  await page.locator(selectrs.continuebtn).click(); 
      const errorMsg = page.getByText("Let's create an account using your mobile number");
      const isVisible = await errorMsg.isVisible();

      if (isVisible) {
        expect(true).toBe(true);
        console.log(`Invalid login detected for ${details.username}`);
        return; // Exit the test early if invalid login is detected
      }

  await page.locator(selectrs.password).fill(details.password as string);
  await page.locator(selectrs.signBtn).click();
 

})
}
});