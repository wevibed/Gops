export default function StockBadge({ product }) {
  return product.availability === 'in_stock' ? <span className="badge in">In stock</span> : <span className="badge out">Out of stock</span>
}
