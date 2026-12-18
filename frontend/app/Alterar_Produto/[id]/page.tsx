import AlterarProduto from "@/components/AlterarProduto";
import {findProduto} from "@/services/server";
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

export default function page({params}: PageProps) {

  return (    
    <div>      
      <Suspense fallback = {<p>Carregando Produto...</p>}>
        <Produto/>
      </Suspense>    
    </div>    
  )

  async function Produto(){
    const {id} = await params;
    const responseProduto = await findProduto(Number(id));
    const produto = responseProduto.dados.produto;
    return(
      <div className="bg-gray-100 min-h-screen flex flex-col items-center justify-center">
        <AlterarProduto produto={produto} id={Number(id)}/>
      </div>
    )
  }
}
