import { MetadataRoute } from "next"

export default function sitemap(): MetadataRoute.Sitemap{
    return[
        {
            url:"https://localhost:3001/sobre",
            lastModified: new Date(),
        },
        {
            url: "https://localhost:3001" || "https://localhost:3001/sobre",
            lastModified: new Date(),
        }
    ]
}