import {expect, Locator, Page} from "@playwright/test";

class DropDownFunctions
{
    private readonly page:Page;
    private readonly basicDropDown:Locator;
    private readonly groupDropDown:Locator;

    constructor(page:Page) {
        this.page = page;

        //We can use page.locator to deal with CSS Selectors
        this.basicDropDown=page.locator("#native-select");
        this.groupDropDown=page.locator("#grouped-select");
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


}

export {DropDownFunctions}