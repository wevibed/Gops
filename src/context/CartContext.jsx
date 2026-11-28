import { createContext, useContext, useEffect, useState, useCallback } from 'react'
import { products } from '../data/products'
const Ctx = createContext(null)
export const useCart = () => useContext(Ctx)
export const findProduct = (id) => products.find((p) => p.id === id)
const maxQ = (p) => (p.stockQuantity == null ? 99 : p.stockQuantity)
export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => { try { return JSON.parse(localStorage.getItem('bh_cart')) || {} } catch { return {} } })
  const [msg, setMsg] = useState('')
  useEffect(() => { try { localStorage.setItem('bh_cart', JSON.stringify(cart)) } catch {} }, [cart])
  useEffect(() => { if (!msg) return; const t = setTimeout(() => setMsg(''), 1800); return () => clearTimeout(t) }, [msg])
  const add = useCallback((id, n = 1) => {
    const p = findProduct(id); if (!p) return
    if (p.availability !== 'in_stock') return setMsg('Sorry, that item is out of stock')
    setCart((c) => { const q = (c[id] || 0) + n; if (q > maxQ(p)) { setMsg(`Only ${maxQ(p)} available`); return { ...c, [id]: maxQ(p) } } setMsg('Added to cart'); return { ...c, [id]: q } })
  }, [])
  const setQty = (id, q) => setCart((c) => { const n = { ...c }; if (q <= 0) delete n[id]; else n[id] = Math.min(q, maxQ(findProduct(id))); return n })
  const lines = Object.keys(cart).map((id) => ({ p: findProduct(id), q: cart[id] })).filter((l) => l.p)
  const total = lines.reduce((a, l) => a + (l.p.availability === 'in_stock' ? l.p.price * l.q : 0), 0)
  const count = lines.reduce((a, l) => a + l.q, 0)
  return <Ctx.Provider value={{ lines, total, count, add, setQty, maxQ }}>{children}<div className={'toast' + (msg ? ' show' : '')} role="status">{msg}</div></Ctx.Provider>
}
