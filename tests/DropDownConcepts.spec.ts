import {test,expect} from "@playwright/test";
import {HomeScreenLocators} from "./pages/HomeScreenPageObjects.ts";
import {DropDownFunctions} from "./pages/DropDownLocators.ts";


//describe is a feature that is built on MOCHA JS and React Framework
//where we group the elements or data at one place

//test.describe will help us group all the similar set of test cases into one entity
test.describe("Performing Dropdown Operations", ()=> {

    //Increasing the execution time of the test case from 30 secs to 90 secs
    //test.setTimeout(90000);
    test.use({viewport: {width:1900,height:1080}});

    let homePage:HomeScreenLocators;
    let dropdownActions:DropDownFunctions;

    //Runs before each and every test case
    test.beforeEach(async({page}) => {
        homePage=new HomeScreenLocators(page);
        dropdownActions=new DropDownFunctions(page);

        await page.goto("");

        await new Promise(resolve => setTimeout(resolve, 2000));

        await homePage.clickOnNext()
        await homePage.clickOnSearch();
        await homePage.enterDataInTheSearchBox("Dropdowns")

        await new Promise(resolve => setTimeout(resolve, 2000));
    })

    test("Performing DropDown Operations",async ({})=>{
        await new Promise(resolve => setTimeout(resolve, 2000));
        await dropdownActions.selectOptionFromDropDown("honeydew");

        await new Promise(resolve => setTimeout(resolve, 2000));
        await dropdownActions.selectOptionFromDropDown("mango");

        await dropdownActions.checkSelectedValueFromDropdown("mango");

        await new Promise(resolve => setTimeout(resolve, 2000));
        await dropdownActions.selectOptionFromGroupDropDown("Apple");
    })

    test("Handling Dropdowns without a <select> tag",async ({page})=> {
        await new Promise(resolve => setTimeout(resolve, 2000));

        await page.evaluate(() => window.scrollBy(0,1200));
        await dropdownActions.selectEnvironment("Staging");
    })

    test("Handling Dependant DropDowns", async ({page})=> {

        await new Promise(resolve => setTimeout(resolve, 2000));

        //Scroll to the top
        await page.evaluate(() => window.scrollBy(0,-document.body.scrollHeight));

        await dropdownActions.performCascadeDropDownSelections("UK","England");
    })

    //Runs after each and every test case
    test.afterEach(async({page},testInfo) => {
        await page.screenshot({path: 'Screenshots/SampleScreenshot.png'});

        //Attaching the screenshot to the Playwright Report
        testInfo.attach("Drop Down Selection",{contentType:"image/png",path:"Screenshots/SampleScreenshot.png"});
    })
})