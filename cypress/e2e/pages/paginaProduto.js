require('cypress-xpath');
import PageBase from './pageBase/base';

export default class PaginaProduto extends PageBase {
    elements = {
        tituloPagina:() =>  cy.xpath("//h2[@class='section-header']")
    }

    tituloDaPagina(){
        this.elements.tituloPagina().should("have.text", "SHOPPING CART")
    }
}