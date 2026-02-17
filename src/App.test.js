import { render, screen } from '@testing-library/react'
import App from './App'

test('renders product catalog page heading', () => {
  render(<App />)
  const heading = screen.getByRole('heading', { name: /каталог товаров/i })
  expect(heading).toBeInTheDocument()
})
