import { business as b } from '../config/business'
export default function Footer() {
  return (
    <footer><div className="wrap g">
      <div><h4>{b.name}</h4>Electrical household appliances. Browse the demo catalogue, review prices and prepare an order through WhatsApp.</div>
      <div><h4>Pages</h4><a href="#shop">Shop</a><a href="#about">About</a><a href="#contact">Contact</a></div>
      <div><h4>Visit us</h4>{b.address}<br />{b.phone}<br />{b.hours}</div>
    </div><div className="wrap" style={{ marginTop: 18 }}>© {new Date().getFullYear()} {b.name}. All rights reserved.</div></footer>
  )
}
