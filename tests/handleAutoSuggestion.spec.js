// const {test,expect} = require('@playwright/test')

// test("Handle Autosuggestion",async({page})=>{
//     await page.goto('https://www.google.com/')

//     await page.getByText('Not Interested').click()

//     await page.locator("textarea[name='q']").type("playwright")
    
//     await page.waitForSelector("//li[role='presentation']")

//     const rslt = await page.$$("//li[role='presentation']")

//     for(let i=0;i<rslt.length;i++){
//         const text = await rslt[i].textContent()

//         if(text.includes('playwrifht automation')){
//             await rslt[i].click()
//             break
//         }
//     }
// })

const { test, expect } = require('@playwright/test');

test("Handle Autosuggestion", async ({ page }) => {
  await page.goto('https://www.google.com/');

  await page.getByText('Not Interested').click()

  const searchBox = page.getByRole('combobox', { name: 'Search' });
  await searchBox.fill('playwright');

  const suggestion = page.getByRole('option', { 
    name: 'playwright automation' ,    
    exact: true
});

  await expect(suggestion).toBeVisible();  // auto-wait
  await suggestion.click();

  await expect(searchBox).toHaveValue('playwright automation');
});
