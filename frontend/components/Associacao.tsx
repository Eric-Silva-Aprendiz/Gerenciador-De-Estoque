"use client"
import {Fornecedor} from "@/types/types";
import {Produto} from "@/types/types";
import { useState } from "react";
import {createAssociacao} from "@/services/client";
import { useRouter } from "next/navigation";

type AssociacaoProps={
  responseFornecedores: any,
  responseProduto: any
}

export default function Associacao({responseFornecedores, responseProduto}: AssociacaoProps) {     
    const router = useRouter();
    const fornecedores: Fornecedor[] = responseFornecedores.dados.fornecedores;    
    const produto: Produto = responseProduto.dados.produto;     
    const [loading, setLoading] = useState(false);

    async function Associar(e:React.SubmitEvent) {
      e.preventDefault();
      setLoading(true);

      const formData = new FormData(e.target);
      const inputNome = formData.get("nome");      
      const inputFornecedor = formData.get("fornecedor");                 
      const json = await createAssociacao({id_fornecedor: Number(inputFornecedor), id_produto: produto.id, nome_produto: String(inputNome)});
       if((json.status == 201)){                        
            alert("Fornecedor associado ao produto com sucesso");
            setLoading(false);
            router.push(`/Produto/${produto.id}`)
        } else{                      
            alert(`status: ${json.status} ${json.dados.mensagem}`);
            setLoading(false);
        }
    }
  return (
    <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="flex flex-col items-center justify-center">            
          <h1 className="text-2xl font-semibold mb-4">Associação de Fornecedor a Produto</h1>
          <form onSubmit={Associar} className= "flex flex-col text-left">
            <label className="font-semibold" htmlFor="nome">Nome do produto:</label>
            <input className="flex-1 border-2 border-green-800 rounded p-1" type = 'text' id = 'nome' name = "nome" value = {produto.nome} readOnly/><br/>
            <label className="font-semibold" htmlFor="codigo">Código de Barras:</label>
            <input className="flex-1 border-2 border-green-800 rounded p-1" type = 'number' id = "codigo" name = "codigo" value = {produto.codigo_de_Barras} readOnly/><br/>                    
            <label className="font-semibold" htmlFor="descricao">Descrição:</label>                    
            <textarea className="flex-1 border-2 border-green-800 rounded p-1" id ='descricao' name = "descricao" rows = {5} cols = {40} value = {produto.descricao} readOnly/><br/>
            <label className="font-semibold" htmlFor="fornecedor">Fornecedor:</label>
            <select className="font-semibold flex-1 border-2 border-green-800 rounded p-1" id = "fornecedor" name = "fornecedor" required>
              <option className="font-semibold checked:bg-green-600 checked:text-white" value = "">Selecione um Fornecedor</option>
            {fornecedores.map((fornecedor: Fornecedor, index: number) => (
              <option className="font-semibold checked:bg-green-600 checked:text-white" key = {index} value = {fornecedor.id}>{fornecedor.nome} | {fornecedor.CNPJ}</option>
            ))}             
            </select>   
            <button className="flex flex-col justify-center items-center bg-green-400 rounded font-semibold mt-7 text-white p-2 hover:bg-green-600" type = 'submit'>{loading ? ( <div className="w-3 h-3 border-4 border-white border-t-transparent rounded-full animate-spin"></div> ) : ( "Associar Fornecedor" )}</button>
          </form>
        </div>
      </div>
  )
}
