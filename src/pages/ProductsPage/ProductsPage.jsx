import { useEffect, useState } from 'react'
import ProductList from '../../components/ProductList/ProductList'
import './ProductsPage.css'

function ProductsPage() {
  const [search, setSearch] = useState('')
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function getProducts() {
      setLoading(true)
      setError('')

      let url = 'https://dummyjson.com/products'
      if (search.trim()) {
        url = `https://dummyjson.com/products/search?q=${encodeURIComponent(search.trim())}`
      }

      try {
        const res = await fetch(url)
        const data = await res.json()

        if (!res.ok) {
          throw new Error('Request error')
        }

        setProducts(data.products || [])
      } catch (e) {
        setProducts([])
        setError('Не удалось загрузить товары')
      }

      setLoading(false)
    }

    getProducts()
  }, [search])

  const empty = !loading && !error && products.length === 0

  return (
    <main className="products-page">
      <div className="products-page__container">
        <h1 className="products-page__title">Каталог товаров</h1>

        <div className="products-page__search">
          <input
            className="products-page__input"
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Поиск товаров..."
          />
        </div>

        {loading && <p className="products-page__status">Загрузка</p>}
        {error && <p className="products-page__status products-page__status--error">{error}</p>}
        {empty && (
          <p className="products-page__status products-page__status--empty">
            Товары не найдены
          </p>
        )}

        {!loading && !error && !empty && <ProductList products={products} />}
      </div>
    </main>
  )
}

export default ProductsPage
