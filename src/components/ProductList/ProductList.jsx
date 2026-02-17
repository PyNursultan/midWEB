import ProductCard from '../ProductCard/ProductCard'
import './ProductList.css'

function ProductList({ products }) {
  if (!products.length) {
    return <p className="product-list__empty">No prodcts find</p>
  }

  return (
    <section className="product-list" aria-live="polite">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </section>
  )
}

export default ProductList
