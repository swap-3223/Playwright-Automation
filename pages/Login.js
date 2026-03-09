class LoginPage{
    constructor(page){
        this.page = page
        this.url = 'https://freelance-learn-automation.vercel.app/'
        this.menu = "//img[@alt='menu']"
        this.loginButton = "//button[.='Log in']"
        this.username="#email1"
        this.password="#password1"
        this.signinBtn = "//button[@type='submit']"
    }

    async LoginTest(){
       await this.page.goto(this.url)
       await this.page.click(this.menu)
       await this.page.click(this.loginButton)
       await this.page.fill(this.username,'admin@email.com')
       await this.page.fill(this.password,'admin@123')
       await this.page.click(this.signinBtn)

    }
}

module.exports = {LoginPage}