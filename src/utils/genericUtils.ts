import { Locator } from "@playwright/test";


export async function sendDataTB(ele: Locator, data: string) {
    let flag = await ele.isVisible()
    flag &&= await ele.isEnabled()
    if (flag) {
        ele.fill(data)
    }
    else{
        console.log("element you are trying is not viible or enabled")
    }
}


export async function retDataFromElement(ele: Locator):Promise<string> {
    let flag = await ele.isVisible()
    flag &&= await ele.isEnabled()
    let data=""
    if (flag) {
        data = await ele.innerText()
        console.log(data)
    }
    return data

}



