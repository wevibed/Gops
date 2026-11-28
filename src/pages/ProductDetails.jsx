import { useState } from 'react'
import { findProduct, useCart } from '../context/CartContext'
import { categories } from '../data/categories'
import { formatCurrency } from '../utils/formatCurrency'
import StockBadge from '../components/StockBadge'
import ProductImage from '../components/ProductImage'
export default function ProductDetails({ id }) {
  const p = findProduct(id), { add, maxQ } = useCart(), [n, setN] = useState(1)
  if (!p) return <div className="empty"><b>Product not found</b><p><a className="btn sm" href="#shop">Back to shop</a></p></div>
  const ok = p.availability === 'in_stock'
  return (
    <>
      <div className="crumb"><a href="#shop">Shop</a> › {categories.find((c) => c.id === p.category)?.name}</div>
      <div className="pd"><ProductImage product={p} className="im big" />
        <div style={{ display: 'grid', gap: 12, alignContent: 'start' }}>
          <h1>{p.name}</h1><div className="price">{formatCurrency(p.price)}</div><StockBadge product={p} />
          <p style={{ color: 'var(--mut)', margin: 0 }}>{p.description}</p>
          <div><small style={{ color: 'var(--mut)' }}>Category</small><br /><b>{categories.find((c) => c.id === p.category)?.name}</b></div>
          {ok ? <><div className="qty"><button aria-label="Decrease quantity" onClick={() => setN(Math.max(1, n - 1))}>−</button><span>{n}</span><button aria-label="Increase quantity" onClick={() => setN(Math.min(maxQ(p), n + 1))}>+</button></div>
            <button className="btn" onClick={() => add(p.id, n)}>Add to cart</button></>
            : <div className="warn">This product is currently out of stock. Please contact the shop for updates.</div>}
        </div></div>
    </>
  )
}
