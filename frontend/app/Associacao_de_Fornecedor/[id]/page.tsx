import Associacao from "@/components/Associacao";
import { findAllFornecedores } from "@/services/server";
import { findProduto } from "@/services/server";
import { Suspense } from "react";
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
    <div className="bg-gray-100 min-h-screen flex flex-col items-center justify-center">
        <Suspense fallback = {<p>Carregando Fornecedores ...</p>}>
            <Fornecedores/>
        </Suspense>
    </div>
  )

  async function Fornecedores() {
    const {id} = await params;
    const responseProduto = await findProduto(Number(id));
    const responseFornecedores = await findAllFornecedores();    
    return <Associacao responseFornecedores = {responseFornecedores} responseProduto = {responseProduto}/>;
  }
}
