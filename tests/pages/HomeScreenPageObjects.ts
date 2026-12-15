import {test, expect, Page, Locator} from "@playwright/test";

class HomeScreenLocators {

    private readonly page: Page;
    private readonly btn_Next: Locator;
    private readonly btn_GotIt: Locator;
    private readonly btn_Search: Locator;
    private readonly txt_SearchBox: Locator;

    private fld_MenuSelection(menuName: string): Locator {
        //Finding an element on the basis of text
        //exact:true --> Want to find the exact match of the element
        return this.page.getByText(menuName, {exact: true});
    }

    constructor(page:Page) {
        this.page=page;
        this.btn_Next=page.getByText("Next ",{exact:true});
        this.btn_GotIt=page.getByText("Got it",{exact:true});

        this.btn_Search=page.getByTestId("search-trigger-button");

        //.getByPlaceHolder --> Used to find the element based on the placeholder attribute
        this.txt_SearchBox=page.getByPlaceholder("Search sections…");
    }

    async clickOnNext():Promise<void>
    {
        //This will help me know how many number of locators are present
        let count:number=await this.btn_Next.count();

        while(count!=0)
        {
            //If the element is not found or not able to perform the click operation in 5 secs then fail the test case
            await this.btn_Next.click();
            count=await this.btn_Next.count();
        }

        await this.btn_GotIt.click();
    }

    async clickOnSearch():Promise<void>
    {
        await this.btn_Search.click();
    }

    async enterDataInTheSearchBox(menuName:string):Promise<void>
    {
        await this.txt_SearchBox.fill(menuName);

        //.first() --> Refers to the first occurence of the element

        //Refers to the last occurence of the element
        await new Promise(resolve => setTimeout(resolve, 1000));

        await this.fld_MenuSelection(menuName).last().click();
    }



}

export {HomeScreenLocators};