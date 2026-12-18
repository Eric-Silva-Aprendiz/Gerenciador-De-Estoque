import Link from "next/link";

export default function Home() {
  return (
    <div>
      <nav className="flex justify-between bg-green-800 text-white p-5 items-center">
        <div className="flex gap-2 items-center">
            <h1 className="text-2xl font-semibold">Gerenciador de Estoque</h1>
            <Link href='/Sobre' className="bg-green-500 rounded font-semibold p-2 hover:bg-green-600">Sobre</Link>
        </div>        
      </nav>
      <main className="bg-gray-100 min-h-screen flex flex-col items-center justify-center">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className = "flex justify-center">
            <Link href="/Cadastro_de_Fornecedor" className="rounded-lg shadow-lg p-3 bg-green-500 text-1xl font-semibold text-white mr-8 hover:bg-green-600">Cadastrar Fornecedor</Link>
            <Link href={`/Fornecedores/${1}`} className="rounded-lg shadow-lg p-3 bg-green-500 text-1xl font-semibold text-white mr-8 hover:bg-green-600">Fornecedores</Link>
            <Link href="/Cadastro_de_Produto" className="text-white rounded-lg shadow-lg p-3 bg-green-500 text-1xl font-semibold mr-8 hover:bg-green-600">Cadastrar Produto</Link>
            <Link href={`/Produtos/${1}`} className="text-white rounded-lg shadow-lg p-3 bg-green-500 text-1xl font-semibold hover:bg-green-600">Produtos</Link>
          </div>
        </div>        
      </main>
    </div>
  );
}
