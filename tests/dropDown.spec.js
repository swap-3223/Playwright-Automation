const {test,expect} = require('@playwright/test')
const data = require("../testData.json")
test('Handle Dropdown', async({page})=>{
    await page.goto('https://expence-tracker-rose-nu.vercel.app/')

    await page.getByText('Login').click()

    await page.getByPlaceholder('Enter your email').fill(data.LoginData.username)

    await page.getByPlaceholder('Enter your password').fill(data.LoginData.password)

    await page.locator("button[type='submit']").click()

    const Logintoast = await page.getByRole('status')

    await expect(Logintoast).toBeVisible()

    await expect(Logintoast).toHaveText("Login Successfully")

    await expect(page).toHaveURL('https://expence-tracker-rose-nu.vercel.app/')

    await page.getByText('Dashboard').click()

    await page.getByText('+ Add Expense').click()

    await page.getByPlaceholder('e.g. Grocery shopping').fill(data.ExpenseData.title)

    await page.getByPlaceholder('e.g. 1200').fill(data.ExpenseData.price)

    await page.locator('select').selectOption({label:data.ExpenseData.type})

    await page.locator("input[type='date']").fill(data.ExpenseData.date)

    await page.getByText("Add Expense").click()

    const ExpenseAddToast = page.locator('.go3958317564')

    await expect(ExpenseAddToast).toBeVisible()

    await expect(ExpenseAddToast).toHaveText('Expense Added Successfully')
})