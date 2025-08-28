Feature: realizar login com sucesso

    Scenario: realizar login com sucesso
        Given user preenche campo Email com valor "admin@admin.com"
        When preenche o campo Password com valor "admin123"
        And clicar no botão Submit
        Then será logado com sucesso