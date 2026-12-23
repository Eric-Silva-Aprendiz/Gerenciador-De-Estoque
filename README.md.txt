# Gerenciador-de-Tarefas

aplicação web de gerenciamento de estoque de produtos desenvolvida com next.js, React, e typeScript no frontend, integrada a uma API backend desenvolvida com Node.js e express. Possui 
CRUD de produtos e fornecedores, associações de predutos e fornecedores e banco de dados relacional com Sequelize.

## Objetivo do projeto

Este projeto foi desenvolvido com o objetivo de praticar conceitos de backend como REST APIs, banco de dados, tebela de associações e frontend como criação de paginas web com next.js,
react.

## Tecnologias utilizadas:

### Backend
Node.js, Express, Sequelize, MySQL, Swagger e dotenv.

### Frontend
Next.js, React, TypeScript e Tailwind CSS.


### Comunicação 
Fetch API e HTTP/REST.

### Versionamento 
Git e GitHub


## Funcionalidades:

cadastro, consulta, atualização, deleção e autenticação de produtos.

cadastro, consulta, atualização e deleção de fornecedores.

cadastro, consulta, atualização e deleção de associações entre produtos e fornecedores.

Documentação da API com Swagger

## Como rodar o projeto

Como executar o projeto

Pré-requisitos

- Node.js e npm instalados.
- MySQL configurado e em execução.
- Banco de dados criado


git clone https://github.com/Eric-Silva-Aprendiz/Gerenciador-De-Estoque.git

## Backend

Na raiz do repositório(gerenciador_de_estoque), entre na pasta backend:

cd backend
npm install

Execute as migrations:

npx sequelize-cli db:migrate

Inicie o servidor:

node index

## Frontend

Em outro janela, entre na pasta do frontend:

cd frontend
npm install

iniciar front:

npm run dev

## Tratamento de erros

O cliente trata erros de requisição HTTP, exibindo:

Status da resposta
Mensagem de erro da API
Erros de rede

## Documentação da API

Disponível em:

http://localhost:3000/api-docs (é necessário que o servidor esteja rodando)

## Exemplos de endpoints

Host: localhost:3000

Rota base: 

Produtos: /api/produto/
Fornecedores: /api/fornecedor/
Associações: /api/associacao/


### Produtos

POST: 

/


GET:

/fornecedores/:id

/:id

/



PUT:

/:id


DELETE:

/:id


### Fornecedores

GET:

/:id

/

/all


POST:

/

PUT:

/:id

DELETE:

/:id

### Associações 

POST:

/

GET: 

/:id_fornecedor/:id_produto

PUT:

/:id_fornecedor/:id_produto

DELETE:

/:id_fornecedor/:id_produto


## Testes

O projeto possui estrutura para testes automatizados na pasta:

/tests

npx jest

## Frontend

### Componentes

Os componentes são responsáveis pela interface da aplicação e pela interação com o usuário. A aplicação utiliza componentes React com Next.js e TypeScript, incluindo 
componentes client-side para interações e componentes server-side para operações executadas no servidor.

### FornecedoresList

Exibe uma lista de fornecedores, com cada elemento sendo um link para a sua pagina de atualização.

### ProdutosList

Exibe uma lista de produtos, com cada elemento sendo um link para a sua pagina de informações.

### Fornecedores

Formulario de cadastro de Fornecedores.

### CadastroProdutos

Formulario de cadastro de Produtos.

### Associação

Formulario de cadastro de Associação.

### AlterarFornecedor

Formulario de Atualização de Fornecedores.

### AlterarProduto

Formulario de Atualização de Produtos.

### ProdutoInfo

Tela com um botão para a pagina de atualização do produto e os dados do produto e do fornecedor caso ele tenha um, assim como um botão para deletalo.


## Client Services

Contém funções utilizadas no cliente para realizar requisições HTTP à API.

Principais operações:

createProduto: envia os dados para cadastrar um produto.

alterProduto: solicita a atualização dos dados do produto.

deleteProduto: solicita a exclusão do produto.

deleteFornecedor: solicita a exclusão do fornecedor. 

createAssociacao: envia os dados para cadastrar uma associação.

createFornecedor: envia os dados para cadastrar um fornecedor.

alterFornecedor: solicita a atualização dos dados do fornecedor.

deleteAssociacao: solicita a exclusão da Associação.

### Server Services

Contém funções executadas no servidor Next.js.

Principais operações:

findProdutoFornecedor: Retorna um produto e seu Fornecedor

findAll: Retorna um produto e seu Fornecedor.

findFornecedores: Retorna os fornecedores em paginas.

findAllFornecedores: Retorna todos os fornecedores de uma vez.

findAllProdutos: Retorna os produtos em paginas. 

findProduto: retorna um produto.

findFornecedor: retorna um fornecedor.


### Páginas

A aplicação utiliza o sistema de rotas baseado em arquivos do Next.js App Router.

Página e Responsabilidade

Alterar_Fornecedor: Tela de atualização de fornecedor.

Alterar_Produto: Tela de atualização de fornecedor.

Associação_de_Fornecedor: Tela de criação de associação.

Cadastro_de_Fornecedor: Tela de cadastro de fornecedor.

Cadastro_de_Produto: Tela de cadastro de produto.

## Observações

O Backend precisa estar rodando antes do frontend


Autor

Eric Silva

Este projeto é de uso educacional.