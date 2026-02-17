import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import './ProductDetailsPage.css'

function ProductDetailsPage() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function getProduct() {
      setLoading(true)
      setError('')

      try {
        const res = await fetch(`https://dummyjson.com/products/${id}`)
        const data = await res.json()

        if (!res.ok) {
          throw new Error('Not found')
        }

        setProduct(data)
      } catch (e) {
        setError('Ошибка загрузки товара')
        setProduct(null)
      }

      setLoading(false)
    }

    getProduct()
  }, [id])

  if (loading) {
    return (
      <main className="product-details-page">
        <div className="product-details-page__container">
          <p className="product-details-page__status">Загрузка товара</p>
        </div>
      </main>
    )
  }

  if (error) {
    return (
      <main className="product-details-page">
        <div className="product-details-page__container">
          <Link className="product-details-page__back" to="/">
            Назад
          </Link>
          <p className="product-details-page__status product-details-page__status--error">
            {error}
          </p>
        </div>
      </main>
    )
  }

  if (!product) {
    return null
  }

  const availabilityStatus =
    product.availabilityStatus || (product.stock > 0 ? 'In Stock' : 'Out of Stock')

  return (
    <main className="product-details-page">
      <div className="product-details-page__container">
        <Link className="product-details-page__back" to="/">
          Назад к каталогу
        </Link>

        <section className="product-details-page__card">
          <div className="product-details-page__media">
            <img className="product-details-page__image" src={product.thumbnail} alt={product.title} />
          </div>

          <div className="product-details-page__content">
            <h1 className="product-details-page__title">{product.title}</h1>
            <p className="product-details-page__description">{product.description}</p>

            <ul className="product-details-page__list">
              <li className="product-details-page__item">
                <span className="product-details-page__label">Price</span>
                <span className="product-details-page__value">${product.price}</span>
              </li>
              <li className="product-details-page__item">
                <span className="product-details-page__label">Discount</span>
                <span className="product-details-page__value">{product.discountPercentage}%</span>
              </li>
              <li className="product-details-page__item">
                <span className="product-details-page__label">Rating</span>
                <span className="product-details-page__value">{product.rating}</span>
              </li>
              <li className="product-details-page__item">
                <span className="product-details-page__label">Stock</span>
                <span className="product-details-page__value">{product.stock}</span>
              </li>
              <li className="product-details-page__item">
                <span className="product-details-page__label">Brand</span>
                <span className="product-details-page__value">{product.brand || '-'}</span>
              </li>
              <li className="product-details-page__item">
                <span className="product-details-page__label">Category</span>
                <span className="product-details-page__value">{product.category}</span>
              </li>
              <li className="product-details-page__item">
                <span className="product-details-page__label">Weight</span>
                <span className="product-details-page__value">{product.weight || '-'} g</span>
              </li>
              <li className="product-details-page__item">
                <span className="product-details-page__label">Availability</span>
                <span className="product-details-page__value">{availabilityStatus}</span>
              </li>
              <li className="product-details-page__item">
                <span className="product-details-page__label">Minimum order</span>
                <span className="product-details-page__value">
                  {product.minimumOrderQuantity || '-'}
                </span>
              </li>
              <li className="product-details-page__item">
                <span className="product-details-page__label">Warranty</span>
                <span className="product-details-page__value">
                  {product.warrantyInformation || '-'}
                </span>
              </li>
            </ul>
          </div>
        </section>
      </div>
    </main>
  )
}

export default ProductDetailsPage
