const {expect,test} = require('@playwright/test')

test("File Upload", async({page})=>{
    await page.goto('https://the-internet.herokuapp.com/upload')

    await page.locator('#file-upload').setInputFiles('./tests/upload/Manual Testing interview questions.pdf')

    await page.locator('#file-submit').click()

    await expect(page.locator('h3')).toHaveText('File Uploaded!')
})