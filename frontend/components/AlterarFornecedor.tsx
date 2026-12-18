"use client"
import {Fornecedor} from "@/types/types";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {alterFornecedor, deleteFornecedor} from "@/services/client";

type FornecedorProps = {
    fornecedor: Fornecedor;
    id: number;
}

export default function AlterarFornecedor({fornecedor, id}: FornecedorProps) {  
  const router = useRouter();
  const [loading, setLoading] = useState(false);    
  const [loadingB, setLoadingB] = useState(false); 

  async function Submit(e:React.SubmitEvent) {
    e.preventDefault();
    setLoading(true);
        
    const formData = new FormData(e.target);
    const inputNome = formData.get("nome");
    const inputCNPJ = formData.get("cnpj");
    const inputEndereço = formData.get("endereço");
    const inputNumero = formData.get("numero");
    const inputEmail = formData.get("email");                
    const inputContato_principal = formData.get("contato_principal");                                        
    
    const json = await alterFornecedor({nome: String(inputNome), nome_fornecedor: String(inputNome), CNPJ: String(inputCNPJ), endereco: String(inputEndereço), telefone: String(inputNumero), email: String(inputEmail), nome_do_contato_principal: String(inputContato_principal)}, id);    
    if((json.status == 200)){                        
        alert("Fornecedor atualizado com sucesso");
        setLoading(false);
    } else{                      
        alert(`status: ${json.status} ${json.dados.mensagem}`);
        setLoading(false);
    }        
  }


  async function Deletar(id: number) {
    setLoadingB(true);
    

    const json = await deleteFornecedor(id);

    if((json.status == 200)){                        
        alert("Fornecedor apagado com sucesso com sucesso");
        setLoadingB(false);
        router.push(`/Fornecedores/${1}`);      
    } else{                      
        alert(`status: ${json.status} ${json.dados.mensagem}`);
        setLoadingB(false);
    } 
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-8">
      <div className="flex flex-col items-center justify-center">            
        <h1 className="text-2xl font-semibold mb-4">Atualização de Fornecedor</h1>        
        <form onSubmit = {Submit} className= "flex flex-col text-left">
            <label className="font-semibold" htmlFor="nome">Nome da empresa:</label>
            <input className="flex-1 border-2 border-green-800 rounded p-1" type = 'text' id = 'nome' name = "nome" defaultValue = {fornecedor.nome} placeholder = 'insira o nome da empresa' required/><br/>
            <label className="font-semibold" htmlFor="cnpj">CNPJ:</label>
            <input className="flex-1 border-2 border-green-800 rounded p-1" type = 'text' id = "cnpj" name = "cnpj" defaultValue = {fornecedor.CNPJ} placeholder = '00.000.000/0000-00'/><br/>
            <label className="font-semibold" htmlFor="endereço">Endereço:</label>
            <input className="flex-1 border-2 border-green-800 rounded p-1" type = 'text' id = "endereço" name = "endereço" defaultValue = {fornecedor.endereco} placeholder = 'insira o endereço completo da empresa' required/><br/>
            <label className="font-semibold" htmlFor="numero">Numero:</label>
            <input className="flex-1 border-2 border-green-800 rounded p-1" type = 'tel' id = "numero" name = "numero" defaultValue = {fornecedor.telefone} placeholder = '(00) 0000-0000' required/><br/>
            <label className="font-semibold" htmlFor="email">Email:</label>
            <input className="flex-1 border-2 border-green-800 rounded p-1" type = 'email' id = "email" name = "email" defaultValue = {fornecedor.email} placeholder = 'exemplo@fornecedor.com' required/><br/>
            <label className="font-semibold" htmlFor="contato_principal">Contato Principal:</label>
            <input className="flex-1 border-2 border-green-800 rounded p-1" type = 'text' id = "contato_principal" name = "contato_principal" defaultValue = {fornecedor.nome_do_contato_principal} placeholder = 'Nome do contato principal' required/><br/>
            <button className="flex flex-col justify-center items-center bg-green-400 rounded font-semibold text-white p-2 hover:bg-green-600" type = "submit"> {loading ? ( <div className="w-3 h-3 border-4 border-white border-t-transparent rounded-full animate-spin"></div> ) : ( "Atualizar" )} </button>            
        </form>            
        <button className="flex flex-col bg-red-400 rounded font-semibold mt-2 text-white items-center justify-center p-2 pl-11 pr-11 hover:bg-red-600" onClick={()=>{Deletar(Number(id))}}>{loadingB ? ( <div className="w-3 h-3 border-4 border-white border-t-transparent rounded-full animate-spin"></div> ) : ( "Deletar Fornecedor" )}</button>
      </div>
    </div>
  )
}
