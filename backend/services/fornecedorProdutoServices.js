const FornecedorProdutoDao = require("../dao/fornecedorProdutoDao.js");
const FornecedorDao = require("../dao/fornecedoresDao.js");
const errors = require("../errors/errors.js");


cadastrarAssociacao = async(objJSOM) =>{               
    if((!objJSOM.id_fornecedor), (!Number.isInteger(objJSOM.id_fornecedor)), (!objJSOM.id_produto), (!Number.isInteger(objJSOM.id_produto)), (!objJSOM.nome_produto)){
        throw new errors.BadRequest("Dados inválidos ou inexistentes");
    } if(await FornecedorProdutoDao.find(objJSOM.id_fornecedor, objJSOM.id_produto)){
        throw new errors.ConflictError("Esse fornecedor já está associado a este produto");
    }else{        
        const fornecedor = await FornecedorDao.find(Number(objJSOM.id_fornecedor)); 
        return await FornecedorProdutoDao.create({id_fornecedor: objJSOM.id_fornecedor, nome_fornecedor: fornecedor.nome, id_produto: objJSOM.id_produto, nome_produto: objJSOM.nome_produto});
    } 
};

atualizarAssociacao = async(objJSOM, id_fornecedor, id_produto) =>{            
    if(id_fornecedor){
        await retornarTipoAssociacao("fornecedor", id_fornecedor);                
        if((!Number.isInteger(Number(id_fornecedor)))){
            throw new errors.BadRequest("Os Ids devem ser numericos");
        } if((!objJSOM.nome_fornecedor) || (Number.isInteger(Number(objJSOM.nome_fornecedor)))){
            throw new errors.BadRequest("Dados inválidos ou inexistentes");
        }else {
            return await FornecedorProdutoDao.updateAssociacaoFornecedor(objJSOM, Number(id_fornecedor));    
        }
    } else if(id_produto){        
        await retornarTipoAssociacao("produto", null, id_produto);        
        if(!Number.isInteger(Number(id_produto))){
            throw new errors.BadRequest("Os Ids devem ser numericos");
        }if((!objJSOM.nome_produto) || (Number.isInteger(Number(objJSOM.nome_produto)))){
            throw new errors.ConflictError("Dados inválidos ou inexistentes");
        }else {
            return await FornecedorProdutoDao.updateAssociacaoProduto(objJSOM, Number(id_produto));
        }
    } else{
        throw new errors.BadRequest("Nenhum id enviado");
    }
}     


deletarAssociacao = async(id_fornecedor, id_produto) =>{
    if((!id_fornecedor) || (!Number.isInteger(id_fornecedor)) || (!id_produto) || (!Number.isInteger(id_produto))){
        throw new errors.BadRequest("os Ids devem ser numéricos");
    } 

    await retornarAssociacao(id_fornecedor, id_produto);
    return await FornecedorProdutoDao.delete(id_fornecedor, id_produto);        
};

deletarTipoAssociacao = async(id_fornecedor, id_produto) =>{
    if(id_fornecedor){
        if(!Number.isInteger(id_fornecedor)){
            throw new errors.BadRequest("Os Ids devem ser numericos");
        } else {
            return await FornecedorProdutoDao.deleteAssociacaoFornecedor(id_fornecedor);    
        }
    } else if(id_produto){
        if(!Number.isInteger(id_produto)){
            throw new errors.BadRequest("Os Ids devem ser numericos");
        }else {
            return await FornecedorProdutoDao.deleteAssociacaoProduto(id_produto);
        }
    }    

    await retornarAssociacao(id_fornecedor, id_produto);
    return await FornecedorProdutoDao.delete(id_fornecedor, id_produto);        
};

retornarAssociacao = async(id_fornecedor, id_produto) =>{
    let associacao;
    if((!id_produto) || (!Number.isInteger(id_produto)) || (!id_fornecedor) || (!Number.isInteger(id_fornecedor))){
        throw new errors.BadRequest("os Ids devem ser numéricos");
    } else {
        associacao = await FornecedorProdutoDao.find(id_fornecedor, id_produto);
    }
     

    if(!associacao){
        throw new errors.NotFoundError("associação não encontrada");
    }else{
        return associacao;
    }
};

retornarTipoAssociacao = async(tipo, id_fornecedor, id_produto) =>{
    let associacao;
    if(tipo == "produto"){
        if((!id_produto) || (!Number.isInteger(Number(id_produto)))){
            throw new errors.BadRequest("os Ids devem ser numéricos");
        } else {
            associacao = await FornecedorProdutoDao.findAssociacaoProduto(id_produto);
        }
    } else if(tipo == "fornecedor"){
        if((!id_fornecedor) || (!Number.isInteger(Number(id_fornecedor)))){
            throw new errors.BadRequest("os Ids devem ser numéricos");
        } else {
            associacao = await FornecedorProdutoDao.findAssociacaoFornecedor(id_fornecedor);
        }
    }

    if(!associacao){
        throw new errors.NotFoundError("associação não encontrada");
    }else{
        return associacao;
    }
}



module.exports = {
    cadastrarAssociacao,
    atualizarAssociacao,
    deletarAssociacao,
    retornarAssociacao,
    deletarTipoAssociacao
}