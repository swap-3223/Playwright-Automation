const {test} = require('@playwright/test')

test("handle multiple tabs",async({browser})=>{
    const context = await browser.newContext()
    const page = await context.newPage();

    await page.goto('https://freelance-learn-automation.vercel.app/login')

    const [newPage] = await Promise.all(
        [
            context.waitForEvent('page'),
            page.locator("(//a[contains(@href,'facebook')])[1]").click()
        ]
    )
    await newPage.locator("(//input[@name='email'])[2]").fill('xyz@gmail.com')
})