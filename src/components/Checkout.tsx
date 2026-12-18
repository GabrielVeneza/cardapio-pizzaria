import { useState } from 'react'
import { Bike, Check, Minus, Plus, Store, Tag, Trash2 } from 'lucide-react'
import { crusts, sizes, shop } from '../data/menu'
import { brl, couponDiscount, lineName, lineUnitPrice, openState, useStore, type CartLine } from '../lib/store'

type Pay = 'pix' | 'cartao' | 'dinheiro'
const payLabel: Record<Pay, string> = { pix: 'Pix na entrega', cartao: 'Cartão na entrega', dinheiro: 'Dinheiro' }

function lineDetail(line: CartLine) {
  if (!line.size) return ''
  const s = sizes.find((x) => x.id === line.size)!.name
  const c = crusts.find((x) => x.id === line.crust)
  return c && c.price ? `${s} · ${c.name.toLowerCase()}` : s
}

export function Checkout({ onSent }: { onSent?: () => void }) {
  const { settings, cart, setCart, demoOverride, setDemoOverride } = useStore()
  const [mode, setMode] = useState<'entrega' | 'retirada'>('entrega')
  const [hood, setHood] = useState('')
  const [name, setName] = useState('')
  const [address, setAddress] = useState('')
  const [complement, setComplement] = useState('')
  const [pay, setPay] = useState<Pay>('pix')
  const [change, setChange] = useState('')
  const [couponInput, setCouponInput] = useState('')
  const [couponCode, setCouponCode] = useState('')
  const [couponMsg, setCouponMsg] = useState('')
  const [tried, setTried] = useState(false)
  const [sent, setSent] = useState(false)

  const status = openState(settings)
  const canOrder = status.open || demoOverride
  const subtotal = cart.reduce((s, l) => s + lineUnitPrice(settings, l) * l.qty, 0)
  const coupon = settings.coupons.find((c) => c.code === couponCode)
  const discount = couponDiscount(coupon, subtotal)
  const neighborhood = settings.neighborhoods.find((n) => n.id === hood)
  const fee = mode === 'entrega' ? (neighborhood?.fee ?? 0) : 0
  const total = Math.max(0, subtotal - discount + fee)

  const errors = {
    name: !name.trim() ? 'Diga seu nome para a pizzaria saber de quem é o pedido.' : '',
    hood: mode === 'entrega' && !neighborhood ? 'Escolha o bairro para calcular a entrega.' : '',
    address: mode === 'entrega' && address.trim().length < 5 ? 'Informe rua e número.' : '',
  }
  const hasErrors = Object.values(errors).some(Boolean)

  function applyCoupon() {
    const code = couponInput.trim().toUpperCase()
    const c = settings.coupons.find((x) => x.code === code)
    if (!code) return
    if (!c || !c.active) {
      setCouponCode('')
      setCouponMsg('Cupom não encontrado ou expirado.')
    } else if (subtotal < c.minOrder) {
      setCouponCode(code)
      setCouponMsg(`Vale para pedidos a partir de ${brl(c.minOrder)}.`)
    } else {
      setCouponCode(code)
      setCouponMsg('')
    }
  }

  function qty(key: string, d: number) {
    setCart((c) => c.flatMap((l) => (l.key === key ? (l.qty + d > 0 ? [{ ...l, qty: l.qty + d }] : []) : [l])))
  }

  function send() {
    setTried(true)
    if (hasErrors || !canOrder || !cart.length) return
    const L: string[] = [`*Novo pedido · ${shop.name}*`, '']
    for (const l of cart) {
      const d = lineDetail(l)
      L.push(`${l.qty}x ${lineName(l)}${d ? ` (${d})` : ''} · ${brl(lineUnitPrice(settings, l) * l.qty)}`)
      if (l.note) L.push(`   Obs.: ${l.note}`)
    }
    L.push('', `Subtotal: ${brl(subtotal)}`)
    if (discount) L.push(`Cupom ${couponCode}: -${brl(discount)}`)
    if (mode === 'entrega') L.push(`Entrega (${neighborhood!.name}): ${brl(fee)}`)
    L.push(`*Total: ${brl(total)}*`, '')
    L.push(`Cliente: ${name.trim()}`)
    if (mode === 'entrega') {
      L.push(`Entregar em: ${address.trim()}${complement.trim() ? `, ${complement.trim()}` : ''} · ${neighborhood!.name}`)
    } else {
      L.push('Vou retirar no balcão.')
    }
    L.push(`Pagamento: ${payLabel[pay]}${pay === 'dinheiro' && change.trim() ? ` (troco para R$ ${change.trim()})` : ''}`)
    const url = `https://wa.me/${shop.whatsapp}?text=${encodeURIComponent(L.join('\n'))}`
    window.open(url, '_blank', 'noopener')
    setSent(true)
    onSent?.()
  }

  if (sent) {
    return (
      <div className="sent">
        <span className="sent-icon">
          <Check size={28} strokeWidth={2.5} />
        </span>
        <h3>Pedido pronto no WhatsApp</h3>
        <p className="muted">
          Confira a mensagem e toque em enviar. A pizzaria confirma por lá. Se o WhatsApp não abriu,{' '}
          <button type="button" className="link" onClick={() => setSent(false)}>
            volte e tente de novo
          </button>
          .
        </p>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => {
            setCart(() => [])
            setSent(false)
          }}
        >
          Começar um pedido novo
        </button>
      </div>
    )
  }

  if (!cart.length) {
    return (
      <div className="empty">
        <p className="empty-title">Sua sacola está vazia</p>
        <p className="muted">Escolha uma pizza no cardápio para começar.</p>
      </div>
    )
  }

  const err = (k: keyof typeof errors) =>
    tried && errors[k] ? (
      <p className="error" id={`err-${k}`}>
        {errors[k]}
      </p>
    ) : null

  return (
    <div className="checkout">
      <ul className="lines">
        {cart.map((l) => (
          <li key={l.key} className="line">
            <div className="line-text">
              <span className="line-name">{lineName(l)}</span>
              {lineDetail(l) && <small className="muted">{lineDetail(l)}</small>}
              {l.note && <small className="muted">Obs.: {l.note}</small>}
              <span className="line-price tnum">{brl(lineUnitPrice(settings, l) * l.qty)}</span>
            </div>
            <div className="stepper stepper-sm" role="group" aria-label={`Quantidade de ${lineName(l)}`}>
              <button type="button" onClick={() => qty(l.key, -1)} aria-label={l.qty === 1 ? 'Remover' : 'Diminuir'}>
                {l.qty === 1 ? <Trash2 size={16} /> : <Minus size={16} />}
              </button>
              <output>{l.qty}</output>
              <button type="button" onClick={() => qty(l.key, 1)} aria-label="Aumentar">
                <Plus size={16} />
              </button>
            </div>
          </li>
        ))}
      </ul>

      <fieldset className="field">
        <legend>Como quer receber?</legend>
        <div className="segmented">
          <label>
            <input type="radio" name="mode" checked={mode === 'entrega'} onChange={() => setMode('entrega')} />
            <span>
              <Bike size={18} /> Entrega
            </span>
          </label>
          <label>
            <input type="radio" name="mode" checked={mode === 'retirada'} onChange={() => setMode('retirada')} />
            <span>
              <Store size={18} /> Retirar
            </span>
          </label>
        </div>
        {mode === 'retirada' && (
          <p className="hint">
            Pronto em {shop.pickupMinutes[0]}–{shop.pickupMinutes[1]} min · {shop.address}
          </p>
        )}
      </fieldset>

      <div className="field">
        <label className="select-label" htmlFor="name">
          Seu nome
        </label>
        <input id="name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" aria-invalid={tried && !!errors.name} aria-describedby="err-name" />
        {err('name')}
      </div>

      {mode === 'entrega' && (
        <>
          <div className="field">
            <label className="select-label" htmlFor="hood">
              Bairro
            </label>
            <select id="hood" value={hood} onChange={(e) => setHood(e.target.value)} aria-invalid={tried && !!errors.hood} aria-describedby="err-hood">
              <option value="">Escolha o bairro</option>
              {settings.neighborhoods.map((n) => (
                <option key={n.id} value={n.id}>
                  {n.name} · {brl(n.fee)} · {n.minutes[0]}–{n.minutes[1]} min
                </option>
              ))}
            </select>
            {err('hood')}
            <p className="hint">Não achou seu bairro? Por enquanto não entregamos aí, mas dá para retirar.</p>
          </div>
          <div className="field">
            <label className="select-label" htmlFor="address">
              Rua e número
            </label>
            <input id="address" value={address} onChange={(e) => setAddress(e.target.value)} autoComplete="street-address" aria-invalid={tried && !!errors.address} aria-describedby="err-address" />
            {err('address')}
          </div>
          <div className="field">
            <label className="select-label" htmlFor="complement">
              Complemento ou referência <span className="muted">(opcional)</span>
            </label>
            <input id="complement" value={complement} onChange={(e) => setComplement(e.target.value)} placeholder="Ex.: apto 302, portão azul" />
          </div>
        </>
      )}

      <fieldset className="field">
        <legend>Pagamento</legend>
        <div className="choice-list">
          {(Object.keys(payLabel) as Pay[]).map((p) => (
            <label key={p} className="choice">
              <input type="radio" name="pay" checked={pay === p} onChange={() => setPay(p)} />
              <span className="choice-main">
                <span>{payLabel[p]}</span>
              </span>
            </label>
          ))}
        </div>
        {pay === 'dinheiro' && (
          <div className="inline-field">
            <label htmlFor="change">Troco para</label>
            <input id="change" inputMode="numeric" value={change} onChange={(e) => setChange(e.target.value.replace(/[^\d,]/g, ''))} placeholder="R$ 100" />
          </div>
        )}
      </fieldset>

      <div className="field">
        <label className="select-label" htmlFor="coupon">
          Cupom de desconto
        </label>
        <div className="coupon-row">
          <input
            id="coupon"
            value={couponInput}
            onChange={(e) => setCouponInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && applyCoupon()}
            placeholder="Ex.: PRIMEIRA10"
            autoCapitalize="characters"
          />
          <button type="button" className="btn btn-secondary" onClick={applyCoupon}>
            Aplicar
          </button>
        </div>
        {couponMsg && <p className="error">{couponMsg}</p>}
        {discount > 0 && (
          <p className="ok">
            <Tag size={14} /> {couponCode} aplicado
          </p>
        )}
      </div>

      <dl className="totals tnum">
        <div>
          <dt>Subtotal</dt>
          <dd>{brl(subtotal)}</dd>
        </div>
        {discount > 0 && (
          <div className="discount">
            <dt>Desconto</dt>
            <dd>-{brl(discount)}</dd>
          </div>
        )}
        <div>
          <dt>Entrega</dt>
          <dd>{mode === 'retirada' ? 'Grátis' : neighborhood ? brl(fee) : 'Escolha o bairro'}</dd>
        </div>
        <div className="total">
          <dt>Total</dt>
          <dd>{brl(total)}</dd>
        </div>
      </dl>

      {!canOrder ? (
        <div className="closed-box">
          <p>
            <strong>{status.label}.</strong> Os pedidos voltam quando a loja abrir.
          </p>
          <button type="button" className="link" onClick={() => setDemoOverride(true)}>
            É só um teste? Enviar mesmo assim (demonstração)
          </button>
        </div>
      ) : (
        <button type="button" className="btn btn-whatsapp btn-block" onClick={send}>
          <WhatsAppIcon /> Enviar pedido pelo WhatsApp
        </button>
      )}
      {tried && hasErrors && <p className="error center">Falta preencher algumas informações acima.</p>}
    </div>
  )
}

export function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="currentColor">
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.23 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.32l-.34-.2-3.57.94.95-3.48-.22-.36a9.4 9.4 0 0 1-1.44-5.02c0-5.2 4.24-9.44 9.45-9.44a9.38 9.38 0 0 1 9.43 9.45c0 5.21-4.24 9.44-9.45 9.44m8.04-17.48A11.3 11.3 0 0 0 12.05.7C5.78.7.68 5.8.68 12.07c0 2 .52 3.96 1.52 5.68L.58 23.7l6.08-1.6a11.36 11.36 0 0 0 5.43 1.39h.01c6.27 0 11.37-5.1 11.37-11.37a11.3 11.3 0 0 0-3.38-8.1" />
    </svg>
  )
}
