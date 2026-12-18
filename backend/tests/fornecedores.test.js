const server = require('../app.js');
const request = require('supertest');

jest.setTimeout(50000)
let timer = setTimeout(()=>{},50000);
timer.unref()

let id;
let idFornecedor;

beforeAll(async()=>{
    const responseFornecedor = await request(server)
                .post('/api/fornecedor/')
                .send({
                    nome: "Carrefur",
                    CNPJ: "12.382.513/4432-32",
                    endereco: "mg34 norte",
                    telefone: "(61) 99032-1221",
                    email: "Carrefur@gmail.com",
                    nome_do_contato_principal: "Huarez"
                })
            
        
            idFornecedor = responseFornecedor.body.fornecedor.id;              
})

afterAll(async() =>{        
    const responseFornecedor = await request(server)
       .delete(`/api/fornecedor/${idFornecedor}`)    
})

describe('Testes de fornecedores', () =>{
    it("Cadastro de fornecedor", async() =>{
        const response = await request(server)
            .post('/api/fornecedor/')
            .send({
                nome: "Magazine Luiza",
                CNPJ: "12.542.134/3214-54",
                endereco: "mg34 norte",
                telefone: "(61) 99032-1221",
                email: "MagazineOficial@gmail.com",
                nome_do_contato_principal: "Huarez"
            })

        id = response.body.fornecedor.id;
        
        expect(response.status).toBe(201);
        expect(response.body.mensagem).toBe("Fornecedor cadastrado com sucesso")
    })

    it("Cadastro de fornecedor com CNPJ duplicada", async() =>{
        const response = await request(server)
            .post('/api/fornecedor/')
            .send({
                nome: "Magazine Luiza",
                CNPJ: "12.542.134/3214-54",
                endereco: "mg34 norte",                
                telefone: "(61) 99032-1221",
                email: "MagazineOficial@gmail.com",
                nome_do_contato_principal: "Huarez"
            })
        
        expect(response.status).toBe(409);
        expect(response.body.mensagem).toBe("Fornecedor com este CNPJ já está cadastrado");
    })

    it("Cadastro de fornecedor com dados inválidos", async() =>{
        const response = await request(server)
            .post('/api/fornecedor/')
            .send({
                nome: null,
                CNPJ: null,
                emdereco: null,
                telefone: null,
                email: null,
                nome_do_contato_principal: null
            })
        
        expect(response.status).toBe(400);
        expect(response.body.mensagem).toBe("Dados inválidos ou inexistentes");
    })

    it("retornar fornecedor", async() =>{
            const response = await request(server)
                .get(`/api/fornecedor/${id}`)                                   

            expect(response.status).toBe(201);
            expect(response.body.fornecedor.nome).toBe("Magazine Luiza");
    })

    it("retornar fornecedor inexistente", async() =>{
            const response = await request(server)
                .get(`/api/fornecedor/${-1}`)                
            
            expect(response.status).toBe(404);
            expect(response.body.mensagem).toBe("fornecedor não encontrado");
    })

    it("retornar fornecedor com id inválido", async() =>{
            const response = await request(server)
                .get(`/api/fornecedor/${"A"}`)                
            
            expect(response.status).toBe(400);
            expect(response.body.mensagem).toBe("os Ids devem ser numéricos");
    })

    it("Atualização de fornecedor", async() =>{
        const response = await request(server)
            .put(`/api/fornecedor/${id}`)
            .send({
                nome_fornecedor:  "Magazine",
                nome: "Magazine",
                CNPJ: "12.542.134/3214-54",
                endereco: "mg34 norte",
                telefone: "(61) 99032-1221",
                email: "MagazineOficial@gmail.com",
                nome_do_contato_principal: "Huarez"
            })
        
        
        expect(response.status).toBe(200);
        expect(response.body.mensagem).toBe("Fornecedor atualizado com sucesso");
    })

    it("Atualização fornecedor com CNPJ duplicada", async() =>{
        const response = await request(server)
            .put(`/api/fornecedor/${id}`)
            .send({
                nome_fornecedor:  "Magazine",
                nome: "Magazine",
                CNPJ: "12.382.513/4432-32",
                endereco: "mg34 norte",                
                telefone: "(61) 99032-1221",
                email: "MagazineOficial@gmail.com",
                nome_do_contato_principal: "Huarez"
            })
        
        expect(response.status).toBe(409);
        expect(response.body.mensagem).toBe("Fornecedor com este CNPJ já está cadastrado");
    })

    it("Atualização fornecedor com Email duplicada", async() =>{
        const response = await request(server)
            .put(`/api/fornecedor/${id}`)
            .send({
                nome_fornecedor:  "Magazine",
                nome: "Magazine",
                CNPJ: "12.382.513/3214-54",
                endereco: "mg34 norte",                
                telefone: "(61) 99032-1221",
                email: "Carrefur@gmail.com",
                nome_do_contato_principal: "Huarez"
            })
        
        expect(response.status).toBe(409);
        expect(response.body.mensagem).toBe("Fornecedor com este Email já está cadastrado");
    })

    it("Atualização de fornecedor com dados inválidos", async() =>{
        const response = await request(server)
            .put(`/api/fornecedor/${id}`)
            .send({
                nome_fornecedor: null,
                nome: null,
                CNPJ: null,
                emdereco: null,
                telefone: null,
                email: null,
                nome_do_contato_principal: null
            })
        
        expect(response.status).toBe(400);
        expect(response.body.mensagem).toBe("Dados inválidos ou inexistentes");
    }) 

    it("Atualização de fornecedor inexistente", async() =>{
        const response = await request(server)
            .put(`/api/fornecedor/${-1}`)
            .send({
                nome_fornecedor: null,
                nome: null,
                CNPJ: null,
                emdereco: null,
                telefone: null,
                email: null,
                nome_do_contato_principal: null
            })
        
        expect(response.status).toBe(404);
        expect(response.body.mensagem).toBe("Fornecedor não encontrado");
    })
    
    it("Atualização de fornecedor com ids inválidos", async() =>{
        const response = await request(server)
            .put(`/api/fornecedor/${"A"}`)
            .send({
                nome_fornecedor: null,
                nome: null,
                CNPJ: null,
                emdereco: null,
                telefone: null,
                email: null,
                nome_do_contato_principal: null
            })
        
        expect(response.status).toBe(400);
        expect(response.body.mensagem).toBe("os Ids devem ser numéricos");
    })

    it("Deletar fornecedor", async() =>{
            const response = await request(server)
                .delete(`/api/fornecedor/${id}`)                
            
            expect(response.status).toBe(200);
            expect(response.body.mensagem).toBe("Fornecedor deletado com sucesso");
        })

    it("Deletar fornecedor inexistente", async() =>{
            const response = await request(server)
                .delete(`/api/fornecedor/${-1}`)                
            
            expect(response.status).toBe(404);
            expect(response.body.mensagem).toBe("Fornecedor não encontrado");
        })

    it("Deletar fornecedor com id invalido", async() =>{
            const response = await request(server)
                .delete(`/api/fornecedor/${"A"}`)                
            
            expect(response.status).toBe(400);
            expect(response.body.mensagem).toBe("os Ids devem ser numéricos");
        })
}) 