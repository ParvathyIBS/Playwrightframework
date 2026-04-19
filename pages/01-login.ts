/* Actions performed for a login page
1, Launch Browser
2. Loading url
3. Click Login Button */

import { Page } from "@playwright/test"
import { PWWrapper } from "../utillity/playwrightWrapper"
import { locators } from "../utillity/locators"

export class LoginPage extends PWWrapper {

//    page:Page // globale varibae // property


//        constructor(Localpage:Page){ //here Lpage will capture/hold the value of page fixture

//         //Page os the type of page fixture
//         this.page=Localpage
//     }


    async loadUrl(url: string) { // actionables
        await this.page.goto(url)


    }


    async enterCredentials(username : string, password:string) {
        // await this.page.locator("#username").fill(username)
        // await this.page.locator("#password").fill(password)

        await this.clearAndFill(locators.usernameField,username)
        await this.clearAndFill(locators.pwdField,password)
      
    }

    async clickLogin() {

        await this.page.locator(".decorativeSubmit").click()
    }


    // selectors ={
    //     "usernameField":"#username",
    //     "pwdField":"#password"

    // }

}



