
//import { test } from "@playwright/test";

import {test1} from "../utillity/customFixture"
import { LoginPage  } from "../pages/01-login";
import { WelcomePage } from "../pages/02-welcomePage";
import { HomePage } from "../pages/03-homePage";
import { LeadPage } from "../pages/04-leadPage";
import { CreateLeadPage } from "../pages/05-createLeadPage";
import { ViewLeadPage } from "../pages/06-viewLeadPage";

import dotenv from "dotenv"
import data from "../Data/login.json"

dotenv.config({path:"Data/prod.env"})

test1(`Login Page using POM`,async ({loginfix,page}) => {
    
//const login = new LoginPage(page) // constructor // p2352434343
await loginfix.loadUrl(process.env.BaseUrl as string) 
await loginfix.enterCredentials(data[0].Username,data[0].Password)
await loginfix.clickLogin()

const wp = new WelcomePage(page)
await wp.clickCRM()

const hp = new HomePage(page)
await hp.clickLead()

const lp = new LeadPage(page)
await lp.clickCreateLead()

const clp = new CreateLeadPage(page)
await clp.enterMandatoryFields()
await clp.clickSubmit()

const vp = new ViewLeadPage(page)
await vp.getFirstName()


await page.waitForTimeout(3000)


})


/* Custom Fixture :
default fixture is page fixture
custom fixture is an enhanced version of page fixture

-> page fixture features + object creation */