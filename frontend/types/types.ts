export interface Produto{    
    nome: string;
    descricao: string;
    quantidade: number;
    categoria: string;
    data_de_validade: string;
    preco: number;
    codigo_de_Barras: string;    
};

export interface Associacao{
    id_fornecedor: number;    
    id_produto: number;
    nome_produto: string;
}

export interface Fornecedor{    
    nome: string;
    CNPJ: string;
    endereco: string;
    telefone: string;
    email: string;
    nome_do_contato_principal: string;
}