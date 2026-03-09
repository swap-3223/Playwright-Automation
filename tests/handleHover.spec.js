const {test,expect} = require('@playwright/test')

test("Handle Hover",async({page})=>{
    await page.goto('https://vinothqaacademy.com/mouse-event/')

    await page.locator('text=Self Paced Video Course').last().hover()
    await page.getByRole('link',{name:'Playwright Course Curriculum'}).click()

    await expect(page).toHaveURL('https://vinothqaacademy.com/playwright-self-paced-video-course/')
})