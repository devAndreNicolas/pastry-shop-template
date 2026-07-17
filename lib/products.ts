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
  /** Canal principal de venda para esse tipo de produto. */
  channel: Channel
}

export const CATEGORIES = [
  { id: "bolos", label: "Bolos", icon: "Cake", href: "#bolos" },
  { id: "fatias", label: "Fatias", icon: "CakeSlice", href: "#fatias" },
  { id: "sobremesas", label: "Doces", icon: "IceCreamBowl", href: "#sobremesas" },
  { id: "salgados", label: "Salgados", icon: "Croissant", href: "#cafe" },
  { id: "kits", label: "Kits Festa", icon: "PartyPopper", href: "#kits" },
  { id: "cafeteria", label: "Cafeteria", icon: "Coffee", href: "#cafeteria" },
  { id: "burger", label: "DG Burger", icon: "Beef", href: "#dg-burger" },
  { id: "presentear", label: "Presentear", icon: "Gift", href: "#mais-vendidos" },
] as const

export const BESTSELLERS: Product[] = [
  {
    id: "pratinho-festa",
    name: "Pratinho Fim de Festa",
    price: "R$ 49,90",
    image: "/images/pratinho-festa.png",
    description:
      "Uma seleção generosa de docinhos e mini salgados para fechar a festa com chave de ouro.",
    servings: "Serve 6 pessoas",
    rating: 5,
    reviews: 128,
    badge: "Mais vendido",
    channel: "online",
  },
  {
    id: "kit-festa-6",
    name: "Kit Festa 6 Pessoas",
    price: "R$ 189,90",
    image: "/images/kit-festa.png",
    description:
      "Bolo, salgados, docinhos e refrigerante. Tudo pronto para a sua comemoração, sem preocupação.",
    servings: "Serve 6 pessoas",
    rating: 5,
    reviews: 96,
    badge: "Kit completo",
    channel: "whatsapp",
  },
  {
    id: "kit-festa-10",
    name: "Kit Festa 10 Pessoas",
    price: "R$ 289,90",
    image: "/images/kit-festa.png",
    description:
      "A festa completa para as celebrações maiores: bolo, salgados, docinhos e bebidas.",
    servings: "Serve 10 pessoas",
    rating: 5,
    reviews: 74,
    channel: "whatsapp",
  },
  {
    id: "supreme-morango-fatia",
    name: "Supreme de Morango",
    price: "R$ 18,90",
    image: "/images/supreme-morango.png",
    description:
      "Massa fofinha, creme aveludado e morangos fresquinhos. Um clássico irresistível.",
    servings: "Fatia individual",
    rating: 5,
    reviews: 210,
    badge: "Favorito",
    channel: "online",
  },
  {
    id: "brownie-best",
    name: "Brownie",
    price: "R$ 12,90",
    image: "/images/brownie.png",
    description: "Denso, úmido e intensamente achocolatado. O brownie perfeito.",
    servings: "Individual",
    rating: 5,
    reviews: 187,
    channel: "online",
  },
  {
    id: "banoffee-best",
    name: "Banoffee",
    price: "R$ 16,90",
    image: "/images/banoffee.png",
    description:
      "Camadas de banana, doce de leite, chantilly e raspas de chocolate. Puro conforto.",
    servings: "Individual",
    rating: 5,
    reviews: 143,
    channel: "online",
  },
]

export const BOLOS: Product[] = [
  {
    id: "bolo-personalizado",
    name: "Bolo Personalizado",
    price: "Sob orçamento",
    image: "/images/bolo-aniversario.png",
    description:
      "Criamos o bolo dos seus sonhos: sabor, tamanho e decoração do seu jeito. Fale com a gente e monte o seu.",
    servings: "A partir de 15 fatias",
    ingredients: ["Massa artesanal", "Recheios à escolha", "Decoração personalizada"],
    rating: 5,
    reviews: 89,
    badge: "Encomenda",
    channel: "whatsapp",
  },
  {
    id: "bolo-red-velvet",
    name: "Bolo Red Velvet",
    price: "Sob orçamento",
    image: "/images/fatia-red-velvet.png",
    description:
      "O clássico veludo vermelho com cream cheese aveludado. Elegante para qualquer ocasião.",
    servings: "A partir de 20 fatias",
    rating: 5,
    reviews: 62,
    channel: "whatsapp",
  },
  {
    id: "bolo-prestigio",
    name: "Bolo Prestígio",
    price: "Sob orçamento",
    image: "/images/fatia-prestigio.png",
    description:
      "Chocolate intenso com recheio cremoso de coco. Um encontro perfeito de sabores.",
    servings: "A partir de 20 fatias",
    rating: 5,
    reviews: 51,
    channel: "whatsapp",
  },
]

export const FATIAS: Product[] = [
  {
    id: "fatia-kinder",
    name: "Kinder Bueno",
    price: "R$ 21,90",
    image: "/images/fatia-kinder.png",
    description: "Camadas de chocolate ao leite e avelã com pedaços de wafer crocante.",
    servings: "Fatia individual",
    rating: 5,
    reviews: 98,
    badge: "Novidade",
    channel: "online",
  },
  {
    id: "fatia-red-velvet",
    name: "Red Velvet",
    price: "R$ 19,90",
    image: "/images/fatia-red-velvet.png",
    description: "Massa veludo vermelho com cream cheese. Um clássico apaixonante.",
    servings: "Fatia individual",
    rating: 5,
    reviews: 156,
    channel: "online",
  },
  {
    id: "fatia-supreme",
    name: "Supreme de Morango",
    price: "R$ 18,90",
    image: "/images/supreme-morango.png",
    description: "Creme aveludado e morangos frescos sobre massa fofinha.",
    servings: "Fatia individual",
    rating: 5,
    reviews: 210,
    channel: "online",
  },
  {
    id: "fatia-prestigio",
    name: "Prestígio",
    price: "R$ 18,90",
    image: "/images/fatia-prestigio.png",
    description: "Chocolate com recheio cremoso de coco. Impossível resistir.",
    servings: "Fatia individual",
    rating: 5,
    reviews: 87,
    channel: "online",
  },
]

export const SOBREMESAS: Product[] = [
  {
    id: "pudim",
    name: "Pudim de Leite",
    price: "R$ 14,90",
    image: "/images/pudim.png",
    description: "Cremoso e com calda de caramelo. O pudim que todo mundo ama.",
    servings: "Individual",
    rating: 5,
    reviews: 176,
    channel: "online",
  },
  {
    id: "banoffee",
    name: "Banoffee",
    price: "R$ 16,90",
    image: "/images/banoffee.png",
    description: "Banana, doce de leite, chantilly e chocolate em camadas.",
    servings: "Individual",
    rating: 5,
    reviews: 143,
    channel: "online",
  },
  {
    id: "cookie",
    name: "Cookie Recheado",
    price: "R$ 11,90",
    image: "/images/cookie.png",
    description: "Crocante por fora, macio por dentro, com muito chocolate.",
    servings: "Individual",
    rating: 5,
    reviews: 132,
    channel: "online",
  },
  {
    id: "bolo-pote",
    name: "Bolo no Pote",
    price: "R$ 15,90",
    image: "/images/bolo-pote.png",
    description: "Camadas de massa e creme no pote, para levar a felicidade para onde quiser.",
    servings: "Individual",
    rating: 5,
    reviews: 119,
    channel: "online",
  },
]

export const SALGADOS: Product[] = [
  {
    id: "coxinha",
    name: "Coxinha de Frango",
    price: "R$ 7,90",
    image: "/images/salgados.png",
    description: "Massa leve e recheio cremoso de frango. Um brasileiríssimo irresistível.",
    servings: "Unidade",
    rating: 5,
    reviews: 88,
    channel: "online",
  },
  {
    id: "empada",
    name: "Empada de Palmito",
    price: "R$ 8,90",
    image: "/images/salgados.png",
    description: "Massa amanteigada que desmancha na boca, com recheio saboroso.",
    servings: "Unidade",
    rating: 5,
    reviews: 64,
    channel: "online",
  },
  {
    id: "torta-frango",
    name: "Torta de Frango",
    price: "R$ 12,90",
    image: "/images/salgados.png",
    description: "Fatia generosa de torta cremosa de frango. Perfeita para o lanche.",
    servings: "Fatia",
    rating: 5,
    reviews: 57,
    channel: "online",
  },
]

export const ALL_PRODUCTS: Product[] = [
  ...BESTSELLERS,
  ...BOLOS,
  ...FATIAS,
  ...SOBREMESAS,
  ...SALGADOS,
]
