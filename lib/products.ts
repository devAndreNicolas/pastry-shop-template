import type { Channel } from "@/lib/site"

export type ProductImageSource = "remote" | "local"
export type Product = {
  id: string; name: string; price: string; image: string
  imageSource?: ProductImageSource; description: string; servings?: string
  weight?: string; ingredients?: string[]; rating?: number; reviews?: number
  badge?: string; channel: Channel
}

export function getProductImageSrc({ image, imageSource = "remote" }: Pick<Product, "image" | "imageSource">) {
  if (!image?.trim()) return "/placeholder.svg"
  if (imageSource === "local") return image.startsWith("/") ? image : `/${image}`
  return image
}

const ASSET_ROOT = "https://client-assets.anota.ai/produtos/63432720f113510013e623ba"
function item(id: string, name: string, price: string, image: string, description: string, extra: Partial<Product> = {}): Product {
  return { id, name, price, image: image.startsWith("http") ? image : `${ASSET_ROOT}/${image}`, description, channel: "online", ...extra }
}

export const CATEGORIES = [
  { id: "destaques", label: "Destaques", icon: "Sparkles", sectionIds: ["destaques"] },
  { id: "kits", label: "Kits Festa", icon: "PartyPopper", sectionIds: ["kits", "artigos-festa"] },
  { id: "fatias", label: "Fatias", icon: "CakeSlice", sectionIds: ["fatias"] },
  { id: "sobremesas", label: "Doces", icon: "IceCreamBowl", sectionIds: ["vovo", "sobremesas"] },
  { id: "bolos", label: "Bolos", icon: "Cake", sectionIds: ["bolos-pequenos", "bolos"] },
  { id: "salgados", label: "Salgados", icon: "Croissant", sectionIds: ["salgados", "lanches"] },
  { id: "burgers", label: "Burgers", icon: "Beef", sectionIds: ["combos", "smash", "combos-uma-pessoa", "burgers", "acompanhamentos"] },
  { id: "bebidas", label: "Bebidas", icon: "CupSoda", sectionIds: ["bebidas"] },
] as const

export const BESTSELLERS: Product[] = [
  item("topo-bolo-balao", "Topo de Bolo Balão com Feliz Aniversário 3D", "R$ 17,10", "202604031109_6NRH_iblob", "Deixe sua festa ainda mais brilhante.", { badge: "10% OFF" }),
  item("vela-vulcao", "Vela Vulcão Festmil", "R$ 13,50", "202210200223_os3zj8cbyr7blob", "Unidade com 1 vela vulcão Festmil.", { badge: "10% OFF" }),
  item("pratinho-fim-de-festa", "Pratinho Fim de Festa", "R$ 62,00", "202508142222_FO6G_iblob", "O queridinho da Divinas: 1 fatia de bolo, 10 salgados e 6 docinhos.", { badge: "Mais pedido", servings: "Porção individual" }),
]

export const KITS_FESTA: Product[] = [
  item("kit-festa-divinas-6", "Kit Festa Divinas — 6 Pessoas", "R$ 210,00", "202604012236_6BVJ_iblob", "1 bolo piscininha, 15 docinhos, 30 salgados, refrigerante 1L, topo de bolo ‘Feliz Aniversário’ e vela vulcão.", { badge: "10% OFF", servings: "Serve 6 pessoas" }),
  item("kit-festa-completa-10", "Kit Festa Completa — 10 Pessoas", "R$ 290,00", "202604012239_8L5P_iblob", "1 bolo Naked, 20 docinhos, 50 salgados, 2 refrigerantes 1L, topo de bolo ‘Feliz Aniversário’ e vela vulcão.", { servings: "Serve 10 pessoas" }),
]

export const FATIAS: Product[] = [
  item("fatia-mista", "Fatia Mista", "R$ 18,90", "202604021925_741D_iblob", "Massa tradicional e de chocolate, brigadeiro cremoso, leite Ninho e docinho bem-casado.", { servings: "Fatia individual" }),
  item("fatia-prestigio", "Fatia Prestígio", "R$ 19,90", "-1779220733843blob", "Massa de chocolate, recheio de prestígio com coco, brigadeiro e coco em flocos.", { servings: "Fatia individual" }),
  item("fatia-beijinho", "Fatia Beijinho de Coco", "R$ 21,90", "202508141047_1K78_iblob", "Massa tradicional, recheio de beijinho, flocos de coco e docinho de beijinho.", { servings: "Fatia individual" }),
  item("fatia-brigadeiro-crocante", "Fatia Brigadeiro Crocante", "R$ 22,50", "202604012254_JAD7_iblob", "Massa de chocolate, recheio de brigadeiro, granulado crocante e docinho belga.", { servings: "Fatia individual" }),
  item("fatia-dois-amores", "Fatia Dois Amores", "R$ 22,90", "202604012259_2SNY_iblob", "Massa de chocolate, recheios de Ninho e brigadeiro, granulado crocante e morango.", { servings: "Fatia individual" }),
  item("fatia-kinder-bueno", "Fatia Kinder Bueno", "R$ 27,90", "202604012250_8OL2_iblob", "Massa de chocolate, recheio de Bueno e brigadeiro, wafer, Nutella e pedaços de avelã.", { servings: "Fatia individual" }),
  item("fatia-red-velvet", "Fatia Red Velvet", "R$ 25,90", "202604012250_PIWM_iblob", "Massa Red Velvet, recheio de queijo, geleia de morango e leite Ninho. Acompanha geleia de morango.", { servings: "Fatia individual" }),
  item("fatia-noiva", "Fatia de Noiva Tradicional", "R$ 33,90", "202604012301_C60A_iblob", "Receita especial com vinho: massa com frutas cristalizadas, passas, ameixas e vinho, com recheio de doce de leite caseiro.", { servings: "Fatia individual" }),
]

export const SABORES_DA_VOVO: Product[] = [
  item("rocambole-goiabada", "Rocambole Caseiro de Goiabada", "R$ 19,00", "202508191027_EQ2I_iblob", "Massa tradicional, creme de goiabada e açúcar de confeiteiro."),
  item("rocambole-sonho-de-valsa", "Rocambole Sonho de Valsa", "R$ 25,00", "202508141042_Q115_iblob", "Massa de chocolate, recheio e bombom Sonho de Valsa, com morango inteiro."),
  item("bolo-vulcao-mini-belga", "Bolo Vulcão Mini Chocolate Belga", "R$ 35,90", "-1782327502345blob", "Massa de chocolate com cacau 100%, cobertura cremosa de chocolate nobre, brigadeiro e granulado de chocolate."),
]

export const SOBREMESAS: Product[] = [
  item("bolo-no-pote", "Bolos no Pote", "R$ 11,00", "202604012306_00T1_iblob", "Bolo macio com recheio cremoso, montado no pote e pronto para saborear.", { servings: "Individual" }),
  item("tortilete-cremosa", "Tortilete Cremosa", "R$ 11,00", "202508142023_ND03_iblob", "Massa macia e saborosa com recheio de leite condensado Moça.", { servings: "Individual" }),
  item("pudim-leite-moca", "Pudim de Leite Moça", "R$ 13,00", "202508142018_436F_iblob", "Pudim de leite Moça com calda de caramelo.", { servings: "Individual" }),
  item("tijolinho-limao", "Tijolinho de Limão", "R$ 13,00", "-1783967106818blob", "Massa Green, creme de limão, chantilly e morango.", { servings: "Individual" }),
  item("torta-limao", "Torta de Limão", "R$ 15,90", "202508141544_O58S_iblob", "Biscoito nobre, creme de limão e merengue suíço flambado.", { servings: "Porção individual", weight: "180 g" }),
  item("crush-cake", "Crush Cake", "R$ 15,90", "202511201550_DV21_iblob", "Massa de chocolate, ganache de chocolate nobre e crush de Nutella: uma massinha crocante com Nutella.", { badge: "Exclusivo Divinas", servings: "Individual" }),
  item("banoffee-divinas", "Banoffee Divinas", "R$ 18,00", "202508142025_C63W_iblob", "Massa sablé de biscoito nobre, doce de leite caseiro, creme especial, bananas e chantilly.", { servings: "Individual" }),
  item("caixinha-docinhos", "Caixinha de Docinhos Gourmet", "Consulte as opções", "202508151626_MU00_iblob", "Caixinha com 6 unidades de docinhos gourmet.", { servings: "6 unidades" }),
  item("torta-cookie-nutella", "Torta Cookie de Nutella", "R$ 26,90", "202508142028_WMWB_iblob", "Massa de cookie macia com recheio cremoso de Nutella.", { servings: "Individual" }),
  item("brownie-recheado", "Brownie Recheado", "R$ 13,00", "-1783362642668blob", "Brownie de chocolate 100%, recheado com leite Ninho ou brigadeiro.", { servings: "Sugestão para 1 pessoa" }),
]

export const BOLOS_PEQUENOS: Product[] = [
  item("bolo-piscininha-6", "Bolo Piscininha Gourmet — 6 Pessoas", "Consulte os sabores", "202604012311_3E5A_iblob", "Bolo da linha gourmet para pequenas comemorações.", { servings: "Serve 6 pessoas" }),
  item("bolo-ate-10", "Bolos para até 10 Pessoas", "Consulte os sabores", "202604012312_FRB4_iblob", "Bolos para pequenas comemorações, preparados com produtos selecionados e as melhores marcas do mercado.", { servings: "Serve até 10 pessoas" }),
]

export const BOLOS: Product[] = [
  item("bolo-beijinho", "Bolo Beijinho", "R$ 176,00", "-1778889458820blob", "Massa tradicional, recheio de beijinho, flocos de coco e docinho de beijinho.", { channel: "whatsapp" }),
  item("bolo-mista", "Bolo Mista", "R$ 188,90", "-1778889328987blob", "Massa tradicional e de chocolate, brigadeiro cremoso, leite Ninho e docinho bem-casado.", { channel: "whatsapp" }),
  item("bolo-brigadeiro", "Bolo de Brigadeiro", "R$ 210,00", "-1778890579506blob", "Massa de chocolate, recheio de brigadeiro, granulado crocante e docinho belga.", { channel: "whatsapp" }),
  item("bolo-romeu-julieta", "Bolo Romeu e Julieta", "R$ 213,00", "-1778892507388blob", "Massa branca com recheio de queijo e goiabada.", { channel: "whatsapp" }),
  item("bolo-dois-amores", "Bolo Dois Amores", "R$ 229,00", "-1778891150334blob", "Massa de chocolate, recheios de Ninho e brigadeiro, granulado crocante e morango.", { channel: "whatsapp" }),
  item("bolo-prestigio", "Bolo Prestígio", "R$ 193,00", "https://pedido.anota.ai/assets/item_no_image-DJEgmuUL.png", "Massa de chocolate, recheio de prestígio, cobertura de chocolate e flocos de coco.", { channel: "whatsapp" }),
]

export const MINI_SALGADOS: Product[] = [
  item("mini-coxinhas", "Mini Coxinhas", "A partir de 10 unidades", "202508142225_BT4F_iblob", "Mini coxinhas com recheio de frango.", { servings: "Mínimo de 10 unidades" }),
  item("mini-bolinhas-queijo", "Mini Bolinhas de Queijo", "A partir de 10 unidades", "202508142226_UP7V_iblob", "Mini bolinhas de queijo.", { servings: "Mínimo de 10 unidades" }),
  item("mini-mistinhos", "Mini Mistinhos — Queijo e Presunto", "A partir de 10 unidades", "202508142225_4F0R_iblob", "Mini salgados recheados com queijo e presunto.", { servings: "Mínimo de 10 unidades" }),
  item("croquete-camarao", "Croquete Cremoso de Camarão", "R$ 19,90", "202508142100_45T1_iblob", "Massa crocante, camarão bem temperado e molho especial."),
  item("coxinhas", "Coxinhas", "Consulte os sabores", "202508142053_40C2_iblob", "Massa temperada, recheios variados e muita crocância."),
]

export const LANCHES: Product[] = [
  item("empadas", "Empadas", "R$ 16,90", "-1779242687147blob", "Empadas feitas no dia, bem recheadas, douradinhas, com massa leve e amanteigada e recheio cremoso."),
  item("pastel-forno", "Pastel de Forno", "R$ 16,50", "-1779243090663blob", "Massa assada com queijo parmesão fresco."),
  item("torta-frango", "Torta de Frango", "R$ 19,90", "-1779243331565blob", "Massa fofinha, Catupiry, frango suculento, milho-verde e molho ao sugo."),
  item("paes-recheados", "Pães Recheados — Baguetes e Naturais", "Consulte as opções", "-1779243469861blob", "Pães frescos e macios com recheios selecionados, nas versões baguete e natural."),
]

export const ARTIGOS_FESTA: Product[] = [
  item("topo-bolo-balao-artigo", "Topo de Bolo Balão com Feliz Aniversário 3D", "R$ 17,10", "202604031109_6NRH_iblob", "Deixe sua festa ainda mais brilhante.", { badge: "10% OFF" }),
  item("vela-vulcao-artigo", "Vela Vulcão Festmil", "R$ 13,50", "202210200223_os3zj8cbyr7blob", "Unidade com 1 vela vulcão Festmil.", { badge: "10% OFF" }),
]

export const COMBOS: Product[] = [
  item("combo-kids", "Combo Kids", "R$ 37,90", "-1778849322227blob", "Pão brioche, burger de 130 g, queijo, fritas palito e suco Del Valle."),
  item("combo-2-burgers", "Escolha 2 Burgers + Fritas M + Refri", "R$ 101,90", "-1778849456677blob", "2 burgers, 2 batatas médias, Coca-Cola 1L e 2 docinhos belgas."),
  item("combo-3-burgers", "Escolha 3 Burgers + Fritas M + Refri", "R$ 135,90", "-1778851195215blob", "3 burgers, Coca-Cola 1,5L e 3 docinhos belgas."),
]

export const SMASH_BURGERS: Product[] = [
  item("dg-smash-bacon", "DG Smash Bacon", "R$ 36,00", "-1778859239800blob", "Dois blends de 65 g com crostinha, dois queijos cheddar, bacon, pão brioche e maionese."),
  item("smash-cheese-burger", "Smash Cheese Burger", "R$ 32,00", "-1778859311861blob", "Dois blends de 65 g com crostinha, dois queijos cheddar, pão brioche e maionese."),
  item("o-smash", "O Smash", "R$ 36,00", "-1778851861058blob", "Pão brioche, dois blends de 65 g, cheddar, picles, cebola-roxa, mostarda, ketchup e maionese."),
]

export const COMBOS_UMA_PESSOA: Product[] = [
  item("combo-alagoas", "Alagoas M.C.Z. + Fritas P + Refri Lata", "R$ 59,99", "-1778849978176blob", "Pão brioche, blend de 130 g, queijo coalho com mel e canela, abacaxi, banana, muçarela e maionese, com fritas pequenas e refrigerante em lata."),
  item("combo-double-cheddar", "Double Cheddar Bacon + Fritas P + Refri Lata", "R$ 57,99", "-1778850022307blob", "Pão brioche, dois blends de 130 g, cheddar duplo, bacon em tiras e maionese, com fritas pequenas e refrigerante em lata."),
  item("combo-autentico", "Autêntico + Fritas P + Refri Lata", "R$ 48,90", "-1778850164653blob", "Pão brioche, blend de 130 g, cheddar, cebola caramelizada, bacon e maionese, com fritas pequenas e refrigerante em lata."),
  item("combo-dg-burger", "DG Burger + Fritas P + Refri Lata", "R$ 54,99", "-1778850307761blob", "Pão brioche, blend de 130 g, queijo, bacon, onion rings, cebola caramelizada e maionese, com fritas pequenas e refrigerante em lata."),
  item("combo-dg-salad", "DG Salad + Fritas P + Refri Lata", "R$ 49,99", "-1778850341689blob", "Pão brioche, blend de 130 g, queijo, ovo, presunto, alface, tomate e maionese, com fritas pequenas e refrigerante em lata."),
  item("combo-double-mas", "Double-mas + Fritas P + Refri Lata", "R$ 55,90", "-1778859408973blob", "Pão brioche, dois blends de 130 g, dois queijos, cebola caramelizada e maionese, com fritas pequenas e refrigerante em lata."),
  item("combo-x-bacon-provolone", "X-Bacon Provolone + Fritas P + Refri Lata", "R$ 50,90", "-1778850404614blob", "Pão brioche, blend de 130 g, provolone, bacon defumado e maionese, com fritas pequenas e refrigerante em lata."),
  item("combo-smash-bacon", "DG Smash Bacon + Fritas P + Refri Lata", "R$ 48,00", "-1778850428535blob", "Dois blends de 65 g com crostinha, dois queijos cheddar, bacon, pão brioche e maionese, com fritas pequenas e refrigerante em lata."),
]

export const BURGERS: Product[] = [
  item("alagoas-mcz", "Alagoas M.C.Z.", "R$ 48,90", "-1778851294589blob", "Pão brioche, blend de 130 g, queijo coalho com mel e canela, abacaxi, banana, muçarela e maionese."),
  item("autentico", "Autêntico", "R$ 40,90", "-1778851323857blob", "Pão brioche, blend de 130 g, cheddar, cebola caramelizada, bacon e maionese."),
  item("dg-burger", "DG Burger", "R$ 43,90", "-1778851345675blob", "Pão brioche, blend de 130 g, queijo, bacon, onion rings, cebola caramelizada e maionese."),
  item("double-cheddar-bacon", "Double Cheddar Bacon", "R$ 46,90", "-1778859501321blob", "Pão brioche, dois blends de 130 g, cheddar duplo, bacon em tiras e maionese."),
  item("x-bacon-provolone", "X-Bacon Provolone", "R$ 39,90", "-1778851477814blob", "Pão brioche, blend de 130 g, provolone, bacon defumado e maionese."),
  item("o-classico", "O Clássico", "R$ 42,90", "-1778851527193blob", "Pão brioche, blend de 130 g, cheddar, bacon, ovo, alface, tomate, barbecue e maionese."),
  item("double-mas", "Double-mas", "R$ 43,90", "-1778859583046blob", "Pão brioche, dois blends de 130 g, dois queijos, cebola caramelizada e maionese."),
  item("american-classic", "American Classic", "R$ 38,90", "-1778851539681blob", "Pão brioche, blend de 130 g, queijo, cebola-roxa, alface, tomate, picles, mostarda, ketchup e maionese."),
  item("dg-salad", "DG Salad", "R$ 38,90", "-1778851600070blob", "Pão brioche, blend de 130 g, queijo, ovo, presunto, alface, tomate e maionese."),
  item("x-burger", "X-Burger", "R$ 31,90", "-1778859633428blob", "Pão brioche, blend de 130 g, queijo cheddar e maionese."),
  item("dg-cheddar-bacon-fritas", "DG Cheddar Bacon + Fritas", "R$ 41,90", "-1778859682092blob", "Pão brioche, burger de 130 g, batata frita, bacon, cheddar cremoso e maionese."),
  item("puxa-puxa-burger", "Puxa Puxa Burger", "R$ 44,90", "-1778851660641blob", "Pão brioche, blend de 130 g, cheddar, bacon em cubos, cebola caramelizada, muçarela empanada e maionese."),
]

export const ACOMPANHAMENTOS: Product[] = [
  item("fritas-cheddar-bacon", "Fritas + Cheddar & Bacon", "R$ 31,90", "-1778859721535blob", "Batatas fritas com cheddar e bacon em cubos."),
  item("nuggets-6", "DG Nuggets de Frango — 6 un.", "R$ 15,00", "-1779246124032blob", "Porção com 6 nuggets de frango.", { servings: "6 unidades" }),
  item("batata-pequena", "Batatas Fritas Pequena", "R$ 9,90", "-1778851209449blob", "Porção pequena de batatas fritas."),
  item("aneis-cebola-15", "Porção com 15 Anéis de Cebola", "R$ 22,00", "-1778859739240blob", "Porção com 15 anéis de cebola.", { servings: "15 unidades" }),
]

export const BEBIDAS: Product[] = [
  item("agua-com-gas", "Água Crystal com Gás 500 ml", "R$ 5,00", "202210192220_uz6n2y9w6hablob", "Garrafa de 500 ml.", { weight: "500 ml" }),
  item("agua-sem-gas", "Água Mineral Crystal sem Gás 500 ml", "R$ 4,00", "202210192319_pz32jpbfcefblob", "Garrafa de 500 ml.", { weight: "500 ml" }),
  item("coca-cola-1l", "Coca-Cola 1L", "R$ 11,00", "202312051703_i9mf59ukfblblob", "Garrafa de 1 litro.", { weight: "1 L" }),
  item("coca-cola-350", "Coca-Cola Original 350 ml", "R$ 7,00", "202210180010_cazgjkdma3sblob", "Lata de 350 ml.", { weight: "350 ml" }),
  item("fanta-laranja-350", "Fanta Laranja 350 ml", "R$ 7,00", "202210211307_zym9dpas7inblob", "Lata de 350 ml.", { weight: "350 ml" }),
  item("kuat-1l", "Kuat Guaraná 1L", "R$ 10,00", "202210180105_s4t9bbd772pblob", "Garrafa de 1 litro.", { weight: "1 L" }),
  item("kuat-350", "Kuat Guaraná 350 ml", "R$ 7,00", "202210180734_al3a5p71lpqblob", "Lata de 350 ml.", { weight: "350 ml" }),
  item("coca-zero-350", "Coca-Cola Zero 350 ml", "R$ 7,00", "202604091025_mhw6dd4fz4cblob", "Lata de 350 ml.", { weight: "350 ml" }),
  item("sprite-lemon-fresh", "Sprite Lemon Fresh 510 ml", "R$ 8,00", "202210200133_0w9wdgdwtgoblob", "Garrafa de 510 ml.", { weight: "510 ml" }),
  item("suco-laranja-500", "Suco de Laranja Natural 500 ml", "R$ 11,00", "202604012328_88KC_iblob", "Suco natural de laranja, mantido refrigerado e servido geladinho.", { weight: "500 ml" }),
  item("suco-morango-500", "Suco de Morango Natural 500 ml", "R$ 12,00", "202604012327_716E_iblob", "Suco feito com morango natural, mantido refrigerado e servido geladinho.", { weight: "500 ml" }),
]

export const PRODUCT_SECTIONS = [
  { id: "destaques", eyebrow: "Os queridinhos", title: "Destaques", products: BESTSELLERS },
  { id: "kits", eyebrow: "Festa pronta", title: "Kits Festa Pronta", products: KITS_FESTA },
  { id: "fatias", eyebrow: "Clássicas & premium", title: "Fatias", products: FATIAS },
  { id: "vovo", eyebrow: "Receitas afetivas", title: "Sabores da Vovó", products: SABORES_DA_VOVO },
  { id: "sobremesas", eyebrow: "Para adoçar", title: "Doces & Sobremesas Divinas", products: SOBREMESAS },
  { id: "bolos-pequenos", eyebrow: "Pequenas comemorações", title: "Bolos para até 10 pessoas", products: BOLOS_PEQUENOS },
  { id: "bolos", eyebrow: "Feitos para celebrar", title: "Bolos para Comemorar", products: BOLOS },
  { id: "salgados", eyebrow: "Para compartilhar", title: "Salgados & Mini Salgados Divinas", products: MINI_SALGADOS },
  { id: "lanches", eyebrow: "Assados no capricho", title: "Salgados de Forno e Lanches", products: LANCHES },
  { id: "artigos-festa", eyebrow: "Complete a celebração", title: "Artigos para Festa", products: ARTIGOS_FESTA },
  { id: "combos", eyebrow: "Para todo mundo", title: "Combos", products: COMBOS },
  { id: "smash", eyebrow: "Crostinha irresistível", title: "Smash Burgers", products: SMASH_BURGERS },
  { id: "combos-uma-pessoa", eyebrow: "Refeição completa", title: "Combos 1 Pessoa", products: COMBOS_UMA_PESSOA },
  { id: "burgers", eyebrow: "DG Burger", title: "Burgers", products: BURGERS },
  { id: "acompanhamentos", eyebrow: "Para completar", title: "Acompanhamentos", products: ACOMPANHAMENTOS },
  { id: "bebidas", eyebrow: "Geladas", title: "Bebidas", products: BEBIDAS },
] as const

export const ALL_PRODUCTS: Product[] = PRODUCT_SECTIONS.flatMap((section) => [...section.products])
