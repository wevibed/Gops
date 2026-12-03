import { useCart } from '../context/CartContext'
import { formatCurrency as money } from '../utils/formatCurrency'
import ProductImage from '../components/ProductImage'
export default function Cart() {
  const { lines, total, setQty, maxQ } = useCart()
  if (!lines.length) return <section><div className="sh"><h2>Your cart</h2></div><div className="empty"><b>Your cart is empty</b><p>Browse our products and add what you need.</p><a className="btn" href="#shop">Start shopping</a></div></section>
  const bad = lines.some((l) => l.p.availability !== 'in_stock')
  return (
    <section><div className="sh"><h2>Your cart</h2></div>
      {bad && <div className="warn">Some items are now out of stock and will not be included in your order. Please remove them.</div>}
      <div className="lay"><div>
        {lines.map(({ p, q }) => (
          <div className="ci" key={p.id}><ProductImage product={p} maxWidth="72px" /><div><h3>{p.name}</h3>
            <div>{money(p.price)} each {p.availability !== 'in_stock' && <span className="badge out">Out of stock</span>}</div>
            <div className="r"><div className="qty"><button aria-label="Decrease" onClick={() => setQty(p.id, q - 1)}>−</button><span>{q}</span><button aria-label="Increase" disabled={q >= maxQ(p)} onClick={() => setQty(p.id, q + 1)}>+</button></div>
              <b>{money(p.price * q)}</b><button className="lnk" onClick={() => setQty(p.id, 0)}>Remove</button></div></div></div>))}
        <a href="#shop" className="btn alt sm">Continue shopping</a></div>
        <div className="box"><h3>Order total</h3><div className="tot"><span>Total</span><span>{money(total)}</span></div>
          <p className="note">No payment is taken online. You will send your order to the shop on WhatsApp.</p>
          <a className="btn wa" style={{ width: '100%' }} href="#checkout">Proceed to checkout</a></div></div></section>
  )
}
