"use client"
import Link from "next/link";
import { Produto } from "@/types/types";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {deleteAssociacao, deleteProduto} from "@/services/client";


type ProdutoProps = {
    produto: Produto;
    fornecedores: any[];  
    id: number;
}

export default function ProdutoInfo({produto, fornecedores, id}: ProdutoProps) {        
    const [loading, setLoading] = useState(false); 
    const [loadingB, setLoadingB] = useState(false); 
    const router = useRouter();    
    
    async function desassociar(id_fornecedor: number, id_produto: number) {          
        setLoading(true);  
        const json = await deleteAssociacao(id_fornecedor, id_produto);    
        
        if((json.status == 200)){    
            alert(`Desassociação realizada com sucesso`);            
            setLoading(false);                                
            router.refresh();
        } else{                      
            alert(`status: ${json.status} ${json.dados.mensagem}`);
            setLoading(false);            
        }                
    }
    
    async function deletar(id_produto: number) {          
        setLoadingB(true);          
        const json = await deleteProduto(Number(id_produto));    
        
        if((json.status == 200)){    
            alert(`Produto deletado com sucesso`);            
            setLoadingB(false);                    
            router.push(`/Produtos/${1}`);
        } else{                      
            alert(`status: ${json.status} ${json.dados.mensagem}`);
            setLoadingB(false);
        }                
    }

    if(fornecedores.length <= 0){
        return(
            <div className="flex flex-col">        
                <div className = "bg-green-400 mb-4 rounded ">
                    <h1 className="text-2xl text-white font-semibold ml-2 mb-2 mt-2"> {produto.nome}</h1>
                </div>
                <div className="flex flex-col">
                    <p><span className="text-1xl font-semibold mb-2">Nome:</span> {produto.nome}</p>
                    <p><span className="text-1xl font-semibold mb-2">Categoria:</span> {produto.categoria}</p>
                    <p><span className="text-1xl font-semibold mb-2">Codigo de Barras:</span> {produto.codigo_de_Barras}</p>
                    <p><span className="text-1xl font-semibold mb-2">Descrição:</span> {produto.descricao}</p>
                    <p><span className="text-1xl font-semibold mb-2">Nome:</span> {produto.nome}</p>
                    <p><span className="text-1xl font-semibold mb-2">Preço:</span> {produto.preco},00R$</p>
                    <p><span className="text-1xl font-semibold mb-2">Quantidade:</span> {produto.quantidade}</p>
                </div>                                  
                    <Link href= {`/Alterar_Produto/${id}`} className="flex flex-col items-center justify-center bg-green-400 rounded font-semibold mt-2 text-white items-center justify-center p-2 hover:bg-green-600"> Alterar </Link>                                                        
                    <button className="flex flex-col items-center justify-center bg-red-400 rounded font-semibold mt-2 text-white items-center justify-center p-2 hover:bg-red-600" onClick={()=>{deletar(Number(id))}}>{loadingB ? ( <div className="w-3 h-3 border-4 border-white border-t-transparent rounded-full animate-spin"></div> ) : ( "Deletar Produto" )}</button>
                <div className = "bg-green-400 mb-4 rounded mt-9">
                    <h1 className="text-2xl text-white font-semibold ml-2 mb-2 mt-2 mr-2">Nenhum fornecedor associado a esse produto</h1>                    
                </div>                                    
                <Link href={`/Associacao_de_Fornecedor/${id}`} className="flex flex-col items-center justify-center bg-green-400 rounded font-semibold mt-2 text-white items-center justify-center p-2 hover:bg-green-600">Adicionar Fornecedor</Link> 
            </div>       
        )
    }
  return (
    <div className="flex flex-col">        
        <div className = "bg-green-400 mb-4 rounded ">
            <h1 className="text-2xl text-white font-semibold ml-2 mb-2 mt-2"> {produto.nome}</h1>
        </div>
        <div className="flex flex-col">
            <p><span className="text-1xl font-semibold mb-2">Nome:</span> {produto.nome}</p>
            <p><span className="text-1xl font-semibold mb-2">Categoria:</span> {produto.categoria}</p>
            <p><span className="text-1xl font-semibold mb-2">Codigo de Barras:</span> {produto.codigo_de_Barras}</p>
            <p><span className="text-1xl font-semibold mb-2">Descrição:</span> {produto.descricao}</p>
            <p><span className="text-1xl font-semibold mb-2">Nome:</span> {produto.nome}</p>
            <p><span className="text-1xl font-semibold mb-2">Preço:</span> {produto.preco},00R$</p>
            <p><span className="text-1xl font-semibold mb-2">Quantidade:</span> {produto.quantidade}</p>
        </div>                                  
            <Link href={`/Alterar_Produto/${id}`} className="flex flex-col items-center justify-center bg-green-400 rounded font-semibold mt-2 text-white items-center justify-center p-2 hover:bg-green-600"> Alterar </Link>                                                        
            <button className="flex flex-col items-center justify-center bg-red-400 rounded font-semibold mt-2 text-white items-center justify-center p-2 hover:bg-red-600" onClick={()=>{deletar(Number(id))}}>{loadingB ? ( <div className="w-3 h-3 border-4 border-white border-t-transparent rounded-full animate-spin"></div> ) : ( "Deletar Produto" )}</button>
        <div className = "bg-green-400 mb-4 rounded mt-9">
            <h1 className="text-2xl text-white font-semibold ml-2 mb-2 mt-2">Fornecedor {fornecedores[0].nome}</h1>
        </div>                    
        <div className="flex flex-col">                                    
            <p><span className="text-1xl font-semibold mb-2">Nome:</span> {fornecedores[0].nome}</p>
            <p><span className="text-1xl font-semibold mb-2">CNPJ:</span> {fornecedores[0].CNPJ}</p>
            <p><span className="text-1xl font-semibold mb-2">Endereço:</span> {fornecedores[0].endereco}</p>
            <p><span className="text-1xl font-semibold mb-2">Telefone:</span> {fornecedores[0].telefone}</p>
            <p><span className="text-1xl font-semibold mb-2">Email:</span> {fornecedores[0].email}</p>
            <p><span className="text-1xl font-semibold mb-2">nome do contato principal:</span> {fornecedores[0].nome_do_contato_principal}</p>
        </div>    
        <button className="flex flex-col items-center justify-center bg-red-400 rounded font-semibold mt-2 text-white items-center justify-center p-2 hover:bg-red-600" onClick={()=>{desassociar(Number(fornecedores[0].id), Number(id))}}>{loading ? ( <div className="w-3 h-3 border-4 border-white border-t-transparent rounded-full animate-spin"></div> ) : ( "Desassociar Fornecedor" )}</button>        
    </div>
  )
}
