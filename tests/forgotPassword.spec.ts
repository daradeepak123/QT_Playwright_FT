import { test, expect, Locator } from '@playwright/test'
import { retDataFromElement } from '../src/utils/genericUtils'


test("textbox, text button and validation", async ({ page }) => {


    await page.goto("https://the-internet.herokuapp.com/forgot_password")

    let forgotPWDHeading: Locator = page.getByRole('heading', { name: 'Forgot Password' })
    let flag = await forgotPWDHeading.isVisible()
    flag &&= await forgotPWDHeading.isEnabled()
    if (flag) {
        let data = await forgotPWDHeading.innerText()
        console.log(data)
    }
    let emailLabel: Locator = page.locator("//label[@for='email']")
    retDataFromElement(emailLabel)

    let tb: Locator = page.locator("//input")
    await tb.fill("abc@abc.com")
    let btn: Locator = page.locator("//button")
    await btn.click()

    let emaSent: Locator = page.locator("//div[@id='content']")
    let data = emaSent.innerText()
    await expect(await emaSent.innerText()).toEqual("Your e-mail's been sent!")
})