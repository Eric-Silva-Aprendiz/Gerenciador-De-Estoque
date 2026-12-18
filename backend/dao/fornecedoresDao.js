const db = require("../models/index")

class FornecedorDao {
    create = async (objJSOM) => {
        const t = await db.sequelize.transaction();
            try {
                let fornecedor = await db.Fornecedores.create(objJSOM, {transaction: t});
                t.afterCommit(() =>{
                    console.log();
                    console.log("fornecedor cadastrado");
                    console.log();
                })
                await t.commit();
                return fornecedor;
            } catch (error) {
                await t.rollback(); 
                throw error;                           
            }
    }

    update = async(objJSOM, _id) => {
        const t = await db.sequelize.transaction();
        try {
            let fornecedor = await db.Fornecedores.update(objJSOM, {where:{id: _id}, individualHooks: true ,transaction: t});
            t.afterCommit(() =>{
                console.log();
                console.log("fornecedor atualizado");
                console.log();
            })
            await t.commit();
            return fornecedor;
        } catch (error) {
            await t.rollback(); 
            throw error;           
        }
    }
    
    delete = async(_id) =>{
            const t = await db.sequelize.transaction();
            try {
                let fornecedor = await db.Fornecedores.destroy({where:{id: _id}, individualHooks: true, transaction: t});
                t.afterCommit(() =>{
                    console.log();
                    console.log("fornecedor deletado");
                    console.log();
                })
                await t.commit()
                return fornecedor;
            } catch (error) {
                await t.rollback();
                throw error;
            }    
    }
    
    find = async(_id) =>{
            return await db.Fornecedores.findOne({where: {id: _id}});
    }

    count = async() => {
        return await db.Fornecedores.count();
    }

    findByPages = async(page, quantidadeDeFornecedores) =>{
        const limit = 10;
        const quantidadePaginas = Math.ceil(quantidadeDeFornecedores / limit);
        const offset = (page - 1) * limit;
        const fornecedores = await db.Fornecedores.findAll({limit: limit, offset: offset});
        return {fornecedores, quantidadePaginas};
    }

    findAll = async() =>{        
        return await db.Fornecedores.findAll();         
    }

    findFornecedorProduto = async(_id) =>{
        return await db.Fornecedores.findOne({where: {id: _id}, include:{
            model: db.Produtos,
            as: "produtos",
            through:{
                attributes:[]
            } 
        }})
    }

    findByEmail = async(_email) => {
        return await db.Fornecedores.findOne({where: {email: _email}})
    }

    findByCnpj = async(_CNPJ) =>{
        return await db.Fornecedores.findOne({where: {CNPJ: _CNPJ}})
    }
}


module.exports = new FornecedorDao();