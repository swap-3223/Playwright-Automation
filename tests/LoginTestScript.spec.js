const {test,expect} = require('@playwright/test')
const {LoginPage} = require('../pages/Login')

test('Loginpage',async({page})=>
{
    const loginPage = new LoginPage(page)
    await loginPage.LoginTest()
})