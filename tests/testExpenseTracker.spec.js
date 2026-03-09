const {test,expect} = require('@playwright/test')

test("Verify Login",async({page})=>{
    
    await page.goto('https://expence-tracker-rose-nu.vercel.app')

    await page.getByRole('link', { name: 'Login' }).click()

    await page.getByPlaceholder('Enter your email').fill('atest@gmail.com')

    await page.getByPlaceholder('Enter your password').fill('atest')

    await page.locator("button[type='submit']").click()

    const Logintoast = page.getByRole('status');

    await expect(Logintoast).toBeVisible();
    
    await expect(Logintoast).toHaveText('Login Successfully');

    await expect(page).toHaveURL('https://expence-tracker-rose-nu.vercel.app/')

    await page.getByText("Logout").click()

    const LogoutToast = await page.locator("//div[@role='status' and  contains(text(), '👋 Logged out successfully')]")

    await expect(LogoutToast).toBeVisible()

    await expect(LogoutToast).toHaveText('👋 Logged out successfully')

    await expect(page).toHaveURL('https://expence-tracker-rose-nu.vercel.app/')

})
