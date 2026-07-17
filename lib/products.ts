import type { Channel } from "@/lib/site"

export type Product = {
  id: string
  name: string
  price: string
  image: string
  description: string
  servings?: string
  weight?: string
  ingredients?: string[]
  rating?: number
  reviews?: number
  badge?: string
  channel: Channel
}

export function getProductImageSrc({ image }: Pick<Product, "image">) {
  return image?.trim() || "/placeholder.svg"
}

export const PRODUCTS: Product[] = [
  {
    id: "criacao-baunilha",
    name: "Criação de baunilha",
    price: "Valor demonstrativo",
    image: "/images/template/produto-baunilha.png",
    description:
      "Exemplo de produto para apresentar acabamento, tamanho e possibilidades de personalização.",
    servings: "Informação editável",
    badge: "Exemplo",
    channel: "whatsapp",
  },
  {
    id: "criacao-chocolate",
    name: "Criação de chocolate",
    price: "Valor demonstrativo",
    image: "/images/template/produto-chocolate.png",
    description:
      "Descrição fictícia pronta para ser substituída pela receita e pelos diferenciais da marca.",
    servings: "Informação editável",
    channel: "whatsapp",
  },
  {
    id: "torta-artesanal",
    name: "Torta artesanal",
    price: "Valor demonstrativo",
    image: "/images/template/produto-torta.png",
    description:
      "Item genérico de vitrine para demonstrar como fotos e textos aparecem no catálogo.",
    servings: "Informação editável",
    channel: "online",
  },
  {
    id: "selecao-presente",
    name: "Seleção para presentear",
    price: "Valor demonstrativo",
    image: "/images/template/produto-presente.png",
    description:
      "Composição ilustrativa para encomendas, presentes ou experiências personalizadas.",
    servings: "Conteúdo editável",
    channel: "online",
  },
]
