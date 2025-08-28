require('cypress-xpath');
import PageBase from './pageBase/base';

export default class LoginPage extends PageBase {

    elements = {
        campoEmail:() => cy.xpath('//input[@id="email"]'),
        password:() => cy.xpath('//input[@id="password"]'),
        submit: () => cy.xpath('//button[@id="submitLoginBtn"]'),
        errorMessage:()=> cy.xpath('//div[@id="message"]')
    }

    preencherEmail (valorEmail) {
        this.elements.campoEmail().type(valorEmail)
    }
    preencherPassword(campoSenha){
        this.elements.password().type(campoSenha)
    }
    clicarSubmit (){
        this.elements.submit().click()
    }
}
  