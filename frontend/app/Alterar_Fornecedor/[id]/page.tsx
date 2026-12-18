import { findFornecedor } from "@/services/server";
import { Suspense } from "react";
import AlterarFornecedor from "@/components/AlterarFornecedor";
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

export default function page({params}: PageProps) {
  return (
    <div className="bg-gray-100">
      <Link href={`/Fornecedores/${1}`} className="text-2xl bg-green-500 text-white rounded ml-2 pl-6 pr-6 pt-1 pb-1 font-semibold hover:bg-green-700" >{"<"}</Link>    
    <Suspense fallback = {<p>Carregando Fornecedores ...</p>}>
      <Fornecedor/>
    </Suspense>    
    </div>    
  )

  async function Fornecedor(){
    const {id} = await params;
    const responsefornecedor = await findFornecedor(Number(id));    
    const fornecedor = responsefornecedor.dados.fornecedor;    
    return(
      <div className="min-h-screen flex flex-col items-center justify-center">
        <AlterarFornecedor fornecedor={fornecedor} id={Number(id)}/>
      </div>
    )
  }
}
