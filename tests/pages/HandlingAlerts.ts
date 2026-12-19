import {Locator, Page} from "@playwright/test";

class HandlingAlerts
{
    private readonly page:Page;
    private readonly btn_ShowAlert:Locator;
    private readonly btn_ShowConfirm:Locator;
    private readonly btn_ShowPrompt:Locator;
    private readonly btn_ShowAlertSequence:Locator;

    constructor(page:Page) {
        this.page=page;
        this.btn_ShowAlert=page.getByText("Show Alert",{exact:true});
        this.btn_ShowConfirm=page.getByText("Show Confirm");
        this.btn_ShowPrompt=page.getByText("Show Prompt",{exact:true});
        this.btn_ShowAlertSequence=page.getByText("Show Alert Sequence");
    }


    /**********************************************************************************/

    async clickOnShowAlert():Promise<void>
    {
        await this.btn_ShowAlert.click();
    }

    async clickOnShowConfirm():Promise<void>
    {
        await this.btn_ShowConfirm.click();
    }

    async clickOnShowPrompt():Promise<void>
    {
        await this.btn_ShowPrompt.click();
    }

    async clickOnShowAlertSequence(): Promise<void>
    {
        await this.btn_ShowAlertSequence.click();
    }

}

export {HandlingAlerts};