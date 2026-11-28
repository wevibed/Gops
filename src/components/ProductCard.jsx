import { categories } from '../data/categories'
import { formatCurrency } from '../utils/formatCurrency'
import { useCart } from '../context/CartContext'
import StockBadge from './StockBadge'
import ProductImage from './ProductImage'
export default function ProductCard({ product: p }) {
  const { add } = useCart(), ok = p.availability === 'in_stock'
  return (
    <article className="pc">
      <a href={`#product-${p.id}`} className="im" style={{ padding: 10 }} aria-label={p.name}><ProductImage product={p} className="" /></a>
      <div className="bd">
        <small style={{ color: 'var(--mut)' }}>{categories.find((c) => c.id === p.category)?.name}</small>
        <h3>{p.name}</h3><div className="price">{formatCurrency(p.price)}</div><StockBadge product={p} />
        <div className="acts">
          <a className="btn alt sm" href={`#product-${p.id}`}>View details</a>
          <button className="btn sm" disabled={!ok} onClick={() => add(p.id)}>{ok ? 'Add to cart' : 'Unavailable'}</button>
        </div>
      </div>
    </article>
  )
}
