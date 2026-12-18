'use client'
import {Produto} from "@/types/types";
import {Fornecedor} from "@/types/types";
import {Associacao} from "@/types/types";

export async function createProduto(produto:Produto) {
    const response = await fetch('http://localhost:3000/api/produto/', {
        method: "POST",
        headers:{
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(produto)
    })

    let dados = await response.json();
    let status = response.status;
    return {status, dados};
}

export async function alterProduto(produto:Produto, id: number) {
    const response = await fetch(`http://localhost:3000/api/produto/${id}`, {        
        method: "PUT",
        headers:{
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(produto)
    })

    let dados = await response.json();
    let status = response.status;
    return {status, dados};
}

export async function deleteProduto(id:any) {
    const response = await fetch(`http://localhost:3000/api/produto/${id}`, {        
        method: "DELETE",
        headers:{
            'Content-Type': 'application/json',
        },        
    })

    let dados = await response.json();
    let status = response.status;
    return {status, dados};
}

export async function deleteFornecedor(id:any) {
    const response = await fetch(`http://localhost:3000/api/fornecedor/${id}`, {        
        method: "DELETE",
        headers:{
            'Content-Type': 'application/json',
        },        
    })

    let dados = await response.json();
    let status = response.status;
    return {status, dados};
}

export async function createAssociacao(associacao: Associacao) {
    const response = await fetch('http://localhost:3000/api/associacao/', {
        method: "POST",
        headers:{
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(associacao)
    })

    let dados = await response.json();
    let status = response.status;
    return {status, dados};
}

export async function createFornecedor(fornecedor:Fornecedor) {
    const response = await fetch('http://localhost:3000/api/fornecedor/', {
        method: "POST",
        headers:{
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(fornecedor)
    })

    let dados = await response.json();
    let status = response.status;
    return {status, dados};
}

export async function alterFornecedor(fornecedor:Fornecedor, id: number) {    
    const response = await fetch(`http://localhost:3000/api/fornecedor/${id}`, {
        method: "PUT",
        headers:{
            'Content-Type': 'application/json',
        },
        
        body: JSON.stringify(fornecedor)
    })

    let dados = await response.json();
    let status = response.status;
    return {status, dados};
}

export async function deleteAssociacao(id_fornecedor: number, id_produto: number){
    const response = await fetch(`http://localhost:3000/api/associacao/${id_fornecedor}/${id_produto}`, {
        method: "DELETE",
        headers:{
            'Content-Type': 'application/json',
        }
    }) 

    let dados = await response.json();
    let status = response.status;
    return {status, dados};
}