import { test , expect  } from '@playwright/test'

test('verify the navigation to Buzz',async({page})=>{
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/buzz/viewBuzz')
    await page.locator(`"textarea[placeholder="What's on your mind?"]"`).fill('Hi Good morning')
    await page.locator('button[type="submit"]').click()

})