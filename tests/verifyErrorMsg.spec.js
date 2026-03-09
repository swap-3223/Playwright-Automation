// const {test,expect} = require('@playwright/test')

// // Change Height & widht to check responsivness
// // test.use({viewport:{width:500,height:500}})
// test("Verify Error Messages",async({page})=>{    
//     await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')

//     await page.getByPlaceholder('Username').fill("Admin")

//     await page.getByPlaceholder('Password').fill('123')

//     await page.locator("button[type='submit']").click()

//     const errorMsg = await page.locator("//p[contains(@class,'alert-content-text')]").textContent()

//     console.log("Error Message is :", errorMsg)

//     await expect(errorMsg.includes("Invalid")).toBeTruthy()

//     await expect(errorMsg === "Invalid credentials").toBeTruthy()

// })