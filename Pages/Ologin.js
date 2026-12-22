const { BasePage }=require('./Base/BasePage');
class Ologin extends BasePage{
    constructor(page){
        super(page);
    this.usernameInput =page.getByPlaceholder('Username');
    this.passwordInput =page.getByPlaceholder('Password');
    this.loginButton = page.getByRole('button', { name: 'Login' });
    }
    async login(username, password) {
    await this.fill(this.usernameInput, username);
    await this.fill(this.passwordInput, password);
    await this.click(this.loginButton);
  }
}
module.exports = { Ologin };      