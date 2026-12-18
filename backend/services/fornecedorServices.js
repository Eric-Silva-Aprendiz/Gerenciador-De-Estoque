const FornecedorDao = require("../dao/fornecedoresDao");
const errors = require("../errors/errors.js");
const fornecedorProdutoServices = require("../services/fornecedorProdutoServices.js");

cnpjPréExistente = async(methodo, CNPJ, id_fornecedor) => {
    let cnpjPreExistente;
    if(methodo == "criar"){
        if((!CNPJ) || (Number.isInteger(CNPJ))){
            throw new errors.BadRequest("Dados inválidos ou inexistemtes");
        }
        cnpjPreExistente = await FornecedorDao.findByCnpj(CNPJ);
        if(cnpjPreExistente){
            return true;
        } else{
            return false;
        }
    } else if(methodo == "alterar"){
        if((!CNPJ) || (Number.isInteger(CNPJ)) || (!id_fornecedor) || (!Number.isInteger(id_fornecedor))){
            throw new errors.BadRequest("Dados inválidos ou inexistemtes") //v
        }
        cnpjPreExistente = await FornecedorDao.findByCnpj(CNPJ)
        if((cnpjPreExistente) && (cnpjPreExistente.id != id_fornecedor)){
            return true;
        } else {
            return false;
        }
    }
};

emailPréExistente = async(methodo, email, id_fornecedor) => {
    let emailPréExistente;
    if(methodo == "criar"){
        if((!email) || (Number.isInteger(email))){
            throw new errors.BadRequest("Dados inválidos ou inexistemtes");
        }
        emailPréExistente = await FornecedorDao.findByEmail(email);
        if(emailPréExistente){
            return true;
        } else{
            return false;
        }
    } else if(methodo == "alterar"){
        if((!email) || (Number.isInteger(email)) || (!id_fornecedor) || (!Number.isInteger(id_fornecedor))){
            throw new errors.BadRequest("Dados inválidos ou inexistemtes") //v
        }
        emailPréExistente = await FornecedorDao.findByEmail(email)
        if((emailPréExistente) && (emailPréExistente.id != id_fornecedor)){
            return true;
        } else {
            return false;
        }
    }
};

cadastrarFornecedor = async(objJSOM) =>{ 
        
    if((!objJSOM.nome) ||  (!objJSOM.CNPJ) || (!objJSOM.telefone) || (!objJSOM.endereco) ||(!objJSOM.email) || (!objJSOM.nome_do_contato_principal) || (Number.isInteger(Number(objJSOM.nome))) || (Number.isInteger(Number(objJSOM.CNPJ))) || (Number.isInteger(Number(objJSOM.telefone))) || (Number.isInteger(Number(objJSOM.endereco))) || (Number.isInteger(Number(objJSOM.email))) || (Number.isInteger(Number(objJSOM.nome_do_contato_principal)))){
        throw new errors.BadRequest("Dados inválidos ou inexistentes");
    } if(await cnpjPréExistente("criar", objJSOM.CNPJ)){
        throw new errors.ConflictError("Fornecedor com este CNPJ já está cadastrado");
    }if(await emailPréExistente("criar", objJSOM.email)){
        throw new errors.ConflictError("Fornecedor com este Email já está cadastrado");
    }else{        
        return await FornecedorDao.create(objJSOM);
    } 
};

atualizarFornecedor = async(objJSOM, id) =>{           
    const fornecedorProduto = await retornarFornecedorProduto(id);
    
    if((!objJSOM.nome) || (!objJSOM.nome_fornecedor) ||  (!objJSOM.CNPJ) || (!objJSOM.telefone) || (!objJSOM.endereco) ||(!objJSOM.email) || (!objJSOM.nome_do_contato_principal) || (Number.isInteger(Number(objJSOM.nome))) || (Number.isInteger(Number(objJSOM.nome_fornecedor))) || (Number.isInteger(Number(objJSOM.CNPJ))) || (Number.isInteger(Number(objJSOM.telefone))) || (Number.isInteger(Number(objJSOM.endereco))) || (Number.isInteger(Number(objJSOM.email))) || (Number.isInteger(Number(objJSOM.nome_do_contato_principal)))){
        throw new errors.BadRequest("Dados inválidos ou inexistentes");
    }if(await cnpjPréExistente("alterar" ,objJSOM.CNPJ, id)){
        throw new errors.ConflictError("Fornecedor com este CNPJ já está cadastrado");
    }if(await emailPréExistente("alterar", objJSOM.email, id)){
        throw new errors.ConflictError("Fornecedor com este Email já está cadastrado");
    }else{                        
        if(fornecedorProduto.produtos[0]){
            const idFornecedor = fornecedorProduto.dataValues.id;                               
            await fornecedorProdutoServices.atualizarAssociacao(objJSOM, idFornecedor, null);
        } 
        return await FornecedorDao.update(objJSOM, id);
    }     
};

retornarFornecedorProduto = async(id) =>{
    if((!id) || (!Number.isInteger(id))){
        throw new errors.BadRequest("os Ids devem ser numéricos");
    }  

    const fornecedorProduto = await FornecedorDao.findFornecedorProduto(id);
    if(!fornecedorProduto){
        throw new errors.NotFoundError("Fornecedor não encontrado");
    }
    return fornecedorProduto;
}

deletarFornecedor = async(id) =>{
    if((!id) || (!Number.isInteger(id))){
        throw new errors.BadRequest("os Ids devem ser numéricos");
    }     

    const fornecedorProduto = await retornarFornecedorProduto(id);
    if(fornecedorProduto.produtos[0]){
        const idFornecedor = fornecedorProduto.dataValues.id;                    
        await fornecedorProdutoServices.deletarTipoAssociacao(idFornecedor, null);
    } 

    await retornarFornecedor(id);
    return await FornecedorDao.delete(id);        
};

retornarFornecedor = async(id) =>{
    if((!id) || (!Number.isInteger(id))){
        throw new errors.BadRequest("os Ids devem ser numéricos");
    } 
    let fornecedor = await FornecedorDao.find(id);
    if(!fornecedor){
        throw new errors.NotFoundError("fornecedor não encontrado");
    }else{
        return fornecedor;
    }
};

retornarFornecedoresPorPaginas = async(page) =>{
    const quantidadeDeFornecedores= await FornecedorDao.count();
    return await FornecedorDao.findByPages(page, Number(quantidadeDeFornecedores));    
};

retornarFornecedores = async() =>{
    return await FornecedorDao.findAll();
};



module.exports = {
    cadastrarFornecedor,
    atualizarFornecedor,
    deletarFornecedor,
    retornarFornecedor,
    retornarFornecedoresPorPaginas,
    retornarFornecedores
}