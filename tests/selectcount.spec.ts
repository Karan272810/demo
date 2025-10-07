import { test , expect} from "@playwright/test";

test("validate selected country", async ({ page }) => {
  await page.goto("https://practice.expandtesting.com/autocomplete");

  await page.locator("#country").fill('ind');
  await page.locator("#country").type("ind", { delay: 200 });
  await page.locator("text=India").click();
  await page.getByText("Submit",{exact:true}).click();
  const text = await page.locator("#result").innerText();
  console.log(text);
  //await expect(page.locator("#result")).toHaveText("You selected: India");
  await expect(text).toBe("You selected: India");
  
})

//dropdown
//add even prime
