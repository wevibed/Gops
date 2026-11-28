import { useMemo, useState } from 'react'
import { products } from '../data/products'
import { categories } from '../data/categories'
import ProductCard from '../components/ProductCard'
const sorts = { pa: (a, b) => a.price - b.price, pd: (a, b) => b.price - a.price, na: (a, b) => a.name.localeCompare(b.name), nz: (a, b) => b.name.localeCompare(a.name) }
export default function Shop({ params }) {
  const [q, setQ] = useState(params.get('q') || ''), [cat, setCat] = useState(params.get('cat') || 'all'), [sort, setSort] = useState('def')
  const list = useMemo(() => {
    const s = q.trim().toLowerCase()
    const l = products.filter((p) => (cat === 'all' || p.category === cat) && `${p.name} ${p.description}`.toLowerCase().includes(s))
    return sorts[sort] ? [...l].sort(sorts[sort]) : l
  }, [q, cat, sort])
  return (
    <section><div className="sh"><h2>Shop</h2></div>
      <div className="tools">
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products…" aria-label="Search products" />
        <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort products"><option value="def">Sort: Featured</option><option value="pa">Price: low to high</option><option value="pd">Price: high to low</option><option value="na">Name: A to Z</option><option value="nz">Name: Z to A</option></select>
      </div>
      <div className="chips">{[{ id: 'all', name: 'All' }, ...categories].map((c) => <button key={c.id} className={'chip' + (cat === c.id ? ' on' : '')} onClick={() => setCat(c.id)}>{c.name}</button>)}</div>
      <div style={{ height: 14 }} />
      {list.length ? <div className="grid">{list.map((p) => <ProductCard key={p.id} product={p} />)}</div>
        : <div className="empty"><b>No products found</b><p>Try a different search or <button className="lnk" style={{ color: 'var(--pri)' }} onClick={() => { setQ(''); setCat('all') }}>clear filters</button>.</p></div>}
    </section>
  )
}
