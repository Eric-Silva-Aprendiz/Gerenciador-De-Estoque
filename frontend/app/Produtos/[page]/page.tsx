import { Suspense } from "react";
import ProdutosList  from "@/components/ProdutosList"
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
    robots: {
        follow: false,
        index: false,
      },
}

type PageProps = {
  params: Promise<{page: string}>;
};

export default function page({params}: PageProps) {
  return (
    <div>
        <Link href="/" className="text-2xl bg-green-500 text-white rounded ml-2 pl-6 pr-6 pt-1 pb-1 font-semibold hover:bg-green-700" >{"<"}</Link>
        <Suspense fallback = {<div className="flex flex-col gap-2 bg-gray-200 pb-2 m-2 rounded">
        <p className="text-2xl p-2 font-bold rounded bg-green-500 text-white">Produtos</p>
        <ul className="flex flex-col gap-2">
          <p className="m-1 p-1">Carregando Produtos ...</p>
        </ul>        
        </div>}>
            <Produtos/>
        </Suspense>
    </div>
  )

    async function Produtos() {
      const {page} = await params;          
      return <ProdutosList page = {Number(page)}/>;
  }
  
}
