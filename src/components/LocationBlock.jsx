import { MapPin, Phone, Clock, MessageCircle } from 'lucide-react'
import { business as b } from '../config/business'
export default function LocationBlock() {
  return (
    <section className="location-section">
      <div className="sh"><h2>Find our shop</h2><span className="demo-tag">AREA PREVIEW</span></div>
      <div className="location-grid">
        <div className="box location-info">
          <b>{b.name}</b>
          <p><MapPin size={16} /> <span>{b.address}</span></p>
          <p><Phone size={16} /> <span>{b.phone}</span></p>
          <p><Clock size={16} /> <span>{b.hours}</span></p>
          <p><MessageCircle size={16} /> <span>WhatsApp: +{b.whatsapp} (demo number)</span></p>
          <a className="btn alt sm" target="_blank" rel="noopener noreferrer" href={b.directionsUrl}>Open Harare CBD map</a>
          <small className="map-disclaimer">This map shows the general Harare CBD area, not the client's exact shop pin. The precise address is still required.</small>
        </div>
        <div className="map-frame">
          <iframe title="Map showing Harare CBD, Zimbabwe" src={b.mapEmbedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
        </div>
      </div>
    </section>
  )
}
