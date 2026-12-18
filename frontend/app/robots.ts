import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots{
    return{
        rules:{userAgent: '*', allow: '/', disallow: ['/Fornecedores/', '/Produtos/', '/Produto/', '/Alterar_Fornecedor/', '/Alterar_Produto/', '/Associacao_de_Fornecedor/']},
        sitemap: `https://localhost:3001/sitemap.xml`,
    }
}