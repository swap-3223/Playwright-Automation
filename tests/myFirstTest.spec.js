const {test,expect} = require('@playwright/test')

test('test1',async function({page})
{
    expect(10).toBe(10)
})

test.skip("test2",async function({page})
{
    expect(100).toBe(10)
})

test("test3",async function({page})
{
    expect(100).toBe(10)
})

// test.only("test4",async function({page})
// {
//     expect("100 10").toContain("10")
// })
// test("test5",async function({page})
// {
//     expect("Hello Tester".includes("Tester")).toBeFalsy()
// })

// test("test6",async function({page})
// {
//     expect("Hello Tester".includes("Tester")).toBeTruthy()
// })

// test("verify application title",async ({page})=>{
//     await page.goto('https://google.com')
//     const url = await page.url();
//     console.log("Url is:" ,url)

//     const title = await page.title()
//     console.log("title is:", title)

//     await expect(page).toHaveTitle("Google")

// })