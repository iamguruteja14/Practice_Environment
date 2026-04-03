import {test,expect} from '@playwright/test'


test('verify the enviroment traversing ',async({page})=>{
    await page.goto(process.env.Base_Url)
    await page.locator('#user-name').fill(process.env.QA_Username)
    //await page.waitForTimeout(15000)
    await page.locator('#password').pressSequentially(process.env.QA_Password)
    await page.locator('#login-button').click()
    await expect(page.locator('//span[text()="Products"]')).toBeVisible()
})