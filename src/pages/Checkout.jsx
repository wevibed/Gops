import { useState } from 'react'
import { useCart } from '../context/CartContext'
import { formatCurrency as money } from '../utils/formatCurrency'
import { business } from '../config/business'
import { buildMessage, buildUrl } from '../utils/whatsappCheckout'
import Cart from './Cart'
export default function Checkout() {
  const { lines, total } = useCart()
  const [f, setF] = useState({ name: '', phone: '', fulfilment: 'Collect from the shop', notes: '' }), [err, setErr] = useState({}), [sent, setSent] = useState(null), [copied, setCopied] = useState(false)
  if (!lines.length) return <Cart />
  const avail = lines.filter((l) => l.p.availability === 'in_stock')
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const submit = (e) => {
    e.preventDefault()
    const er = {}; if (f.name.trim().length < 2) er.name = 'Please enter your full name.'; if (f.phone.replace(/\D/g, '').length < 9) er.phone = 'Please enter a valid phone number.'
    setErr(er); if (Object.keys(er).length || !avail.length) return
    const msg = buildMessage(avail, total, { ...f, name: f.name.trim(), phone: f.phone.trim(), notes: f.notes.trim() }), url = buildUrl(msg)
    window.open(url, '_blank', 'noopener'); setSent({ msg, url })
  }
  const copy = async () => { try { await navigator.clipboard.writeText(sent.msg); setCopied(true) } catch {} }
  return (
    <section><div className="sh"><h2>Checkout</h2></div><div className="lay">
      <form className="box f" onSubmit={submit} noValidate>
        {avail.length < lines.length && <div className="warn">Out-of-stock items are excluded from your order. <a href="#cart" style={{ textDecoration: 'underline' }}>Review cart</a></div>}
        <label htmlFor="nm">Full name</label><input id="nm" autoComplete="name" value={f.name} onChange={set('name')} /><div className="err">{err.name}</div>
        <label htmlFor="ph">Phone number</label><input id="ph" type="tel" inputMode="tel" autoComplete="tel" placeholder="077 000 0000" value={f.phone} onChange={set('phone')} /><div className="err">{err.phone}</div>
        <label htmlFor="fu">Fulfilment</label><select id="fu" value={f.fulfilment} onChange={set('fulfilment')}><option>Collect from the shop</option><option>Request delivery (subject to shop confirmation)</option></select>
        <label htmlFor="nt">Additional instructions (optional)</label><textarea id="nt" rows="3" value={f.notes} onChange={set('notes')} />
        <p className="note"><b>Demo checkout:</b> the WhatsApp number configured for this preview is a placeholder. Replace it with the shop number before testing live orders. Your order is <b>not sent yet</b>. Tapping the button opens WhatsApp with your order typed out. You must press Send in WhatsApp. The shop will then confirm availability and details.</p>
        <button className="btn wa" style={{ width: '100%' }} type="submit">Send order via WhatsApp</button>
        {sent && <div style={{ marginTop: 12 }}><div className="note"><b>Almost done — your order has not been sent yet.</b><br />Press <b>Send</b> in WhatsApp to submit it. If WhatsApp did not open, use the button below or copy the message and send it to +{business.whatsapp}.</div>
          <a className="btn wa sm" target="_blank" rel="noopener noreferrer" href={sent.url}>Open WhatsApp</a> <button type="button" className="btn alt sm" onClick={copy}>{copied ? 'Copied' : 'Copy message'}</button>
          <textarea className="m" readOnly value={sent.msg} style={{ marginTop: 10 }} /></div>}
      </form>
      <div className="box"><h3>Order summary</h3>{avail.map(({ p, q }) => <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', gap: 8, marginTop: 8 }}><span>{q} × {p.name}</span><b>{money(p.price * q)}</b></div>)}<div className="tot"><span>Total</span><span>{money(total)}</span></div></div>
    </div></section>
  )
}
