import {Dialog, test} from "@playwright/test";
import {HomeScreenLocators} from "./pages/HomeScreenPageObjects.ts";
import {DropDownFunctions} from "./pages/DropDownLocators.ts";
import {HandlingAlerts} from "./pages/HandlingAlerts.ts";

test.describe("Handling Different Kinds Of Alerts", ()=> {

    //Increasing the execution time of the test case from 30 secs to 90 secs
    //test.setTimeout(90000);
    test.use({viewport: {width: 1900, height: 1080}});

    let homePage: HomeScreenLocators;
    let handlingAlerts: HandlingAlerts;

    //Runs before each and every test case
    test.beforeEach(async ({page}) => {
        homePage = new HomeScreenLocators(page);
        handlingAlerts = new HandlingAlerts(page);

        await page.goto("");

        await new Promise(resolve => setTimeout(resolve, 2000));

        await homePage.clickOnNext()
        await homePage.clickOnSearch();
        await homePage.enterDataInTheSearchBox("JS Alerts")

        await new Promise(resolve => setTimeout(resolve, 2000));
    })

    test("Accepting an Alert", async ({page},testInfo)=> {

        //Registering the event at the playwright level and letting it know that it needs to accept an alert if it occurs.
        //This activity is done only once
        page.once('dialog', async (dialog)=> {
            //console.log(dialog.message());
            testInfo.attach("Alert message generated is: "+dialog.message())
            await dialog.accept();
        })

        handlingAlerts.clickOnShowAlert();

        await new Promise(resolve => setTimeout(resolve, 2000));

    });

    test("Dismissing an alert",async ({page},testInfo) => {

        page.once('dialog', async (dialog)=> {
            testInfo.attach("Alert message generated is: "+dialog.message())

            await dialog.dismiss();
        });

        handlingAlerts.clickOnShowConfirm();
        await new Promise(resolve => setTimeout(resolve, 2000));
    })

    test("Entering the data inside the alert box",async ({page},testInfo)=> {

        page.once('dialog', async (dialog)=> {

            await new Promise(resolve => setTimeout(resolve, 2000));
            testInfo.attach("Alert message generated is: "+dialog.message())
            await dialog.accept("Entering The First Set of Data");
        })


        await handlingAlerts.clickOnShowPrompt();
        await new Promise(resolve => setTimeout(resolve, 2000));
    })

    test("Handling Multiple Alerts At a Time",async ({page},testInfo)=> {

        const messages:string[]=[]; //Capture the text present in the Alert Messages
        const handleMultipleAlerts= async (dialog:Dialog)=> {
            messages.push(dialog.message());
            await new Promise(resolve => setTimeout(resolve, 2000));
            await dialog.accept();
        }

        //page.on will handle all the alerts that is being encountered
        page.on('dialog',handleMultipleAlerts);
        handlingAlerts.clickOnShowAlertSequence();

        //page.off will disable the action going forward
        page.off('dialog',handleMultipleAlerts);

        testInfo.attach("List of messages are: "+messages);
    })
    //Runs after each and every test case
    test.afterEach(async({page},testInfo) => {
        await page.screenshot({path: 'Screenshots/SampleScreenshot.png'});

        //Attaching the screenshot to the Playwright Report
        testInfo.attach("Drop Down Selection",{contentType:"image/png",path:"Screenshots/SampleScreenshot.png"});
    })
});