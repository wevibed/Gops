import { business as b } from '../config/business'
import LocationBlock from '../components/LocationBlock'
export default function Contact() {
  const wa = `https://wa.me/${b.whatsapp}?text=${encodeURIComponent('Hello, I have a question about your products.')}`
  return <><section><div className="sh"><h2>Contact</h2></div><div className="box"><p>Phone: {b.phone}<br />WhatsApp: +{b.whatsapp} (demo number)<br />{b.hours}</p><a className="btn wa sm" target="_blank" rel="noopener noreferrer" href={wa}>Chat on WhatsApp</a></div></section><LocationBlock /></>
}
