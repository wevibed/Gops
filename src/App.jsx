import { useEffect, useState } from 'react'
import { CartProvider } from './context/CartContext'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Shop from './pages/Shop'
import ProductDetails from './pages/ProductDetails'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import About from './pages/About'
import Contact from './pages/Contact'
const pages = { home: Home, cart: Cart, checkout: Checkout, about: About, contact: Contact }
export default function App() {
  const [hash, setHash] = useState(location.hash.slice(1) || 'home')
  useEffect(() => { const f = () => { setHash(location.hash.slice(1) || 'home'); window.scrollTo(0, 0) }; addEventListener('hashchange', f); return () => removeEventListener('hashchange', f) }, [])
  const [path, qs = ''] = hash.split('?'), params = new URLSearchParams(qs)
  let view = path, page
  if (path.startsWith('product-')) { page = <ProductDetails key={path} id={path.slice(8)} />; view = 'shop' }
  else if (path === 'shop') page = <Shop key={hash} params={params} />
  else { const C = pages[path] || Home; page = <C />; if (!pages[path]) view = 'home' }
  return <CartProvider><Navbar view={view} /><main className="wrap">{page}</main><Footer /></CartProvider>
}
