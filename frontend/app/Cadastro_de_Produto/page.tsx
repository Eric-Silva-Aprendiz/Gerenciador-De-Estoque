import CadastroProdutos from "@/components/CadastroProdutos"
import Link from "next/link";

export default function page() {
  return (
    <div className="bg-gray-100">
      <Link href="/" className="text-2xl bg-green-500 text-white rounded ml-2 pl-6 pr-6 pt-1 pb-1 font-semibold hover:bg-green-700" >{"<"}</Link>
      <div className = "min-h-screen flex flex-col items-center justify-center">            
        <CadastroProdutos/>
      </div>
    </div>
  )
}
