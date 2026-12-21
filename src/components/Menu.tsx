import { useEffect, useMemo, useRef, useState } from 'react'
import { Beer, Clock, CupSoda, GlassWater, MapPin, Search, ShoppingBag, Wine } from 'lucide-react'
import { photoCredits } from '../data/credits'
import { categories, items, shop, type Item } from '../data/menu'
import { brl, lineUnitPrice, openState, priceOf, useStore } from '../lib/store'
import { Checkout } from './Checkout'
import { ItemSheet } from './ItemSheet'
import { PizzaArt } from './PizzaArt'
import { Sheet } from './Sheet'

const drinkIcon: Record<string, typeof Beer> = { cerveja: Beer, agua: GlassWater, 'suco-uva': Wine }

function Thumb({ item }: { item: Item }) {
  if (item.photo) return <PizzaArt flavors={[item]} size={88} />
  const Icon = drinkIcon[item.id] ?? CupSoda
  return (
    <span className="drink-thumb">
      <Icon size={32} strokeWidth={1.6} />
    </span>
  )
}

const MQ = '(min-width: 1024px)'
function useWide() {
  const [wide, setWide] = useState(() => window.matchMedia(MQ).matches)
  useEffect(() => {
    const m = window.matchMedia(MQ)
    const on = () => setWide(m.matches)
    m.addEventListener('change', on)
    return () => m.removeEventListener('change', on)
  }, [])
  return wide
}

export function Menu() {
  const { settings, cart } = useStore()
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(categories[0].id)
  const [selected, setSelected] = useState<Item | null>(null)
  const [cartOpen, setCartOpen] = useState(false)
  const [toast, setToast] = useState('')
  const navRef = useRef<HTMLElement>(null)
  const wide = useWide()

  const status = openState(settings)
  const count = cart.reduce((s, l) => s + l.qty, 0)
  const subtotal = cart.reduce((s, l) => s + lineUnitPrice(settings, l) * l.qty, 0)
  const fees = settings.neighborhoods.map((n) => n.fee)
  const times = settings.neighborhoods.map((n) => n.minutes)

  const q = query.trim().toLowerCase()
  const visible = useMemo(
    () =>
      categories
        .map((c) => ({
          ...c,
          items: items.filter(
            (i) =>
              i.category === c.id && (!q || i.name.toLowerCase().includes(q) || i.description.toLowerCase().includes(q)),
          ),
        }))
        .filter((c) => c.items.length),
    [q],
  )

  // categoria ativa conforme a rolagem
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]
        if (hit) setActive(hit.target.id as typeof active)
      },
      { rootMargin: '-120px 0px -60% 0px' },
    )
    document.querySelectorAll('.menu-section').forEach((s) => obs.observe(s))
    return () => obs.disconnect()
  }, [visible])

  useEffect(() => {
    navRef.current?.querySelector(`[data-cat="${active}"]`)?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' })
  }, [active])

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(''), 2200)
    return () => clearTimeout(t)
  }, [toast])

  return (
    <div className="page">
      <div className="demo-bar">
        Pizzaria fictícia · demonstração de{' '}
        <a href={shop.author.url} target="_blank" rel="noreferrer">
          {shop.author.name}
        </a>
        <span aria-hidden="true"> · </span>
        <a href="#/painel">Ver painel do dono</a>
      </div>

      <header className="shop-head">
        <div className="cover" aria-hidden="true">
          <img src="/fotos/capa.webp" alt="" width={1600} height={560} />
        </div>
        <div className="shop-info wrap">
          <div className="logo" aria-hidden="true">
            <svg viewBox="0 0 48 48" width="40" height="40">
              <path d="M24 6c3 7 10 10 10 19a10 10 0 0 1-20 0c0-4 2-7 4-9 0 3 1 5 3 6 0-6 1-11 3-16z" fill="currentColor" />
            </svg>
          </div>
          <div>
            <h1>{shop.name}</h1>
            <p className="shop-meta">
              <span className={`status ${status.open ? 'is-open' : 'is-closed'}`}>{status.label}</span>
            </p>
            <ul className="facts">
              <li>
                <Clock size={16} /> {Math.min(...times.map((t) => t[0]))}–{Math.max(...times.map((t) => t[1]))} min
              </li>
              <li>
                <MapPin size={16} /> Entrega {brl(Math.min(...fees))} a {brl(Math.max(...fees))}
              </li>
              <li>Pedido pelo WhatsApp</li>
            </ul>
          </div>
        </div>
      </header>

      <div className="wrap layout">
        <main>
          <div className="toolbar">
            <label className="search">
              <Search size={18} aria-hidden="true" />
              <span className="sr-only">Buscar no cardápio</span>
              <input type="search" placeholder="Buscar sabor ou ingrediente" value={query} onChange={(e) => setQuery(e.target.value)} />
            </label>
            <nav ref={navRef} className="cat-nav" aria-label="Categorias">
              {visible.map((c) => (
                <a key={c.id} data-cat={c.id} href={`#${c.id}`} aria-current={active === c.id ? 'true' : undefined} onClick={(e) => {
                  e.preventDefault()
                  document.getElementById(c.id)?.scrollIntoView({ behavior: 'smooth' })
                }}>
                  {c.name}
                </a>
              ))}
            </nav>
          </div>

          {!visible.length && (
            <div className="empty">
              <p className="empty-title">Nada com “{query}”</p>
              <p className="muted">Tente outro sabor ou ingrediente.</p>
              <button type="button" className="btn btn-secondary" onClick={() => setQuery('')}>
                Limpar busca
              </button>
            </div>
          )}

          {visible.map((c) => (
            <section key={c.id} id={c.id} className="menu-section" aria-labelledby={`h-${c.id}`}>
              <h2 id={`h-${c.id}`}>{c.name}</h2>
              {c.id === 'salgadas' && <p className="section-note">Broto, média ou grande. Média e grande podem ser meio a meio.</p>}
              <ul className="items">
                {c.items.map((i) => {
                  const paused = settings.paused.includes(i.id)
                  const from = i.prices ? priceOf(settings, i, 'broto') : priceOf(settings, i)
                  return (
                    <li key={i.id}>
                      <button type="button" className="item" disabled={paused} onClick={() => setSelected(i)}>
                        <span className="item-text">
                          <span className="item-name">
                            {i.name}
                            {i.tag && !paused && <span className={`tag tag-${i.tag === 'Vegetariana' ? 'veg' : 'hot'}`}>{i.tag}</span>}
                          </span>
                          <span className="item-desc">{i.description}</span>
                          <span className="item-price tnum">
                            {paused ? 'Esgotado hoje' : i.prices ? `a partir de ${brl(from)}` : brl(from)}
                          </span>
                        </span>
                        <Thumb item={i} />
                      </button>
                    </li>
                  )
                })}
              </ul>
            </section>
          ))}

          <footer className="foot">
            <p>
              {shop.name} é um negócio fictício. Projeto de demonstração feito por{' '}
              <a href={shop.author.url} target="_blank" rel="noreferrer">
                {shop.author.name}
              </a>
              .
            </p>
            <p className="muted">Ter a dom, das 18h às 23h. Segunda fechado. Cupons para testar: PRIMEIRA10 e FORNALHA15.</p>
            <details className="credits">
              <summary>Fotos: Wikimedia Commons, de outras pizzarias, só para ilustrar os sabores</summary>
              <ul>
                {photoCredits.map((c) => (
                  <li key={c.what}>
                    {c.what}:{' '}
                    <a href={c.source} target="_blank" rel="noreferrer">
                      {c.author}
                    </a>
                    ,{' '}
                    <a href={c.licenseUrl} target="_blank" rel="noreferrer">
                      {c.license}
                    </a>
                    {c.license === 'CC0' ? '' : ', recortada'}
                  </li>
                ))}
              </ul>
            </details>
          </footer>
        </main>

        {wide && (
          <aside className="side-cart" aria-label="Sua sacola">
            <h2>Sua sacola</h2>
            <Checkout />
          </aside>
        )}
      </div>

      {count > 0 && !wide && (
        <div className="cart-bar">
          <button type="button" className="btn btn-primary btn-block" onClick={() => setCartOpen(true)}>
            <span className="cart-count">
              <ShoppingBag size={18} /> {count}
            </span>
            <span>Ver sacola</span>
            <span className="tnum">{brl(subtotal)}</span>
          </button>
        </div>
      )}

      <ItemSheet item={selected} onClose={() => setSelected(null)} onAdded={(n) => setToast(`${n} na sacola`)} />
      <Sheet open={cartOpen && !wide} onClose={() => setCartOpen(false)} title="Sua sacola">
        <Checkout />
      </Sheet>

      <div className="toast" role="status" aria-live="polite" data-show={toast ? 'true' : undefined}>
        {toast}
      </div>
    </div>
  )
}
