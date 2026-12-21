/**
 * Cardápio e configurações iniciais da Pizzaria Fornalha (negócio fictício, demonstração).
 * O dono altera preços, disponibilidade, bairros e cupons pelo painel (#/painel);
 * estes valores são só o ponto de partida.
 */

export type SizeId = 'broto' | 'media' | 'grande'

export type Item = {
  id: string
  category: CategoryId
  name: string
  description: string
  /** pizzas: preço por tamanho; demais itens: price */
  prices?: Record<SizeId, number>
  price?: number
  tag?: 'Mais pedida' | 'Nova' | 'Vegetariana'
  /** foto da pizza vista de cima (créditos em data/credits.ts) */
  photo?: string
}

export type CategoryId = 'salgadas' | 'especiais' | 'doces' | 'bebidas'

export const categories: { id: CategoryId; name: string }[] = [
  { id: 'salgadas', name: 'Pizzas salgadas' },
  { id: 'especiais', name: 'Especiais da casa' },
  { id: 'doces', name: 'Pizzas doces' },
  { id: 'bebidas', name: 'Bebidas' },
]

export const sizes: { id: SizeId; name: string; detail: string; maxFlavors: number }[] = [
  { id: 'broto', name: 'Broto', detail: '4 fatias · 25 cm', maxFlavors: 1 },
  { id: 'media', name: 'Média', detail: '6 fatias · 30 cm', maxFlavors: 2 },
  { id: 'grande', name: 'Grande', detail: '8 fatias · 35 cm', maxFlavors: 2 },
]

export const crusts: { id: string; name: string; price: number }[] = [
  { id: 'tradicional', name: 'Tradicional', price: 0 },
  { id: 'catupiry', name: 'Recheada com catupiry', price: 12 },
  { id: 'cheddar', name: 'Recheada com cheddar', price: 12 },
  { id: 'chocolate', name: 'Recheada com chocolate', price: 14 },
]

export const items: Item[] = [
  {
    id: 'margherita',
    category: 'salgadas',
    name: 'Margherita',
    description: 'Molho de tomate italiano, muçarela, tomate fresco e manjericão.',
    prices: { broto: 36, media: 52, grande: 64 },
    tag: 'Vegetariana',
    photo: '/fotos/margherita.webp',
  },
  {
    id: 'calabresa',
    category: 'salgadas',
    name: 'Calabresa',
    description: 'Calabresa fatiada, cebola roxa, muçarela e orégano.',
    prices: { broto: 36, media: 52, grande: 64 },
    tag: 'Mais pedida',
    photo: '/fotos/calabresa.webp',
  },
  {
    id: 'portuguesa',
    category: 'salgadas',
    name: 'Portuguesa',
    description: 'Presunto, ovo, cebola, ervilha, azeitona preta e muçarela.',
    prices: { broto: 39, media: 56, grande: 69 },
    photo: '/fotos/portuguesa.webp',
  },
  {
    id: 'frango-catupiry',
    category: 'salgadas',
    name: 'Frango com catupiry',
    description: 'Frango desfiado temperado, catupiry original e milho.',
    prices: { broto: 39, media: 56, grande: 69 },
    tag: 'Mais pedida',
    photo: '/fotos/frango-catupiry.webp',
  },
  {
    id: 'quatro-queijos',
    category: 'salgadas',
    name: 'Quatro queijos',
    description: 'Muçarela, provolone, gorgonzola e parmesão.',
    prices: { broto: 41, media: 59, grande: 72 },
    tag: 'Vegetariana',
    photo: '/fotos/quatro-queijos.webp',
  },
  {
    id: 'napolitana',
    category: 'salgadas',
    name: 'Napolitana',
    description: 'Muçarela, tomate em rodelas, parmesão e alho frito.',
    prices: { broto: 37, media: 54, grande: 66 },
    tag: 'Vegetariana',
    photo: '/fotos/napolitana.webp',
  },
  {
    id: 'fornalha',
    category: 'especiais',
    name: 'Fornalha',
    description: 'Linguiça artesanal, cebola caramelizada, pimenta biquinho e muçarela de búfala.',
    prices: { broto: 46, media: 66, grande: 82 },
    tag: 'Nova',
    photo: '/fotos/fornalha.webp',
  },
  {
    id: 'carne-seca',
    category: 'especiais',
    name: 'Carne seca com abóbora',
    description: 'Carne seca desfiada, creme de abóbora, catupiry e cebolinha.',
    prices: { broto: 48, media: 69, grande: 85 },
    photo: '/fotos/carne-seca.webp',
  },
  {
    id: 'parma',
    category: 'especiais',
    name: 'Parma com rúcula',
    description: 'Presunto de parma, rúcula, tomate seco e lascas de parmesão.',
    prices: { broto: 49, media: 72, grande: 89 },
    photo: '/fotos/parma.webp',
  },
  {
    id: 'brigadeiro',
    category: 'doces',
    name: 'Brigadeiro',
    description: 'Chocolate ao leite, granulado e um toque de flor de sal.',
    prices: { broto: 34, media: 49, grande: 59 },
    photo: '/fotos/brigadeiro.webp',
  },
  {
    id: 'romeu-julieta',
    category: 'doces',
    name: 'Romeu e Julieta',
    description: 'Goiabada cascão derretida com queijo minas.',
    prices: { broto: 34, media: 49, grande: 59 },
    photo: '/fotos/romeu-julieta.webp',
  },
  {
    id: 'banana-canela',
    category: 'doces',
    name: 'Banana com canela',
    description: 'Banana caramelizada, canela, açúcar e leite condensado.',
    prices: { broto: 32, media: 46, grande: 56 },
    photo: '/fotos/banana-canela.webp',
  },
  { id: 'guarana-2l', category: 'bebidas', name: 'Guaraná 2 L', description: 'Garrafa gelada.', price: 14 },
  { id: 'coca-2l', category: 'bebidas', name: 'Refrigerante de cola 2 L', description: 'Garrafa gelada.', price: 15 },
  { id: 'agua', category: 'bebidas', name: 'Água mineral 500 ml', description: 'Com ou sem gás.', price: 5 },
  { id: 'suco-uva', category: 'bebidas', name: 'Suco de uva integral 1 L', description: 'Sem açúcar adicionado.', price: 18 },
  { id: 'cerveja', category: 'bebidas', name: 'Cerveja long neck', description: '355 ml. Venda para maiores de 18 anos.', price: 11 },
]

export type Neighborhood = { id: string; name: string; fee: number; minutes: [number, number] }

export const defaultNeighborhoods: Neighborhood[] = [
  { id: 'tijuca', name: 'Tijuca', fee: 5, minutes: [35, 45] },
  { id: 'vila-isabel', name: 'Vila Isabel', fee: 7, minutes: [40, 50] },
  { id: 'grajau', name: 'Grajaú', fee: 8, minutes: [40, 55] },
  { id: 'maracana', name: 'Maracanã', fee: 7, minutes: [40, 50] },
  { id: 'andarai', name: 'Andaraí', fee: 6, minutes: [35, 50] },
  { id: 'praca-bandeira', name: 'Praça da Bandeira', fee: 9, minutes: [45, 60] },
]

export type Coupon = { code: string; kind: 'percent' | 'fixed'; value: number; minOrder: number; active: boolean }

export const defaultCoupons: Coupon[] = [
  { code: 'PRIMEIRA10', kind: 'percent', value: 10, minOrder: 50, active: true },
  { code: 'FORNALHA15', kind: 'fixed', value: 15, minOrder: 120, active: true },
]

/** 0 = domingo. null = fechado. Horários em America/Sao_Paulo. */
export const defaultHours: ({ open: string; close: string } | null)[] = [
  { open: '18:00', close: '23:30' },
  null,
  { open: '18:00', close: '23:00' },
  { open: '18:00', close: '23:00' },
  { open: '18:00', close: '23:00' },
  { open: '18:00', close: '23:59' },
  { open: '18:00', close: '23:59' },
]

export const shop = {
  name: 'Pizzaria Fornalha',
  address: 'Rua fictícia, 123 · Tijuca, Rio de Janeiro',
  /** número que recebe os pedidos (só dígitos, com DDI). Vazio = o WhatsApp pede para escolher o contato. */
  whatsapp: '',
  pickupMinutes: [20, 30] as [number, number],
  author: { name: 'Gabriel Oliveira', url: 'https://portfolio-lime-nine-54.vercel.app' },
}
