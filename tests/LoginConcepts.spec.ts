import {test,expect} from "@playwright/test";
import {SampleLocators} from "./pages/SamplePageObjectModel.ts";

//Maximum time for any test case is 30 secs --> This is not coming from Playwright
//This is a testing framework based on MOCHA JS
test("Performing Login actions", async ({page}) => {

    let loginPages=new SampleLocators(page);

    page.setViewportSize({height:1920,width:1080});

    await page.goto("https://seleniumsessions.testingprofessor.net");

    await new Promise(resolve => setTimeout(resolve, 2000));

    await loginPages.clickOnNext();

    await loginPages.clickOnSearch()

    await loginPages.enterDataInTheSearchBox("Login Testing");

    await new Promise(resolve => setTimeout(resolve, 2000));

    await loginPages.enterUserName("admin");
    await loginPages.enterPassword("Admin@123");

    //Scroll Down the page:

    //Scrolling down the page by 500 pixels
    await page.evaluate(() => window.scrollBy(0,500));
    await new Promise(resolve => setTimeout(resolve, 2000));

    await loginPages.clickOnLogin();

})