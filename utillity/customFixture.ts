

import { test as baseTest} from "@playwright/test";
import { LoginPage } from "../pages/01-login";

//test is having an alias name called as baseTest

// test(`Custom Fixture`,async ({page}) => {
    
// })


type myFixture = { // type aias used to define the type of the ficture that we are trying to create
    loginfix : LoginPage
}

export const test1 = baseTest.extend<myFixture>({
   
   //key : value
    loginfix : async({page},use)=>{
        const login = new LoginPage(page) // constructor // p2352434343
        await use(login)
    }    

})

