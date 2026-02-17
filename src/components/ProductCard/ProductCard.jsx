import { Link } from 'react-router-dom'
import './ProductCard.css'

function ProductCard({ product }) {
  return (
    <Link className="product-card" to={`/products/${product.id}`}>
      <div className="product-card__media">
        <img className="product-card__thumbnail" src={product.thumbnail} alt={product.title} />
      </div>
      <div className="product-card__content">
        <h2 className="product-card__title">{product.title}</h2>
        <p className="product-card__category">{product.category}</p>
        <p className="product-card__brand">{product.brand || 'Unknown brand'}</p>
        <div className="product-card__meta">
          <span className="product-card__price">${product.price}</span>
          <span className="product-card__rating">rating: {product.rating}</span>
        </div>
      </div>
    </Link>
  )
}

export default ProductCard
