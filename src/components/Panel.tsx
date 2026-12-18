import { useState } from 'react'
import { ArrowLeft, Plus, RotateCcw, Trash2 } from 'lucide-react'
import { categories, items, sizes, type Coupon } from '../data/menu'
import { brl, dayName, dayTitle, openState, priceOf, useStore, type Settings } from '../lib/store'

type Tab = 'loja' | 'cardapio' | 'entrega' | 'cupons'
const tabs: { id: Tab; name: string }[] = [
  { id: 'loja', name: 'Loja' },
  { id: 'cardapio', name: 'Cardápio' },
  { id: 'entrega', name: 'Entrega' },
  { id: 'cupons', name: 'Cupons' },
]

const num = (v: string) => {
  const n = Number(v.replace(',', '.'))
  return Number.isFinite(n) && n >= 0 ? n : 0
}

function Switch({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <label className="switch">
      <input type="checkbox" role="switch" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <span className="switch-track" aria-hidden="true" />
      <span className="sr-only">{label}</span>
    </label>
  )
}

function Money({ value, onChange, label }: { value: number; onChange: (n: number) => void; label: string }) {
  const fmt = (n: number) => n.toFixed(2).replace('.', ',')
  const [text, setText] = useState(fmt(value))
  const [seen, setSeen] = useState(value)
  if (seen !== value) {
    setSeen(value)
    setText(fmt(value))
  }
  return (
    <span className="money">
      <span aria-hidden="true">R$</span>
      <input
        aria-label={label}
        inputMode="decimal"
        value={text}
        onChange={(e) => setText(e.target.value.replace(/[^\d,.]/g, ''))}
        onBlur={() => {
          const n = num(text)
          onChange(n)
          setText(fmt(n))
        }}
      />
    </span>
  )
}

export function Panel() {
  const { settings, setSettings, resetSettings } = useStore()
  const [tab, setTab] = useState<Tab>('loja')
  const status = openState(settings)
  const set = (fn: (s: Settings) => Settings) => setSettings(fn)

  return (
    <div className="panel-page">
      <header className="panel-head">
        <div className="wrap panel-head-row">
          <a href="#/" className="back">
            <ArrowLeft size={18} /> Ver cardápio
          </a>
          <h1>Painel da pizzaria</h1>
          <span className={`status ${status.open ? 'is-open' : 'is-closed'}`}>{status.open ? 'Aberta' : 'Fechada'}</span>
        </div>
        <nav className="wrap panel-tabs" aria-label="Seções do painel">
          {tabs.map((t) => (
            <button key={t.id} type="button" aria-current={tab === t.id ? 'page' : undefined} onClick={() => setTab(t.id)}>
              {t.name}
            </button>
          ))}
        </nav>
      </header>

      <main className="wrap panel-main">
        <p className="demo-note">
          Demonstração: sem login, e as mudanças ficam salvas só neste navegador. Abra o cardápio em outra aba para ver o efeito.
        </p>

        {tab === 'loja' && (
          <section className="card-block" aria-labelledby="h-loja">
            <h2 id="h-loja">Abrir e fechar</h2>
            <p className="muted">{status.label}</p>
            <div className="segmented segmented-3">
              {(
                [
                  ['auto', 'Seguir horário'],
                  ['open', 'Abrir agora'],
                  ['closed', 'Fechar agora'],
                ] as const
              ).map(([m, label]) => (
                <label key={m}>
                  <input type="radio" name="shopmode" checked={settings.mode === m} onChange={() => set((s) => ({ ...s, mode: m }))} />
                  <span>{label}</span>
                </label>
              ))}
            </div>

            <h3>Horário de funcionamento</h3>
            <ul className="rows">
              {settings.hours.map((h, d) => (
                <li key={d} className="row">
                  <span className="row-name">{dayTitle(d)}</span>
                  <Switch
                    label={`Abre ${dayName(d)}`}
                    checked={!!h}
                    onChange={(on) =>
                      set((s) => ({ ...s, hours: s.hours.map((x, i) => (i === d ? (on ? { open: '18:00', close: '23:00' } : null) : x)) }))
                    }
                  />
                  {h ? (
                    <span className="time-range">
                      <input
                        type="time"
                        aria-label={`Abre ${dayName(d)} às`}
                        value={h.open}
                        onChange={(e) => set((s) => ({ ...s, hours: s.hours.map((x, i) => (i === d && x ? { ...x, open: e.target.value } : x)) }))}
                      />
                      <span aria-hidden="true">até</span>
                      <input
                        type="time"
                        aria-label={`Fecha ${dayName(d)} às`}
                        value={h.close}
                        onChange={(e) => set((s) => ({ ...s, hours: s.hours.map((x, i) => (i === d && x ? { ...x, close: e.target.value } : x)) }))}
                      />
                    </span>
                  ) : (
                    <span className="muted">Fechado</span>
                  )}
                </li>
              ))}
            </ul>

            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => {
                if (confirm('Voltar cardápio, preços, bairros e cupons para o original?')) resetSettings()
              }}
            >
              <RotateCcw size={16} /> Restaurar dados da demonstração
            </button>
          </section>
        )}

        {tab === 'cardapio' &&
          categories.map((c) => (
            <section key={c.id} className="card-block" aria-labelledby={`p-${c.id}`}>
              <h2 id={`p-${c.id}`}>{c.name}</h2>
              <ul className="rows">
                {items
                  .filter((i) => i.category === c.id)
                  .map((i) => {
                    const on = !settings.paused.includes(i.id)
                    return (
                      <li key={i.id} className={`row row-item ${on ? '' : 'is-paused'}`}>
                        <span className="row-name">
                          {i.name}
                          <small className="muted">{on ? 'Disponível' : 'Esgotado'}</small>
                        </span>
                        <span className="row-prices">
                          {i.prices
                            ? sizes.map((s) => (
                                <label key={s.id} className="price-cell">
                                  <small>{s.name}</small>
                                  <Money
                                    label={`Preço ${i.name} ${s.name}`}
                                    value={priceOf(settings, i, s.id)}
                                    onChange={(n) => set((st) => ({ ...st, prices: { ...st.prices, [`${i.id}:${s.id}`]: n } }))}
                                  />
                                </label>
                              ))
                            : (
                                <label className="price-cell">
                                  <small>Preço</small>
                                  <Money
                                    label={`Preço ${i.name}`}
                                    value={priceOf(settings, i)}
                                    onChange={(n) => set((st) => ({ ...st, prices: { ...st.prices, [i.id]: n } }))}
                                  />
                                </label>
                              )}
                        </span>
                        <Switch
                          label={`${i.name} disponível`}
                          checked={on}
                          onChange={(v) =>
                            set((s) => ({ ...s, paused: v ? s.paused.filter((p) => p !== i.id) : [...s.paused, i.id] }))
                          }
                        />
                      </li>
                    )
                  })}
              </ul>
            </section>
          ))}

        {tab === 'entrega' && (
          <section className="card-block" aria-labelledby="h-entrega">
            <h2 id="h-entrega">Bairros atendidos</h2>
            <ul className="rows">
              {settings.neighborhoods.map((n) => (
                <li key={n.id} className="row row-hood">
                  <input
                    className="row-input"
                    aria-label="Nome do bairro"
                    value={n.name}
                    onChange={(e) => set((s) => ({ ...s, neighborhoods: s.neighborhoods.map((x) => (x.id === n.id ? { ...x, name: e.target.value } : x)) }))}
                  />
                  <label className="price-cell">
                    <small>Taxa</small>
                    <Money
                      label={`Taxa ${n.name}`}
                      value={n.fee}
                      onChange={(fee) => set((s) => ({ ...s, neighborhoods: s.neighborhoods.map((x) => (x.id === n.id ? { ...x, fee } : x)) }))}
                    />
                  </label>
                  <label className="price-cell">
                    <small>Tempo (min)</small>
                    <span className="time-range">
                      <input
                        inputMode="numeric"
                        aria-label={`Tempo mínimo ${n.name}`}
                        value={n.minutes[0]}
                        onChange={(e) => set((s) => ({ ...s, neighborhoods: s.neighborhoods.map((x) => (x.id === n.id ? { ...x, minutes: [num(e.target.value), x.minutes[1]] } : x)) }))}
                      />
                      <span aria-hidden="true">–</span>
                      <input
                        inputMode="numeric"
                        aria-label={`Tempo máximo ${n.name}`}
                        value={n.minutes[1]}
                        onChange={(e) => set((s) => ({ ...s, neighborhoods: s.neighborhoods.map((x) => (x.id === n.id ? { ...x, minutes: [x.minutes[0], num(e.target.value)] } : x)) }))}
                      />
                    </span>
                  </label>
                  <button
                    type="button"
                    className="icon-btn"
                    aria-label={`Remover ${n.name}`}
                    onClick={() => set((s) => ({ ...s, neighborhoods: s.neighborhoods.filter((x) => x.id !== n.id) }))}
                  >
                    <Trash2 size={18} />
                  </button>
                </li>
              ))}
            </ul>
            {!settings.neighborhoods.length && <p className="muted">Nenhum bairro. Sem bairros, o cliente só consegue retirar no balcão.</p>}
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() =>
                set((s) => ({ ...s, neighborhoods: [...s.neighborhoods, { id: crypto.randomUUID(), name: 'Novo bairro', fee: 8, minutes: [40, 55] }] }))
              }
            >
              <Plus size={16} /> Adicionar bairro
            </button>
          </section>
        )}

        {tab === 'cupons' && <Coupons />}
      </main>
    </div>
  )
}

function Coupons() {
  const { settings, setSettings } = useStore()
  const [code, setCode] = useState('')
  const [kind, setKind] = useState<Coupon['kind']>('percent')
  const [value, setValue] = useState('10')
  const [min, setMin] = useState('0')
  const [error, setError] = useState('')

  function add() {
    const c = code.trim().toUpperCase().replace(/\s+/g, '')
    if (!c) return setError('Dê um código ao cupom.')
    if (settings.coupons.some((x) => x.code === c)) return setError('Já existe um cupom com esse código.')
    if (num(value) <= 0) return setError('O desconto precisa ser maior que zero.')
    setSettings((s) => ({ ...s, coupons: [...s.coupons, { code: c, kind, value: num(value), minOrder: num(min), active: true }] }))
    setCode('')
    setError('')
  }

  return (
    <section className="card-block" aria-labelledby="h-cupons">
      <h2 id="h-cupons">Cupons</h2>
      <ul className="rows">
        {settings.coupons.map((c) => (
          <li key={c.code} className={`row ${c.active ? '' : 'is-paused'}`}>
            <span className="row-name">
              <code className="code">{c.code}</code>
              <small className="muted">
                {c.kind === 'percent' ? `${c.value}% off` : `${brl(c.value)} off`}
                {c.minOrder ? ` · pedido mínimo ${brl(c.minOrder)}` : ''}
              </small>
            </span>
            <Switch
              label={`Cupom ${c.code} ativo`}
              checked={c.active}
              onChange={(v) => setSettings((s) => ({ ...s, coupons: s.coupons.map((x) => (x.code === c.code ? { ...x, active: v } : x)) }))}
            />
            <button
              type="button"
              className="icon-btn"
              aria-label={`Apagar cupom ${c.code}`}
              onClick={() => setSettings((s) => ({ ...s, coupons: s.coupons.filter((x) => x.code !== c.code) }))}
            >
              <Trash2 size={18} />
            </button>
          </li>
        ))}
      </ul>

      <h3>Novo cupom</h3>
      <div className="coupon-form">
        <label className="field">
          <span className="select-label">Código</span>
          <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="Ex.: SEXTOU" autoCapitalize="characters" />
        </label>
        <label className="field">
          <span className="select-label">Tipo</span>
          <select value={kind} onChange={(e) => setKind(e.target.value as Coupon['kind'])}>
            <option value="percent">Porcentagem</option>
            <option value="fixed">Valor em reais</option>
          </select>
        </label>
        <label className="field">
          <span className="select-label">{kind === 'percent' ? 'Desconto (%)' : 'Desconto (R$)'}</span>
          <input inputMode="decimal" value={value} onChange={(e) => setValue(e.target.value)} />
        </label>
        <label className="field">
          <span className="select-label">Pedido mínimo (R$)</span>
          <input inputMode="decimal" value={min} onChange={(e) => setMin(e.target.value)} />
        </label>
      </div>
      {error && <p className="error">{error}</p>}
      <button type="button" className="btn btn-primary" onClick={add}>
        <Plus size={16} /> Criar cupom
      </button>
    </section>
  )
}
