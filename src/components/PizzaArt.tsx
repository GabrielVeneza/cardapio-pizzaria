import { useId } from 'react'
import type { Item, Topping } from '../data/menu'

/** Desenho da pizza vista de cima. Com dois sabores, cada metade mostra um. */

function rng(seed: string) {
  let h = 2166136261
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619)
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507)
    h = Math.imul(h ^ (h >>> 13), 3266489909)
    return ((h ^= h >>> 16) >>> 0) / 4294967296
  }
}

function Toppings({ item }: { item: Item }) {
  const art = item.art!
  const r = rng(item.id)
  const out: React.ReactNode[] = []
  art.toppings.forEach((t: Topping, ti) => {
    const count = t.shape === 'leaf' ? 5 : t.shape === 'strip' ? 7 : t.shape === 'slice' ? 7 : 11
    for (let i = 0; i < count; i++) {
      const a = r() * Math.PI * 2
      const d = Math.sqrt(r()) * 34
      const x = 50 + Math.cos(a) * d
      const y = 50 + Math.sin(a) * d
      const rot = r() * 180
      const key = `${ti}-${i}`
      if (t.shape === 'dot') out.push(<circle key={key} cx={x} cy={y} r={1.6 + r() * 1.2} fill={t.color} />)
      else if (t.shape === 'slice')
        out.push(
          <g key={key}>
            <circle cx={x} cy={y} r={4.4} fill={t.color} />
            <circle cx={x} cy={y} r={2.6} fill="#000" opacity={0.08} />
          </g>,
        )
      else if (t.shape === 'strip')
        out.push(<rect key={key} x={x - 4} y={y - 1.1} width={8} height={2.2} rx={1.1} fill={t.color} transform={`rotate(${rot} ${x} ${y})`} />)
      else
        out.push(
          <ellipse key={key} cx={x} cy={y} rx={4} ry={1.9} fill={t.color} transform={`rotate(${rot} ${x} ${y})`} />,
        )
    }
  })
  return <>{out}</>
}

function Face({ item }: { item: Item }) {
  const art = item.art!
  return (
    <>
      <circle cx="50" cy="50" r="44" fill={art.sauce} />
      <circle cx="50" cy="50" r="41" fill={art.cheese} opacity="0.92" />
      <Toppings item={item} />
    </>
  )
}

export function PizzaArt({ flavors, size = 64 }: { flavors: Item[]; size?: number }) {
  const id = useId().replace(/:/g, '')
  const [a, b] = flavors
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} aria-hidden="true" className="pizza-art">
      <defs>
        <clipPath id={`l${id}`}>
          <rect x="0" y="0" width="50" height="100" />
        </clipPath>
        <clipPath id={`r${id}`}>
          <rect x="50" y="0" width="50" height="100" />
        </clipPath>
      </defs>
      <circle cx="50" cy="51.5" r="49" fill="#000" opacity="0.08" />
      <circle cx="50" cy="50" r="49" fill="#d9a35b" />
      <circle cx="50" cy="50" r="46.5" fill="#c98d44" />
      {b && b.art ? (
        <>
          <g clipPath={`url(#l${id})`}>
            <Face item={a} />
          </g>
          <g clipPath={`url(#r${id})`}>
            <Face item={b} />
          </g>
          <line x1="50" y1="5" x2="50" y2="95" stroke="#c98d44" strokeWidth="1.4" />
        </>
      ) : (
        a?.art && <Face item={a} />
      )}
    </svg>
  )
}
