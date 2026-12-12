import {Browser, BrowserContext, chromium, Page, test} from "@playwright/test";

//In this case we will try not to take any default playwright browser/context
test("Understanding the concepts of Locators",async () => {

    //channel means we run the code in the actual Chrome Browser
    const browser:Browser = await chromium.launch({headless:false,channel:"chrome",args:['--start-maximized']});

    //viewport:null tells Playwright not to force a fixed window size, so --start-maximized can take effect
    //deviceScaleFactor must be cleared too, since the project config (devices['Desktop Chrome']) auto-merges one in, and it's incompatible with viewport:null
    const browserContext:BrowserContext=await browser.newContext({viewport:null,deviceScaleFactor:undefined});

    const page:Page = await browserContext.newPage();

    await page.goto("https://seleniumsessions.testingprofessor.net");

    await new Promise(resolve => setTimeout(resolve, 2000));

    //For identifying the element based on data-testid attribute:
    //page.getByTestId(value)

    //.click() is the function used to perform the click operation
    //await page.getByTestId("practice-form-btn").click();
    //Since in the Playwright.config.ts --> We have set the testIdAttribute as id
    //So it will find the elements based on the id attribute
    await page.getByTestId("practice-form-btn").click();

    //From now on when we use getByTestId() --> It will try to find the element based on the "id" Attribute, instead of data-testid
    //test.use({testIdAttribute:"id"}); //This will be used only when we are using test.describe()

    //.fill() is used to enter the data into the form
    await page.getByTestId("firstName").fill("Jackson");
})