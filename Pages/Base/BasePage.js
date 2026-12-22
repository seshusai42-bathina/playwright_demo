class BasePage{
    constructor(page){
        this.page = page;
    }
    async navigate(path){
        await this.page.goto(path,{waitUntil:'domcontentload'});
    }
    async click(locator){
        await locator.click();
    }
    async fill(locator, value){
        await locator.fill(value);
    }
    async getText(locator){
        await locator.waitFor({state:'visible'});
        return(await locator.innerText()).trim();
    }  



    fyfugiuhug
}
module.exports = { BasePage };