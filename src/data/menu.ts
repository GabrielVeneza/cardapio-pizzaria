/**
 * Cardápio e configurações iniciais da Pizzaria Fornalha (negócio fictício, demonstração).
 * O dono altera preços, disponibilidade, bairros e cupons pelo painel (#/painel);
 * estes valores são só o ponto de partida.
 */

export type SizeId = 'broto' | 'media' | 'grande'

export type Topping = { color: string; shape: 'dot' | 'leaf' | 'slice' | 'strip' }

export type Item = {
  id: string
  category: CategoryId
  name: string
  description: string
  /** pizzas: preço por tamanho; demais itens: price */
  prices?: Record<SizeId, number>
  price?: number
  tag?: 'Mais pedida' | 'Nova' | 'Vegetariana'
  /** cores da arte da pizza (desenho, não foto) */
  art?: { sauce: string; cheese: string; toppings: Topping[] }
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

const tomato = '#c8402a'
const cream = '#f3d9a4'
const mozz = '#f7e7b6'

export const items: Item[] = [
  {
    id: 'margherita',
    category: 'salgadas',
    name: 'Margherita',
    description: 'Molho de tomate italiano, muçarela, tomate fresco e manjericão.',
    prices: { broto: 36, media: 52, grande: 64 },
    tag: 'Vegetariana',
    art: { sauce: tomato, cheese: mozz, toppings: [{ color: '#d9493a', shape: 'slice' }, { color: '#3f8a3a', shape: 'leaf' }] },
  },
  {
    id: 'calabresa',
    category: 'salgadas',
    name: 'Calabresa',
    description: 'Calabresa fatiada, cebola roxa, muçarela e orégano.',
    prices: { broto: 36, media: 52, grande: 64 },
    tag: 'Mais pedida',
    art: { sauce: tomato, cheese: mozz, toppings: [{ color: '#a8352b', shape: 'slice' }, { color: '#9b5c9e', shape: 'strip' }] },
  },
  {
    id: 'portuguesa',
    category: 'salgadas',
    name: 'Portuguesa',
    description: 'Presunto, ovo, cebola, ervilha, azeitona preta e muçarela.',
    prices: { broto: 39, media: 56, grande: 69 },
    art: { sauce: tomato, cheese: mozz, toppings: [{ color: '#e9a3a0', shape: 'strip' }, { color: '#f4c430', shape: 'dot' }, { color: '#2b2b2b', shape: 'dot' }, { color: '#6aa84f', shape: 'dot' }] },
  },
  {
    id: 'frango-catupiry',
    category: 'salgadas',
    name: 'Frango com catupiry',
    description: 'Frango desfiado temperado, catupiry original e milho.',
    prices: { broto: 39, media: 56, grande: 69 },
    tag: 'Mais pedida',
    art: { sauce: tomato, cheese: cream, toppings: [{ color: '#d6a35c', shape: 'strip' }, { color: '#fff4dc', shape: 'dot' }, { color: '#f2c12e', shape: 'dot' }] },
  },
  {
    id: 'quatro-queijos',
    category: 'salgadas',
    name: 'Quatro queijos',
    description: 'Muçarela, provolone, gorgonzola e parmesão.',
    prices: { broto: 41, media: 59, grande: 72 },
    tag: 'Vegetariana',
    art: { sauce: cream, cheese: '#f5dd9a', toppings: [{ color: '#fff6e0', shape: 'dot' }, { color: '#9fb6c9', shape: 'dot' }, { color: '#e8b04b', shape: 'dot' }] },
  },
  {
    id: 'napolitana',
    category: 'salgadas',
    name: 'Napolitana',
    description: 'Muçarela, tomate em rodelas, parmesão e alho frito.',
    prices: { broto: 37, media: 54, grande: 66 },
    tag: 'Vegetariana',
    art: { sauce: tomato, cheese: mozz, toppings: [{ color: '#d9493a', shape: 'slice' }, { color: '#e8c27a', shape: 'dot' }] },
  },
  {
    id: 'fornalha',
    category: 'especiais',
    name: 'Fornalha',
    description: 'Linguiça artesanal, cebola caramelizada, pimenta biquinho e muçarela de búfala.',
    prices: { broto: 46, media: 66, grande: 82 },
    tag: 'Nova',
    art: { sauce: tomato, cheese: mozz, toppings: [{ color: '#9c3d2c', shape: 'slice' }, { color: '#b9792f', shape: 'strip' }, { color: '#e64b2a', shape: 'dot' }] },
  },
  {
    id: 'carne-seca',
    category: 'especiais',
    name: 'Carne seca com abóbora',
    description: 'Carne seca desfiada, creme de abóbora, catupiry e cebolinha.',
    prices: { broto: 48, media: 69, grande: 85 },
    art: { sauce: '#e58e2f', cheese: cream, toppings: [{ color: '#7a3b25', shape: 'strip' }, { color: '#4f9a3c', shape: 'leaf' }] },
  },
  {
    id: 'parma',
    category: 'especiais',
    name: 'Parma com rúcula',
    description: 'Presunto de parma, rúcula, tomate seco e lascas de parmesão.',
    prices: { broto: 49, media: 72, grande: 89 },
    art: { sauce: tomato, cheese: mozz, toppings: [{ color: '#d97b7b', shape: 'strip' }, { color: '#3d7a2f', shape: 'leaf' }, { color: '#9e2f22', shape: 'dot' }] },
  },
  {
    id: 'brigadeiro',
    category: 'doces',
    name: 'Brigadeiro',
    description: 'Chocolate ao leite, granulado e um toque de flor de sal.',
    prices: { broto: 34, media: 49, grande: 59 },
    art: { sauce: '#5a3220', cheese: '#6b3d26', toppings: [{ color: '#2e1a10', shape: 'dot' }, { color: '#3a2216', shape: 'dot' }] },
  },
  {
    id: 'romeu-julieta',
    category: 'doces',
    name: 'Romeu e Julieta',
    description: 'Goiabada cascão derretida com queijo minas.',
    prices: { broto: 34, media: 49, grande: 59 },
    art: { sauce: '#f6efdc', cheese: '#fbf5e4', toppings: [{ color: '#b0283a', shape: 'slice' }, { color: '#fffaf0', shape: 'dot' }] },
  },
  {
    id: 'banana-canela',
    category: 'doces',
    name: 'Banana com canela',
    description: 'Banana caramelizada, canela, açúcar e leite condensado.',
    prices: { broto: 32, media: 46, grande: 56 },
    art: { sauce: '#f4e4bc', cheese: '#f8ecc8', toppings: [{ color: '#efd27a', shape: 'slice' }, { color: '#8a5a2b', shape: 'dot' }] },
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
