/// <reference types= "cypress"/>
import contrato from '../Contratos/produtos.contrato'
describe('Teste de API em Produtos', () =>{

let token
    beforeEach (() => {
    cy.token('fulano@qa.com', 'teste').then(tkn => {
        token = tkn
    })
});

it.only('Deve validar CONTRATO de produto com sucesso', () => {
cy.request('produtos').then(response =>{
    return contrato.validateAsync(response.body)                    //vai encontrar os dados em BODY
})
})

it('Listar produtos - GET', () =>{
    cy.request({
        method: 'GET',
        url: 'produtos'
    }).should((response) => {
        expect(response.status).equal(200)
        expect(response.body).to.have.property('produtos')
    })
})
it('Cadastrar produtos - POST', () => {
    //let token = "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6ImZ1bGFub0BxYS5jb20iLCJwYXNzd29yZCI6InRlc3RlIiwiaWF0IjoxNzYyMzgwNjY1LCJleHAiOjE3NjIzODEyNjV9.Um-1xQaZEKnMUdMp19SrA_nbXcd6nKgdwiaZ7LL9ErQ" - apagamos pq criamos a nova VARI (Token e TKN)
    let produto = 'Produto EBAC  ' + Math.floor(Math.random() * 100000000)    //função MAT
    cy.request({
    method:'POST',
    url: 'produtos',
    headers: {authorization: token},     //recebe o TOKEN definido acima
    body: {
    "nome": produto,                    //usando VAR produto (função MAT)
    "preco": 100,
    "descricao": "Note",
    "quantidade": 1
}
}).should((response) =>{
    expect(response.status).equal(201)
    expect(response.body.message).to.equal('Cadastro realizado com sucesso')
})
})
it('Deve validar mensagem de produto cadastrado anteriormente', () => {
    cy.request({
    method:'POST',
    url: 'produtos',
    headers: {authorization: token},     //recebe o TOKEN definido acima
    body: {
    "nome": 'TestErro1',                    //usando VAR produto (função MAT)
    "preco": 100,
    "descricao": "Note",
    "quantidade": 1
}, 
failOnStatusCode: false
}).should((response) =>{
expect(response.status).equal(400)
expect(response.body.message).equal('Já existe produto com esse nome')
})
})

it('Deve validar mensagem de produto cadastrado anteriormente c/ COMANDO CUSTOMIZADO', () => {  //comando customizado p/ gerar msg de erro
cy.cadastrarProduto(token,'TestErro1', 10, 'item', 50)
.should((response) =>{
    expect(response.status).equal(400)
    expect(response.body.message).equal('Já existe produto com esse nome')
})
})
it('Deve cadastrar produto c/ COMANDO CUSTOMIZADO - POST', () =>{
let produto = 'Produto EBAC  ' + Math.floor(Math.random() * 100000000)    //função MAT
cy.cadastrarProduto(token,produto, 10, 'item', 50)
})

it('Deve editar produto c/ sucesso - PUT', () => {      //necessário ser produto existente
cy.request({
method: 'PUT',
url: 'produtos' + '/2Q6CXTk1r2OKnQbT',
headers: {authorization: token},
body: {
    "nome": 'Produto teste VS v4 MODIFIADO 2',                    
    "preco": 100,
    "descricao": "Note",
    "quantidade": 1
}
}).should(response =>   {
    expect(response.status).to.equal(200)
    expect(response.body.message).to.equal('Registro alterado com sucesso')
})
})

it('Deve editar produto com sucesso c/ COMANDO CUSTOMIZADO - PUT', () => {
let produto = 'Produto EBAC COMANDO CUSTOMIZADO ' + Math.floor(Math.random() * 100000000)    //função MAT
cy.cadastrarProduto(token,produto, 10, 'item', 50)
    .then(response => {
        let id = response.body._id                //VAR p/ ID
        cy.request({                              //deve ficar dentro do THEN p/ que Cypress reconheça a ordem correta
method: 'PUT',
url: `produtos/${id}`,                              //usando INTERPOLAÇÃO
headers: {authorization: token},
body: {
    "nome": produto,                               //VAR produto 
    "preco": 100,
    "descricao": "Note",
    "quantidade": 1
}
}).should(response =>   {
    expect(response.status).to.equal(200)
    expect(response.body.message).to.equal('Registro alterado com sucesso')
})
})
})

it('Deve deletar um produto com sucesso - DELETE', () => {
cy.cadastrarProduto(token, 'Produto a ser deletado', 100, 'Deletar', 50)
.then(response =>{                                      //p/ guardar ID p/ deletar
    let id = response.body._id                          // p/ 
    cy.request({
        method: 'DELETE',
        url: `produtos/${id}`,  
        headers: {authorization: token}
    }).should(response => {
        expect(response.body.message).equal('Registro excluído com sucesso')
        expect(response.status).to.equal(200)
    })
})
})

})
