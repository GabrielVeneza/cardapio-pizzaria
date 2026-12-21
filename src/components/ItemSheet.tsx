import { useState } from 'react'
import { Minus, Plus } from 'lucide-react'
import { crusts, items, sizes, type Item, type SizeId } from '../data/menu'
import { brl, itemById, lineUnitPrice, priceOf, useStore, type CartLine } from '../lib/store'
import { PizzaArt } from './PizzaArt'
import { Sheet } from './Sheet'

export function ItemSheet({ item, onClose, onAdded }: { item: Item | null; onClose: () => void; onAdded: (name: string) => void }) {
  return (
    <Sheet open={!!item} onClose={onClose} title={item?.name ?? ''}>
      {item && <ItemForm key={item.id} item={item} onClose={onClose} onAdded={onAdded} />}
    </Sheet>
  )
}

function Stepper({ value, onChange, label }: { value: number; onChange: (n: number) => void; label: string }) {
  return (
    <div className="stepper" role="group" aria-label={label}>
      <button type="button" onClick={() => onChange(Math.max(1, value - 1))} disabled={value <= 1} aria-label="Diminuir">
        <Minus size={18} />
      </button>
      <output aria-live="polite">{value}</output>
      <button type="button" onClick={() => onChange(Math.min(20, value + 1))} aria-label="Aumentar">
        <Plus size={18} />
      </button>
    </div>
  )
}

function ItemForm({ item, onClose, onAdded }: { item: Item; onClose: () => void; onAdded: (name: string) => void }) {
  const { settings, setCart } = useStore()
  const isPizza = !!item.prices
  const [size, setSize] = useState<SizeId>('grande')
  const [half, setHalf] = useState(false)
  const [second, setSecond] = useState<string>('')
  const [crust, setCrust] = useState('tradicional')
  const [note, setNote] = useState('')
  const [qty, setQty] = useState(1)

  const sweet = item.category === 'doces'
  const options = items.filter(
    (i) => i.prices && i.id !== item.id && (i.category === 'doces') === sweet && !settings.paused.includes(i.id),
  )
  const maxFlavors = sizes.find((s) => s.id === size)!.maxFlavors
  const useHalf = half && maxFlavors > 1 && !!second
  const flavors = isPizza ? (useHalf ? [item.id, second] : [item.id]) : undefined

  const draft: CartLine = {
    key: '',
    itemId: item.id,
    flavors,
    size: isPizza ? size : undefined,
    crust: isPizza ? crust : undefined,
    note: note.trim(),
    qty,
  }
  const unit = lineUnitPrice(settings, draft)
  const needsSecond = half && maxFlavors > 1 && !second

  function add() {
    if (needsSecond) return
    setCart((c) => [...c, { ...draft, key: crypto.randomUUID() }])
    onAdded(item.name)
    onClose()
  }

  return (
    <div className="item-form">
      <div className="item-hero">
        {isPizza ? (
          <PizzaArt flavors={(flavors ?? [item.id]).map(itemById)} size={200} eager />
        ) : null}
        <p className="muted">{item.description}</p>
      </div>

      {isPizza && (
        <>
          <fieldset className="field">
            <legend>Tamanho</legend>
            <div className="choice-list">
              {sizes.map((s) => (
                <label key={s.id} className="choice">
                  <input
                    type="radio"
                    name="size"
                    checked={size === s.id}
                    onChange={() => {
                      setSize(s.id)
                      if (s.maxFlavors < 2) setHalf(false)
                    }}
                  />
                  <span className="choice-main">
                    <span>{s.name}</span>
                    <small>{s.detail}</small>
                  </span>
                  <span className="choice-price">{brl(priceOf(settings, item, s.id))}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className="field">
            <legend>Sabores</legend>
            <div className="segmented">
              <label>
                <input type="radio" name="half" checked={!half} onChange={() => setHalf(false)} />
                <span>Inteira</span>
              </label>
              <label className={maxFlavors < 2 ? 'is-disabled' : ''}>
                <input type="radio" name="half" checked={half} disabled={maxFlavors < 2} onChange={() => setHalf(true)} />
                <span>Meio a meio</span>
              </label>
            </div>
            {maxFlavors < 2 && <p className="hint">A broto sai com um sabor só.</p>}
            {half && maxFlavors > 1 && (
              <>
                <label className="select-label" htmlFor="second">
                  Segunda metade
                </label>
                <select id="second" value={second} onChange={(e) => setSecond(e.target.value)} aria-invalid={needsSecond}>
                  <option value="">Escolha o sabor</option>
                  {options.map((o) => (
                    <option key={o.id} value={o.id}>
                      {o.name} · {brl(priceOf(settings, o, size))}
                    </option>
                  ))}
                </select>
                <p className="hint">No meio a meio vale o preço do sabor mais caro.</p>
              </>
            )}
          </fieldset>

          <fieldset className="field">
            <legend>Borda</legend>
            <div className="choice-list">
              {crusts
                .filter((c) => (sweet ? c.id !== 'catupiry' && c.id !== 'cheddar' : c.id !== 'chocolate'))
                .map((c) => (
                  <label key={c.id} className="choice">
                    <input type="radio" name="crust" checked={crust === c.id} onChange={() => setCrust(c.id)} />
                    <span className="choice-main">
                      <span>{c.name}</span>
                    </span>
                    <span className="choice-price">{c.price ? `+ ${brl(c.price)}` : 'Grátis'}</span>
                  </label>
                ))}
            </div>
          </fieldset>
        </>
      )}

      <div className="field">
        <label className="select-label" htmlFor="note">
          Alguma observação?
        </label>
        <textarea
          id="note"
          rows={2}
          maxLength={140}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder={isPizza ? 'Ex.: sem cebola, bem assada' : 'Ex.: bem gelada'}
        />
      </div>

      <div className="add-row">
        <Stepper value={qty} onChange={setQty} label="Quantidade" />
        <button type="button" className="btn btn-primary btn-grow" onClick={add} disabled={needsSecond}>
          <span>{needsSecond ? 'Escolha a segunda metade' : 'Adicionar'}</span>
          {!needsSecond && <span className="tnum">{brl(unit * qty)}</span>}
        </button>
      </div>
    </div>
  )
}
