import {expect, Locator, Page} from "@playwright/test";

class DropDownFunctions
{
    private readonly page:Page;
    private readonly basicDropDown:Locator;
    private readonly groupDropDown:Locator;

    private readonly ddl_Environment:Locator;
    private readonly options_Environment: Locator;

    private readonly ddl_CascadeCountry: Locator;
    private readonly ddl_CascadeState: Locator;
    private readonly ddl_CascadeCity: Locator;

    constructor(page:Page) {
        this.page = page;

        //We can use page.locator to deal with CSS Selectors
        this.basicDropDown=page.locator("#native-select");
        this.groupDropDown=page.locator("#grouped-select");

        this.ddl_Environment=page.locator("#custom-dropdown-trigger");
        this.options_Environment=page.locator("//button[starts-with(@data-testid,'custom-option')]");

        this.ddl_CascadeCountry=page.getByTestId("cascade-country");
        this.ddl_CascadeState=page.getByTestId("cascade-state");
        this.ddl_CascadeCity=page.getByTestId("cascade-city");

    }

    /***************************************************************/

    async selectOptionFromDropDown(option:string):Promise<void>
    {
        if(option.length==0 || option == 'null')
            throw new Error("Please pass a valid option");

        //WE are checking whether the dropdown is having a select HTML Tag or not
        if(await this.basicDropDown.evaluate(el => el.tagName.toLowerCase()) == 'select') {

            let listOfOptions:Locator=this.basicDropDown.locator(" option");
            const values:string[] = await listOfOptions.evaluateAll((elements: HTMLOptionElement[])=> elements.map(el=> el.value));

            if(values.includes(option)) {
                //Selecting an option based on the value attribute
                this.basicDropDown.selectOption(option);
            }
        }
    }

    async selectOptionFromGroupDropDown(option:string):Promise<void>
    {
        if(option.length==0 || option == 'null')
            throw new Error("Please pass a valid option");

        //WE are checking whether the dropdown is having a select HTML Tag or not
        if(await this.groupDropDown.evaluate(el => el.tagName.toLowerCase()) == 'select') {

            //Whatever value you are trying to select is present in the dropdown or not
            //When we are selecting on the basis of visible text
            if((await this.groupDropDown.locator(" option").allInnerTexts()).includes(option)) {
                //Selecting an option based on the Visible Text
                this.groupDropDown.selectOption({label: option});
            }
        }
    }

    async checkSelectedValueFromDropdown(option:string):Promise<void>
    {
        await expect(this.basicDropDown).toHaveValue(option);
    }

    async selectEnvironment(option:string):Promise<void>
    {
        await this.ddl_Environment.click();

        let count=await this.options_Environment.count();

        if(count>0)
        {
            for(let i=0;i<count;i++)
            {
                if(await this.options_Environment.nth(i).innerText() == option)
                {
                    await this.options_Environment.nth(i).click();
                    break;
                }
            }
        }
    }

    async performCascadeDropDownSelections(...option:string[])
    {
        const countries:string[] = await this.ddl_CascadeCountry.evaluateAll((elements: HTMLOptionElement[])=> elements.map(el=> el.value));
        const states:string[] = await this.ddl_CascadeState.evaluateAll((elements: HTMLOptionElement[])=> elements.map(el=> el.value));
        const city:string[] = await this.ddl_CascadeCity.evaluateAll((elements: HTMLOptionElement[])=> elements.map(el=> el.value));

        if((await this.ddl_CascadeCountry.locator(" option").allInnerTexts()).includes(option[0])) {
            await this.ddl_CascadeCountry.selectOption({label: option[0]});
        }

        else if(countries.includes(option[0])) {
            //Selecting an option based on the value attribute
            this.ddl_CascadeCountry.selectOption(option[0]);
        }

        /*********************************************************/

        if((await (await this.ddl_CascadeState).locator(" option").allInnerTexts()).includes(option[1])) {
            await this.ddl_CascadeState.selectOption({label: option[1]});
        }

        else if(states.includes(option[1])) {
            this.ddl_CascadeState.selectOption(option[1]);
        }
    }

}

export {DropDownFunctions}