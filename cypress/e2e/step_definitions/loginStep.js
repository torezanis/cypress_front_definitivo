import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';
import LoginPage from '../pages/loginPage';
import PaginaProduto from '../pages/paginaProduto';
import MenuPage from '../pages/menuPage';
const menuPage = new MenuPage()
const loginPage = new LoginPage ()
const paginaProduto = new PaginaProduto()

Given("user preenche campo Email com valor {string}", (valorEmail) => {
    
  cy.visit('/'); 
  menuPage.clicarMenuForms()
  menuPage.clicarMenuLogin()
  loginPage.preencherEmail(valorEmail)
  
});

When("preenche o campo Password com valor {string}", (campoSenha) => {
    
  loginPage.preencherPassword(campoSenha)
 

});

When("clicar no botão Submit", () => {
    
  
  loginPage.clicarSubmit()

});

Then("será logado com sucesso", () => {
    
  paginaProduto.tituloDaPagina()

});