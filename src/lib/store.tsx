import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import {
  crusts,
  defaultCoupons,
  defaultHours,
  defaultNeighborhoods,
  items,
  type Coupon,
  type Item,
  type Neighborhood,
  type SizeId,
} from '../data/menu'

export type Settings = {
  /** ids pausados (esgotados) */
  paused: string[]
  /** preços editados: `${id}` para itens simples, `${id}:${size}` para pizzas */
  prices: Record<string, number>
  /** 'auto' segue o horário */
  mode: 'auto' | 'open' | 'closed'
  hours: typeof defaultHours
  neighborhoods: Neighborhood[]
  coupons: Coupon[]
}

export type CartLine = {
  key: string
  itemId: string
  /** pizzas: um ou dois sabores */
  flavors?: string[]
  size?: SizeId
  crust?: string
  note: string
  qty: number
}

const defaults: Settings = {
  paused: ['portuguesa'],
  prices: {},
  mode: 'auto',
  hours: defaultHours,
  neighborhoods: defaultNeighborhoods,
  coupons: defaultCoupons,
}

function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? { ...fallback, ...JSON.parse(raw) } : fallback
  } catch {
    return fallback
  }
}

function loadCart(): CartLine[] {
  try {
    const raw = localStorage.getItem('fornalha:cart')
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

type Store = {
  settings: Settings
  setSettings: (fn: (s: Settings) => Settings) => void
  resetSettings: () => void
  cart: CartLine[]
  setCart: (fn: (c: CartLine[]) => CartLine[]) => void
  /** o cliente escolheu testar com a loja fechada (só demonstração) */
  demoOverride: boolean
  setDemoOverride: (v: boolean) => void
}

const Ctx = createContext<Store | null>(null)

export function StoreProvider({ children }: { children: ReactNode }) {
  const [settings, setSettingsState] = useState<Settings>(() => load('fornalha:settings', defaults))
  const [cart, setCartState] = useState<CartLine[]>(loadCart)
  const [demoOverride, setDemoOverride] = useState(false)

  useEffect(() => {
    localStorage.setItem('fornalha:settings', JSON.stringify(settings))
  }, [settings])
  useEffect(() => {
    localStorage.setItem('fornalha:cart', JSON.stringify(cart))
  }, [cart])
  // mudanças feitas no painel em outra aba aparecem aqui na hora
  useEffect(() => {
    const on = (e: StorageEvent) => {
      if (e.key === 'fornalha:settings') setSettingsState(load('fornalha:settings', defaults))
    }
    window.addEventListener('storage', on)
    return () => window.removeEventListener('storage', on)
  }, [])

  const value = useMemo<Store>(
    () => ({
      settings,
      setSettings: (fn) => setSettingsState(fn),
      resetSettings: () => setSettingsState(defaults),
      cart,
      setCart: (fn) => setCartState(fn),
      demoOverride,
      setDemoOverride,
    }),
    [settings, cart, demoOverride],
  )
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useStore() {
  const v = useContext(Ctx)
  if (!v) throw new Error('useStore fora do StoreProvider')
  return v
}

export const brl = (n: number) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

export const itemById = (id: string) => items.find((i) => i.id === id) as Item

export function priceOf(settings: Settings, item: Item, size?: SizeId): number {
  if (item.prices && size) return settings.prices[`${item.id}:${size}`] ?? item.prices[size]
  return settings.prices[item.id] ?? item.price ?? 0
}

/** pizza meio a meio cobra o sabor mais caro (regra comum nas pizzarias) */
export function lineUnitPrice(settings: Settings, line: CartLine): number {
  const item = itemById(line.itemId)
  if (!line.size || !line.flavors) return priceOf(settings, item)
  const base = Math.max(...line.flavors.map((f) => priceOf(settings, itemById(f), line.size)))
  const crust = crusts.find((c) => c.id === line.crust)?.price ?? 0
  return base + crust
}

export function lineName(line: CartLine): string {
  if (!line.flavors) return itemById(line.itemId).name
  const names = line.flavors.map((f) => itemById(f).name)
  return names.length > 1 ? `½ ${names[0]} + ½ ${names[1]}` : names[0]
}

/* ---------- horário ---------- */

const DAYS = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado']
export const dayTitle = (i: number) => DAYS[i][0].toUpperCase() + DAYS[i].slice(1)
export const dayName = (i: number) => DAYS[i]

function nowInRio() {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Sao_Paulo',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(new Date())
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '0'
  const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'))
  return { day, minutes: Number(get('hour')) * 60 + Number(get('minute')) }
}

const toMin = (hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number)
  return h * 60 + m
}

export type OpenState = { open: boolean; label: string }

export function openState(settings: Settings): OpenState {
  if (settings.mode === 'open') return { open: true, label: 'Aberto agora' }
  const { day, minutes } = nowInRio()
  const today = settings.hours[day]
  if (settings.mode === 'auto' && today && minutes >= toMin(today.open) && minutes < toMin(today.close)) {
    return { open: true, label: `Aberto até ${today.close.replace(':', 'h')}` }
  }
  // próxima abertura
  for (let i = 0; i < 8; i++) {
    const d = (day + i) % 7
    const h = settings.hours[d]
    if (!h) continue
    if (i === 0 && minutes >= toMin(h.open)) continue
    const when = i === 0 ? 'hoje' : i === 1 ? 'amanhã' : dayName(d)
    const prefix = settings.mode === 'closed' ? 'Fechado no momento' : 'Fechado agora'
    return { open: false, label: `${prefix} · abre ${when} às ${h.open.replace(':', 'h')}` }
  }
  return { open: false, label: 'Fechado no momento' }
}

/* ---------- cupom ---------- */

export function couponDiscount(coupon: Coupon | undefined, subtotal: number): number {
  if (!coupon || !coupon.active || subtotal < coupon.minOrder) return 0
  const d = coupon.kind === 'percent' ? (subtotal * coupon.value) / 100 : coupon.value
  return Math.min(Math.round(d * 100) / 100, subtotal)
}
