import type { Item } from '../data/menu'

/**
 * A pizza vista de cima, em foto real recortada em círculo.
 * Com dois sabores (meio a meio), cada metade mostra a foto de um deles.
 */
export function PizzaArt({ flavors, size = 64, eager = false }: { flavors: Item[]; size?: number; eager?: boolean }) {
  const [a, b] = flavors
  if (!a?.photo) return null
  const half = !!(b && b.photo && b.id !== a.id)
  const img = (it: Item, cls?: string) => (
    <img
      className={cls}
      src={it.photo}
      alt=""
      width={size}
      height={size}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      draggable={false}
    />
  )
  return (
    <span className={`pizza-art${half ? ' is-half' : ''}`} style={{ width: size, height: size }} aria-hidden="true">
      {img(a, half ? 'half-left' : undefined)}
      {half && img(b!, 'half-right')}
    </span>
  )
}
