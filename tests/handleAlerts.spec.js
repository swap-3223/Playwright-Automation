const {test,expect} = require('@playwright/test')

test.skip("Handle alert",async({page})=>{
    await page.goto('https://the-internet.herokuapp.com/javascript_alerts')

    await page.on('dialog',async(dialog)=>{
        expect(dialog.message()).toContain("Click for JS Alert")
        await dialog.accept()
    })
    await page.locator("//button[text()='Click for JS Alert']").click()
})

test.skip('handle confirm box',async({page})=>{
    await page.goto('https://the-internet.herokuapp.com/javascript_alerts')

    page.on("dialog",async(d)=>{
        let msg= await d.message()

        if(msg === "I am a JS Confirm"){
            await d.accept()
            console.log("Accepted")
        }else{
            await d.dismiss()
            console.log("Dismissed")
        }

    })
    await page.locator("//button[text()='Click for JS Confirm']").click()

})

test('handle prompt box',async({page})=>{
    await page.goto('https://the-internet.herokuapp.com/javascript_alerts')

    page.on("dialog",async(d)=>{
        await d.accept('play')
    })
    await page.locator("//button[text()='Click for JS Prompt']").click()

})

