const {test,expect} = require('@playwright/test')
const testData = require('../testDataDriven.json')

test.describe("Data Driven Login Test",()=>{
    for(const data of testData){
            test(`Login To application ${data.id}`,async({page})=>{
                await page.goto("https://expence-tracker-rose-nu.vercel.app/")

                await page.getByText('Login').click()

                await page.getByPlaceholder('Enter your email').fill(data.username)
            
                await page.getByPlaceholder('Enter your password').fill(data.password)
                                
                await page.locator("button[type='submit']").click()
                
                const Logintoast = await page.getByRole('status')

                await expect(Logintoast).toBeVisible()

                await expect(Logintoast).toHaveText("Login Successfully")
            })
    }
})