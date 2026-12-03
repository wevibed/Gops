import { ShoppingCart, Zap } from 'lucide-react'
import { business } from '../config/business'
import { useCart } from '../context/CartContext'
const links = [['home', 'Home'], ['shop', 'Shop'], ['about', 'About'], ['contact', 'Contact']]
export default function Navbar({ view }) {
  const { count } = useCart()
  return (
    <header><div className="wrap">
      <div className="top">
        <a href="#home" className="logo" aria-label={business.name}><i><Zap size={18} /></i><span>{business.name}</span></a>
        <a href="#cart" className="cartbtn" aria-label={`Cart, ${count} items`}><ShoppingCart size={18} /> Cart <b>{count}</b></a>
      </div>
      <nav aria-label="Main">{links.map(([id, l]) => <a key={id} href={`#${id}`} className={view === id ? 'on' : ''}>{l}</a>)}</nav>
    </div></header>
  )
}
