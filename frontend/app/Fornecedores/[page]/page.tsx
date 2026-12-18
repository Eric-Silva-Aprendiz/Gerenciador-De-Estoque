import { Suspense } from "react";
import FornecedoresList from "@/components/FornecedoresList";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
    robots: {
        follow: false,
        index: false,
      },
}

type PageProps={
    params: Promise<{page: string;}>;
};

export default function page({params}: PageProps) {
    
    return (
        <div>            
            <Link href="/" className="text-2xl bg-green-500 text-white rounded ml-2 pl-6 pr-6 pt-1 pb-1 font-semibold hover:bg-green-700" >{"<"}</Link>
            <Suspense fallback = {<div className="flex flex-col gap-2 bg-gray-200 pb-2 m-2 rounded">
        <p className="text-2xl p-2 font-bold rounded bg-green-500 text-white">Fornecedores</p>
        <ul className="flex flex-col gap-2">
          <p className="m-1 p-1">Procurando Fornecedores</p>
        </ul>        
        </div>}>
                <Fornecedores/>
            </Suspense>
        </div>
    )

    async function Fornecedores() {       
        const {page} = await params;          
        return <FornecedoresList page={Number(page)}/>;
      }
}
