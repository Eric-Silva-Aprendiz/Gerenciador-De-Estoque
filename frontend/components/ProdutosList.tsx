import Link from "next/link";
import {findAllProdutos} from "@/services/server";

type ProdutosProps = {
  page: number
}

export default async function ProdutosList({page}: ProdutosProps) {
  const response = await findAllProdutos(Number(page));    
  const produtos = response.dados.produtos; 
  const pages = response.dados.quantidadePaginas;
  return (
    <div>
      <div className="flex flex-col gap-2 bg-gray-200 pb-2 m-2 rounded">
        <p className="text-2xl p-2 font-bold rounded bg-green-500 text-white">Produtos</p>
        <ul className="flex flex-col gap-2">
          {produtos.length === 0 && <p className="bg-green-100 m-1 p-1">Nenhum Produto</p>}
          {produtos.map((produto: any, index: number) => (
            <li key = {index} className='rounded font-bold hover:bg-green-400 hover:text-white ml-2 mr-2 pl-2 pt-1 pb-1 pr-4'><Link className="flex flex-col" href ={`/Produto/${produto.id}`}>{produto.nome} | {produto.quantidade} | {produto.preco},00R$ | {produto.categoria}</Link></li>
          ))}        
        </ul>        
      </div>
      <div>        
        <p className='text-white m-2' >{page > 1 && <Link className="bg-green-500 rounded font-semibold mr-1 p-2 hover:bg-green-800" href={`${page - 1}`}> Anterior </Link>} <span className='bg-gray-500 rounded font-bold p-2'>{page} | {pages}</span> {page < pages && <Link className="bg-green-500 rounded font-semibold p-2 hover:bg-green-800" href={`${page + 1}`}> Próxima </Link>}</p>          
      </div>  
    </div>
  )
}
