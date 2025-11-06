const Joi = require('joi')                          //importar bibilioteca JOI
                   
const produtosSchema = Joi.object({               //montar estrutura + validação Contrato 
    produtos: Joi.array().items({
    nome: Joi.string(),
    preco:Joi.number(),                            //Number = integer (n/ existe no Joy)
    descricao: Joi.string(),
    quantidade: Joi.number(),                       //qtd de cada itens cadastrados
    _id: Joi.string()
    }),
    quantidade: Joi.number()                       //qtd de item na lista
})

export default produtosSchema;
