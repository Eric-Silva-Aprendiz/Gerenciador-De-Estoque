import { Suspense } from "react";
import ProdutoInfo from "@/components/ProdutoInfo"
import { findAll } from "@/services/server";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
    robots: {
        follow: false,
        index: false,
      },
}

type PageProps = {
    params: Promise<{id: string;}>;  
};

export default async function page({params}: PageProps) {    
    return (
        <div className="bg-gray-100">
            <Link href={`/Produtos/${1}`} className="text-2xl bg-green-500 text-white rounded ml-2 pl-6 pr-6 pt-1 pb-1 font-semibold hover:bg-green-700" >{"<"}</Link>
            <div className="min-h-screen flex flex-col items-center justify-center">                
                <Suspense fallback = {<p>Carregando Fornecedores ...</p>}>
                    <ExibirProduto/>
                </Suspense>
            </div>
        </div>
    )

    async function ExibirProduto(){            
        const {id} = await params;
        const responseProduto = await await findAll(Number(id));            
        const produto = responseProduto.dados.produto;        
        const fornecedores = responseProduto.dados.produto.fornecedores;                
        return(
            <div className="bg-white rounded-lg shadow-lg p-8">
                <ProdutoInfo produto = {produto} fornecedores = {fornecedores} id ={Number(id)}/>
            </div>
        )
    }      
}
