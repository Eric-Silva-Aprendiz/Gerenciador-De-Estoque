const server = require('../app.js');
const request = require('supertest');

jest.setTimeout(50000)
let timer = setTimeout(()=>{},50000);
timer.unref()

let prevFornecedorId;
let prevProdutoId;
let idFornecedor;
let idProduto;

beforeAll(async()=>{
    const responseFornecedor = await request(server)
                .post('/api/fornecedor/')
                .send({
                    nome: "Casas Bahia",
                    CNPJ: "88.319.542/3210-21",
                    endereco: "mg34 norte",
                    telefone: "(61) 99032-1221",
                    email: "CasasBahia@gmail.com",
                    nome_do_contato_principal: "Huarez"
                })
    
            prevFornecedorId = responseFornecedor.body.fornecedor.id;
        
    const responseProduto = await request(server)
                .post('/api/produto/')
                .send({
                    nome: "Iphone",
                    descricao: "Smarthphone",
                    preco: 5000,
                    quantidade: 100,
                    categoria: "Eletronico",
                    codigo_de_Barras: "34585310"
                })
    
                prevProdutoId = responseProduto.body.produto.id;                                
})

afterAll(async() =>{
    const responseProduto = await request(server)        
        .delete(`/api/produto/${prevProdutoId}`)
    
    const responseFornecedor = await request(server)
       .delete(`/api/fornecedor/${prevFornecedorId}`)    
})

describe('Testes de associações', () =>{
    it("Cadastro de associacao", async() =>{        
        const response = await request(server)
            .post('/api/associacao/')            
            .send({
                id_fornecedor: prevFornecedorId,
                nome_fornecedor: "Carrefur",
                id_produto: prevProdutoId,
                nome_produto: "Som"
            })

        idFornecedor = response.body.associacao.id_fornecedor;
        idProduto = response.body.associacao.id_produto;
        
        

        expect(response.status).toBe(201);
        expect(response.body.mensagem).toBe("Fornecedor associado com sucesso ao produto")
    })

    it("Cadastro de associacao pre existente", async() =>{
        const response = await request(server)
            .post('/api/associacao/')
            .send({
                id_fornecedor: idFornecedor,
                nome_fornecedor: "Carrefur",
                id_produto: idProduto,
                nome_produto: "Som"
            })
        
        expect(response.status).toBe(409);
        expect(response.body.mensagem).toBe("Esse fornecedor já está associado a este produto");
    })

    it("Cadastro de associacao com dados inválidos", async() =>{
        const response = await request(server)
            .post('/api/associacao/')
            .send({
                id_fornecedor: null,
                nome_fornecedor: null,
                id_produto: null,
                nome_produto: null
            })
        
        expect(response.status).toBe(400);
        expect(response.body.mensagem).toBe("Dados inválidos ou inexistentes");
    })

    it("Atualização de associacao", async() =>{
        const response = await request(server)
            .put(`/api/associacao/${idFornecedor}/${idProduto}`)
            .send({
                id_fornecedor: idFornecedor,
                nome_fornecedor: "Carrefur",
                id_produto: idProduto,
                nome_produto: "Som"
            })                        

        expect(response.status).toBe(200);
        expect(response.body.mensagem).toBe("Associação atualizado com sucesso")
    })

    it("Atualização de associacao com dados inválidos", async() =>{
        const response = await request(server)
            .put(`/api/associacao/${idFornecedor}/${idProduto}`)
            .send({
                id_fornecedor: null,
                nome_fornecedor: null,
                id_produto: null,
                nome_produto: null
            })
                
        
        expect(response.status).toBe(400);
        expect(response.body.mensagem).toBe("Dados inválidos ou inexistentes");
    })

    it("Atualização de associacao inexistente", async() =>{
        const response = await request(server)
            .put(`/api/associacao/${-1}/${-1}`)
            .send({
                id_fornecedor: -1,
                nome_fornecedor: "Carrefur",
                id_produto: -1,
                nome_produto: "Som"
            })        
        
        expect(response.status).toBe(404);
        expect(response.body.mensagem).toBe("associação não encontrada");
    })

    it("Atualização de associacao com ids inválidos", async() =>{
        const response = await request(server)
            .put(`/api/associacao/${"A"}/${"A"}`)
            .send({
                id_fornecedor: "A",
                nome_fornecedor: "Carrefur",
                id_produto: "A",
                nome_produto: "Som"
            })
        
        expect(response.status).toBe(400);
        expect(response.body.mensagem).toBe("os Ids devem ser numéricos");
    })     

    it("retornar associacao", async() =>{
            const response = await request(server)
                .get(`/api/associacao/${idFornecedor}/${idProduto}`)                            

            expect(response.status).toBe(201);
            expect(response.body.associacao.nome_fornecedor).toBe("Carrefur");
    })

    it("retornar associacao inexistente", async() =>{
            const response = await request(server)
                .get(`/api/associacao/${-1}/${-1}`)                
            
            expect(response.status).toBe(404);
            expect(response.body.mensagem).toBe("associação não encontrada");
    })

    it("retornar associacao com id inválido", async() =>{
            const response = await request(server)
                .get(`/api/associacao/${"A"}/${"B"}`)                
            
            expect(response.status).toBe(400);
            expect(response.body.mensagem).toBe("os Ids devem ser numéricos");
    })

    it("Deletar associacao", async() =>{
            const response = await request(server)
                .delete(`/api/associacao/${idFornecedor}/${idProduto}`)                
            
            expect(response.status).toBe(200);
            expect(response.body.mensagem).toBe("Associação deletada com sucesso");
    })

    it("Deletar associacao inexistente", async() =>{
            const response = await request(server)
                .delete(`/api/associacao/${-1}/${-1}`)                
            
            expect(response.status).toBe(404);
            expect(response.body.mensagem).toBe("associação não encontrada");
    })

    it("Deletar associacao com id invalido", async() =>{
            const response = await request(server)
                .delete(`/api/associacao/${"A"}/${"B"}`)                
            
            expect(response.status).toBe(400);
            expect(response.body.mensagem).toBe("os Ids devem ser numéricos");
    })
}) 