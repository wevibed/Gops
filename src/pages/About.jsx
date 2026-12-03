import { business } from '../config/business'
import LocationBlock from '../components/LocationBlock'
export default function About() {
  return <><section><div className="sh"><h2>About us</h2></div><div className="box"><p>{business.name} is a Harare CBD shop selling electrical household appliances. This website lets you browse our products, see prices and stock, and send your order to us on WhatsApp.</p><p>Visit the shop to see products in person.</p></div></section><LocationBlock /></>
}
