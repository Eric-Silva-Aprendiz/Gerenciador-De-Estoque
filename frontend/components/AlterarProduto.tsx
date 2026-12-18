"use client"
import {Produto} from "@/types/types";
import { useState } from "react";
import {deleteProduto, alterProduto} from "@/services/client";
import { useRouter } from "next/navigation";

type ProdutoProps = {
    produto: Produto;
    id: number;
}

export default function AlterarProduto({produto, id}: ProdutoProps) {
  const router = useRouter();
  const [categoria, setCategoria] = useState("");
  const [loading, setLoading] = useState(false);

  async function Submit(e:React.SubmitEvent) {
    e.preventDefault();
    setLoading(true);
        
    const formData = new FormData(e.target);
    const inputNome = formData.get("nome");
    const inputCodigo = formData.get("codigo");
    const inputDescricao = formData.get("descricao");
    const inputQuantidade = formData.get("quantidade");
    const inputPreco = formData.get("preco");        
    const inputCategoria = formData.get("categoria");
    const inputData = formData.get("data");          
    
    
    const json = await alterProduto({nome:String(inputNome), nome_produto: String(inputNome), codigo_de_Barras: String(inputCodigo), descricao: String(inputDescricao), quantidade: Number(inputQuantidade), categoria: String(inputCategoria), preco: Number(inputPreco), data_de_validade: String(inputData)}, id);    
    if((json.status == 200)){                        
        alert("Produto alterado com sucesso");
        setLoading(false);
        router.push(`/Produto/${id}`)

    } else{                      
        alert(`status: ${json.status} ${json.dados.mensagem}`);
        setLoading(false);
    }        
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-8">
      <div className="flex flex-col items-center justify-center">            
        <h1 className="text-2xl font-semibold mb-4">Atualizar Produto</h1>
          <form onSubmit={Submit} className= "flex flex-col text-left">
            <label className="font-semibold" htmlFor="nome">Nome do produto:</label>
            <input className="flex-1 border-2 border-green-800 rounded p-1" type = 'text' id = 'nome' name = "nome" required defaultValue = {produto.nome} /><br/>
            <label className="font-semibold" htmlFor="codigo">Código de Barras:</label>
            <input className="flex-1 border-2 border-green-800 rounded p-1" type = 'text' id = "codigo" name = "codigo" required defaultValue = {produto.codigo_de_Barras} /><br/>                    
            <label className="font-semibold" htmlFor="descricao">Descrição:</label>                    
            <textarea className="flex-1 border-2 border-green-800 rounded p-1" id ='descricao' name = "descricao" rows = {5} cols = {40} required defaultValue = {produto.descricao} /><br/>            
            <label className="font-semibold" htmlFor="quantidade">Quantidade em estoque:</label>
            <input className="flex-1 border-2 border-green-800 rounded p-1" type = 'number' id = "quantidade" name = "quantidade" required defaultValue = {produto.quantidade} placeholder = 'Quantidade disponnivel'/><br/>
            <label className="font-semibold" htmlFor="preco">Preço:</label>
            <input className="flex-1 border-2 border-green-800 rounded p-1" type = 'number' id = "preco" name = "preco" required defaultValue = {produto.preco} placeholder = 'insira o preço do produto'/><br/>
            <label className="font-semibold" htmlFor="categoria">Categoria:</label>
            <select className="font-semibold flex-1 border-2 border-green-800 rounded p-1" id = "categoria" name = "categoria" required defaultValue = {produto.categoria} onChange={(e) => setCategoria(e.target.value)} required><option className="font-semibold checked:bg-green-600 checked:text-white" value = "">Selecione uma Categoria</option><option className="font-semibold checked:bg-green-600 checked:text-white" value = "Eletrônico">Eletrônico</option><option className="font-semibold checked:bg-green-600 checked:text-white" value = "Vestuário">Vestuário</option><option className="font-semibold checked:bg-green-600 checked:text-white" value = "Alimentos">Alimentos</option></select><br/>
            <label className="font-semibold" htmlFor="data">Data de Validade:</label>
            <input className="flex-1 border-2 border-green-800 rounded p-1" type = 'date' id = "data" name = "data" placeholder = 'insira data de validade' required defaultValue = {produto.data_de_validade}  required = {categoria === "Alimentos"}/><br/>
            <button className="flex flex-col justify-center items-center bg-green-400 rounded font-semibold mt-7 text-white p-2 hover:bg-green-600" type = 'submit'> {loading ? ( <div className="w-3 h-3 border-4 border-white border-t-transparent rounded-full animate-spin"></div> ) : ( "Alterar" )}</button>
          </form>
      </div>
    </div>
  )
}
