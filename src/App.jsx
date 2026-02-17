import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import ProductDetailsPage from './pages/ProductDetailsPage/ProductDetailsPage'
import ProductsPage from './pages/ProductsPage/ProductsPage'
import './App.css'

function App() {
  return (
    <div className="app">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<ProductsPage />} />
          <Route path="/products/:id" element={<ProductDetailsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
