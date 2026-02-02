import { render, screen } from '@testing-library/react'
import Home from '../../app/page'

test('renders featured series heading', () => {
  render(<Home />)
  expect(screen.getByText(/Featured Series/i)).toBeInTheDocument()
})
