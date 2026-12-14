import { test, expect,Locator } from '@playwright/test'
import {retDataFromElement} from '../src/utils/genericUtils' 


test("Click on the link",async ({page})=>{

    await page.goto("https://the-internet.herokuapp.com/")
    let abLink=page.locator("//a[@href='/abtest']")
    await abLink.click()

    await page.pause()
})