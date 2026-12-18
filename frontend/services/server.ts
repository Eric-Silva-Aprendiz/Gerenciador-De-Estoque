export async function findProdutoFornecedor(id: number) {
    const response = await fetch(`http://localhost:3000/api/produto/fornecedores/${id}`, {
        method: "GET",
        headers:{
            'Content-Type': 'application/json',
        },        
    })

    let dados = await response.json();
    let status = response.status;
    return {status, dados};
}

export async function findAll(id: number) {
    const response = await fetch(`http://localhost:3000/api/produto/fornecedores/${id}`, {
        method: "GET",
        headers:{
            'Content-Type': 'application/json',
        },        
    })

    let dados = await response.json();        
    let status = response.status;
    return {status, dados};
}


export async function findFornecedores(page: number) {
    const response = await fetch(`http://localhost:3000/api/fornecedor/?page=${page}`, {
        method: "GET",
        headers:{
            'Content-Type': 'application/json',
        },        
    })

    let data = await response.json();    
    let dados = data    
    let status = response.status;
    return {status, dados};
}

export async function findAllFornecedores(){
    const response = await fetch(`http://localhost:3000/api/fornecedor/all`, {
        method: "GET",
        headers:{
            'Content-Type': 'application/json',
        },        
    })

    let data = await response.json();    
    let dados = data    
    let status = response.status;
    return {status, dados};
}

export async function findAllProdutos(page: number) {
    const response = await fetch(`http://localhost:3000/api/produto/?page=${page}`, {
        method: "GET",
        headers:{
            'Content-Type': 'application/json',
        },        
    })

    let dados = await response.json();
    let status = response.status;
    return {status, dados};
}

export async function findProduto(id: number) {
    const response = await fetch(`http://localhost:3000/api/produto/${id}`, {
        method: "GET",
        headers:{
            'Content-Type': 'application/json',
        },        
    })

    let dados = await response.json();
    let status = response.status;
    return {status, dados};
}

export async function findFornecedor(id: number) {
    const response = await fetch(`http://localhost:3000/api/fornecedor/${id}`, {
        method: "GET",
        headers:{
            'Content-Type': 'application/json',
        },        
    })

    let data = await response.json();    
    let dados = data;    
    let status = response.status;
    return {status, dados};
}




