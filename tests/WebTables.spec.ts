

import { test, expect, Locator } from "@playwright/test"
import { retDataFromElement } from "../src/utils/genericUtils"


test("WebTable learn", async ({ page }) => {
    let userName: string = "John"
    await page.goto("https://the-internet.herokuapp.com/tables")
    let userLname: Locator = page.locator("//table[@id='table1']//td[text()='" + userName + "']")
    let frank = await retDataFromElement(userLname)
    console.log(frank)

    //franks due amount

    let name: string[] = []
    for (let i = 1; i <= 4; i++) {
        let uNameLocator: Locator = page.locator("(//table[@id='table1']//tr//td[2])[" + i + "]")
        let nme = await retDataFromElement(uNameLocator)
        name.push(nme.toString())
    }

    for (let i = 0; i <= 3; i++) {
     let userLnameDue: Locator = page.locator("//table[@id='table1']//td[text()='" + name[i] + "']/following-sibling::td[2]")
    let frankAmount = await retDataFromElement(userLnameDue)
    console.log(name[i]+" need to pay -> "+ frankAmount)
    }
}
)