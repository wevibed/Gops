import { useState } from 'react'
import { products } from '../data/products'
import { categories } from '../data/categories'
import ProductCard from '../components/ProductCard'
import LocationBlock from '../components/LocationBlock'
export default function Home() {
  const [q, setQ] = useState(''), [cat, setCat] = useState('all')
  const go = (e) => { e.preventDefault(); location.hash = `shop?q=${encodeURIComponent(q)}&cat=${cat}` }
  return (
    <>
<<<<<<< HEAD
=======
      <div className="demo-notice"><strong>CLIENT PREVIEW</strong><span>Demo products, prices, stock and contact details are illustrative — replace with verified shop information before launch.</span></div>
>>>>>>> f1be53362563c2d0b1d1129b7a48c921a59300bd
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">HOUSEHOLD ELECTRICAL APPLIANCES</span>
          <h1>Equip your home with the right appliances.</h1>
          <p>Browse a sample range of refrigerators, washing machines, cookers and everyday home appliances. Check prices and prepare an order for WhatsApp.</p>
          <div className="row"><a className="btn" href="#shop">Browse products</a><a className="btn alt" href="#contact">Contact the shop</a></div>
          <small className="hero-demo">Demo storefront for presentation purposes</small>
        </div>
        <div className="hero-photo" role="img" aria-label="Household appliances displayed in a retail showroom" />
      </section>
<<<<<<< HEAD
=======
      <section><div className="sh"><h2>Shop by category</h2><a href="#shop">View all products</a></div>
        <div className="cats">{categories.map((c) => <a className="cat" key={c.id} href={`#shop?cat=${c.id}`}><img src={c.image} alt="" loading="lazy"/><span>{c.name}</span></a>)}</div>
      </section>
      <section><div className="sh"><h2>Featured products</h2><a href="#shop">View all</a></div><div className="grid">{products.filter((p) => p.featured).map((p) => <ProductCard key={p.id} product={p} />)}</div></section>
>>>>>>> f1be53362563c2d0b1d1129b7a48c921a59300bd
      <section><div className="sh"><h2>Find a product</h2></div>
        <form className="box f search-home" onSubmit={go}>
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search appliances…" aria-label="Search products" />
          <select value={cat} onChange={(e) => setCat(e.target.value)} aria-label="Filter by category"><option value="all">All categories</option>{categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select>
          <button className="btn" type="submit">Search products</button>
        </form>
      </section>
<<<<<<< HEAD
      <section><div className="sh"><h2>Shop by category</h2><a href="#shop">View all products</a></div>
        <div className="cats">{categories.map((c) => <a className="cat" key={c.id} href={`#shop?cat=${c.id}`}><img src={c.image} alt="" loading="lazy"/><span>{c.name}</span></a>)}</div>
      </section>
      <section><div className="sh"><h2>Featured products</h2><a href="#shop">View all</a></div><div className="grid">{products.filter((p) => p.featured).map((p) => <ProductCard key={p.id} product={p} />)}</div></section>
=======
>>>>>>> f1be53362563c2d0b1d1129b7a48c921a59300bd
      <section><div className="sh"><h2>Why shop with us?</h2></div><div className="why"><div><b>Browse from anywhere</b><span>Explore a sample catalogue before visiting the shop.</span></div><div><b>Clear product prices</b><span>See illustrative prices before making an enquiry.</span></div><div><b>Harare CBD location</b><span>Find the general business area on the map.</span></div><div><b>Simple ordering</b><span>Build a basket and prepare your order for WhatsApp.</span></div></div></section>
      <LocationBlock />
    </>
  )
}
