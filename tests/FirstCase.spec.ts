import {Browser, BrowserContext, Page, test} from "@playwright/test"; //We are importing the test library/package from the Playwright

//test --> Represents the test case
//test accepts two arguments --> Test Case Description and the callback function

//For Every Test case, playwright will maintain the default browser and the browsercontext
test("My First Test Case", async({page}) => {

    //it launches the application in the browser
    //If we pass it as blank, then it will pick the baseURL from playwright.config.ts
    await page.goto("");

})

test("Opening multiple applications in multiple tabs",async({browser}) => {

    //Browser is the one that we use day in and day out
    //BrowserContext is similar to the Browser Profile that we use (Chrome Profile)
    //Page is similar to a tab

    //Inside one browser we can have multiple Browser Contexts
    //Inside every Browser Context we can have multiple tabs

    let context1:BrowserContext=await browser.newContext();
    let context2:BrowserContext=await browser.newContext();

    let page:Page=await context1.newPage();
    await page.goto("https://www.google.com");

    let page1:Page=await context1.newPage();
    await page1.goto("https://www.youtube.com");

    let page2:Page=await context2.newPage();
    await page2.goto("https://www.cricbuzz.com");

    let page3:Page=await context2.newPage();
    await page3.goto("https://www.instagram.com");

    //Applying a sleep of 3 secs
    await new Promise(resolve => setTimeout(resolve, 3000));

    //Switch to this particular tab (Switch to youtube tab)
    await page1.bringToFront();

    await new Promise(resolve => setTimeout(resolve, 1000));

    //Switch to this particular tab (Switch to Cricbuzz tab)
    await page2.bringToFront();

    //Switch across all the tabs launched

    await new Promise(resolve => setTimeout(resolve, 1000));

    //We are fetching the complete list of pages/tabs launched under that browser context
    let tabsList:Page[]=await context1.pages().concat(await context2.pages());

    for(let tab of tabsList){
        await new Promise(resolve => setTimeout(resolve, 1000));
        await tab.bringToFront();

        //Prints the title of the page launched
        console.log(await tab.title());

        //Prints the URL of the application launched
        console.log(tab.url());
    }
});

//Automatically closes the browser once the execution is completed