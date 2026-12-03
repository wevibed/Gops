import { useState } from 'react'
export default function ProductImage({ product, maxWidth, className = 'im' }) {
  const [broken, setBroken] = useState(false)
  return (
    <div className={className} style={{ aspectRatio: '1', maxWidth: maxWidth || 'none', overflow: 'hidden' }}>
      {product.image && !broken
        ? <img src={product.image} alt={product.name} loading="lazy" onError={() => setBroken(true)} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
        : <div className="image-placeholder" role="img" aria-label={`Photograph for ${product.name} not supplied`}><span>Product photo coming soon</span></div>}
    </div>
  )
}
