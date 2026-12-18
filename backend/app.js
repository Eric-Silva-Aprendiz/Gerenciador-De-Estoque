const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const cookieParser = require('cookie-parser');
const rotasProdutos = require("./router/produtoRouter.js");
const rotasFornecedores = require("./router/fornecedorRouter.js")
const rotasFornecedoresProdutos = require("./router/fornecedorProdutoRouter.js")
const app = express();

const swaggerUi = require('swagger-ui-express')
const swaggerDocument = require('./swagger_out.json');

app.use(cors({
    origin: ["http://localhost:3001"],
    methods: ["GET", "POST", "PUT", "DELETE"], 
    credentials: true
}
))
app.use(bodyParser.json());
app.use(express.json());
app.use(cookieParser());
app.use("/api-docs/", swaggerUi.serve, swaggerUi.setup(swaggerDocument));
app.use("/api/produto/", rotasProdutos);
app.use("/api/fornecedor/", rotasFornecedores)
app.use("/api/associacao/", rotasFornecedoresProdutos)

module.exports = app
