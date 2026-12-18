const ProdutosDao = require("../dao/produtosDao");
const fornecedorProdutoServices = require("../services/fornecedorProdutoServices.js");
const errors = require("../errors/errors.js");

codigoDeBarrasPréExistente = async (methodo, codigoDeBarras, id_produto) => {
    let codigoDeBarrasPreExistente;
    if(methodo == "criar"){
        if((!codigoDeBarras) || (Number.isInteger(codigoDeBarras))){
            throw new errors.BadRequest("Dados inválidos ou inexistemtes");
        }
        codigoDeBarrasPreExistente = await ProdutosDao.findCodigoDeBarras(codigoDeBarras);
        if(codigoDeBarrasPreExistente){
            return true;
        } else{
            return false;
        }
    } else if(methodo == "alterar"){
        if((!codigoDeBarras) || (Number.isInteger(codigoDeBarras)) || (!id_produto) || (!Number.isInteger(id_produto))){
            throw new errors.BadRequest("Dados inválidos ou inexistemtes") //v
        }
        codigoDeBarrasPreExistente = await ProdutosDao.findCodigoDeBarras(codigoDeBarras);
        if((codigoDeBarrasPreExistente) && (codigoDeBarrasPreExistente.id != id_produto)){
            return true;
        } else {
            return false;
        }
    }    
}

cadastrarProduto = async(objJSOM) =>{  
    if(objJSOM.data_de_validade == ''){
        objJSOM.data_de_validade = null
    }

    if((!objJSOM.nome) || (!objJSOM.descricao) || (!objJSOM.categoria) || (!objJSOM.codigo_de_Barras) || (Number.isInteger(Number(objJSOM.nome))) || (Number.isInteger(Number(objJSOM.categoria))) || (Number.isInteger(Number(objJSOM.descricao))) || (!Number.isInteger(Number(objJSOM.codigo_de_Barras)))){
        throw new errors.BadRequest("Dados inválidos ou inexistentes");
    } if(await codigoDeBarrasPréExistente("criar", objJSOM.codigo_de_Barras)){
        throw new errors.ConflictError("Produto com este código de barras já está cadastrado");
    }else if((objJSOM.categoria == "alimentos") && (!objJSOM.data_de_validade)){
        throw new errors.BadRequest("Defina uma data de validade");    
    }else{        
        return await ProdutosDao.create(objJSOM);
    } 
};

atualizarProduto = async(objJSOM, id) =>{   
    const produtoFornecedor = await retornarProdutoFornecedor(id);
    
    if(objJSOM.data_de_validade == ''){
        objJSOM.data_de_validade = null
    }
     
    if((!objJSOM.nome_produto) || (!objJSOM.nome) || (!objJSOM.descricao) || (!objJSOM.categoria) || (!objJSOM.codigo_de_Barras) || (Number.isInteger(Number(objJSOM.nome))) || (Number.isInteger(Number(objJSOM.nome_produto))) || (Number.isInteger(Number(objJSOM.categoria))) || (Number.isInteger(Number(objJSOM.descricao))) || (!Number.isInteger(Number(objJSOM.codigo_de_Barras)))){
        throw new errors.BadRequest("Dados inválidos ou inexistentes");
    }if(await codigoDeBarrasPréExistente("alterar", objJSOM.codigo_de_Barras, id)){
        throw new errors.ConflictError("Produto com este código de barras já está cadastrado");
    }else if((objJSOM.categoria == "alimentos") && (!objJSOM.data_de_validade)){
        throw new errors.BadRequest("Defina uma data de validade");    
    }    

    if(produtoFornecedor.fornecedores[0]){
        const idProduto = produtoFornecedor.dataValues.id;                                
        await fornecedorProdutoServices.atualizarAssociacao(objJSOM, null, idProduto)                
    }
        return await ProdutosDao.update(objJSOM, id);         
};

deletarProduto = async(id) =>{    
    if((!id) || (!Number.isInteger(id))){
        throw new errors.BadRequest("os Ids devem ser numéricos");
    } 

    const produtoFornecedor = await retornarProdutoFornecedor(id);  
    if(produtoFornecedor.fornecedores[0]){
        const idProduto = produtoFornecedor.dataValues.id;            
        await fornecedorProdutoServices.deletarTipoAssociacao(null, idProduto);
    } 

    return await ProdutosDao.delete(id);        
}

retornarProduto = async(id) =>{
    if((!id) || (!Number.isInteger(id))){
        throw new errors.BadRequest("os Ids devem ser numéricos");
    } 
    let produto = await ProdutosDao.find(id);
    if(!produto){
        throw new errors.NotFoundError("Produto não encontrado");
    }else{
        return produto;
    }
}

retornarProdutos = async(page) =>{  
    const quantidadeDeFornecedores= await ProdutosDao.count();
    return await ProdutosDao.findAll(page, Number(quantidadeDeFornecedores));
}

retornarProdutoFornecedor = async(id) =>{
     if((!id) || (!Number.isInteger(id))){
        throw new errors.BadRequest("os Ids devem ser numéricos");
    } 
    let produto = await ProdutosDao.findProdutoFornecedor(id);
    if(!produto){
        throw new errors.NotFoundError("Produto não encontrado");
    }else{
        return produto;
    }    
}

module.exports = {
    cadastrarProduto,
    atualizarProduto,
    deletarProduto,
    retornarProdutos,
    retornarProduto,
    retornarProdutoFornecedor
}