// const {test, expect } = require("@playwright/test")

// test("working with load state",async({page})=>{
//     await page.goto('https://freelance-learn-automation.vercel.app/login')

//     await page.getByText('New user? Signup').click()

//     await page.waitForLoadState('networkidle')

//     const count = await page.locator('//input[@type="checkbox"]').count()

//     expect(count).toBe(5)
// })
const { test, expect } = require("@playwright/test")

test("working with load state", async ({ page }) => {

    await page.goto('https://freelance-learn-automation.vercel.app/login')

    await page.getByRole('link', { name: 'New user? Signup' }).click()

    const checkboxes = page.locator('input[type="checkbox"]')

    await expect(checkboxes).toHaveCount(5)
})
