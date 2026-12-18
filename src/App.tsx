import { useEffect, useState } from 'react'
import { Menu } from './components/Menu'
import { Panel } from './components/Panel'

export default function App() {
  const [hash, setHash] = useState(location.hash)
  useEffect(() => {
    const on = () => {
      setHash(location.hash)
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  const panel = hash.startsWith('#/painel')
  useEffect(() => {
    document.title = panel ? 'Painel · Pizzaria Fornalha' : 'Pizzaria Fornalha · Cardápio e pedidos pelo WhatsApp'
  }, [panel])
  return panel ? <Panel /> : <Menu />
}
