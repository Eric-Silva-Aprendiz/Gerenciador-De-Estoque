'use client'
import { createFornecedor } from "@/services/client"
import { useState } from "react";
import React from 'react';

export default function Fornecedores() {    
    const [loading, setLoading] = useState(false);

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
                              
        const json = await createFornecedor({nome: String(inputNome), CNPJ: String(inputCNPJ), endereco: String(inputEndereço), telefone: String(inputNumero), email: String(inputEmail), nome_do_contato_principal: String(inputContato_principal)});    
        if((json.status == 201)){    
            alert(`Fornecedor Cadastrado com sucesso`);
            setLoading(false);                                
        } else{                      
            alert(`status: ${json.status} ${json.dados.mensagem}`);
            setLoading(false);
        }      
        
    }

  return( 
        <div className="bg-white rounded-lg shadow-lg p-8">
            <div className = "flex flex-col items-center justify-center">
                <h1 className="text-2xl font-semibold mb-4">Cadastro de Fornecedor</h1>            
                <form onSubmit = {Submit} className= "flex flex-col text-left">
                    <label className="font-semibold" htmlFor="nome">Nome da empresa:</label>
                    <input className="flex-1 border-2 border-green-800 rounded p-1" type = 'text' id = 'nome' name = "nome" placeholder = 'insira o nome da empresa' required/><br/>
                    <label className="font-semibold" htmlFor="cnpj">CNPJ:</label>
                    <input className="flex-1 border-2 border-green-800 rounded p-1" type = 'text' id = "cnpj" name = "cnpj" placeholder = '00.000.000/0000-00'/><br/>
                    <label className="font-semibold" htmlFor="endereço">Endereço:</label>
                    <input className="flex-1 border-2 border-green-800 rounded p-1" type = 'text' id = "endereço" name = "endereço" placeholder = 'insira o endereço completo da empresa' required/><br/>
                    <label className="font-semibold" htmlFor="numero">Numero:</label>
                    <input className="flex-1 border-2 border-green-800 rounded p-1" type = 'tel' id = "numero" name = "numero" placeholder = '(00) 0000-0000' required/><br/>
                    <label className="font-semibold" htmlFor="email">Email:</label>
                    <input className="flex-1 border-2 border-green-800 rounded p-1" type = 'email' id = "email" name = "email" placeholder = 'exemplo@fornecedor.com' required/><br/>
                    <label className="font-semibold" htmlFor="contato_principal">Contato Principal:</label>
                    <input className="flex-1 border-2 border-green-800 rounded p-1" type = 'text' id = "contato_principal" name = "contato_principal" placeholder = 'Nome do contato principal' required/><br/>
                    <button className="flex flex-col justify-center items-center bg-green-400 rounded font-semibold text-white p-2 hover:bg-green-600" type = "submit"> {loading ? ( <div className="w-3 h-3 border-4 border-white border-t-transparent rounded-full animate-spin"></div> ) : ( "Cadastrar" )} </button>
                </form>
            </div>
        </div>        
  )
}
