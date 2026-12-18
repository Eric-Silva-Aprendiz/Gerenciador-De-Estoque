const swaggerAutogen = require('swagger-autogen')()

const outputFile = './swagger_out.json'
const endpointsFiles = ['./router/fornecedorRouter.js', './router/produtoRouter.js', './router/fornecedorProdutoRouter.js']

swaggerAutogen(outputFile, endpointsFiles).then(() =>{
    require("./index.js")
})