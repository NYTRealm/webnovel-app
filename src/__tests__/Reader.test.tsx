import { render, screen } from '@testing-library/react'
import Reader from '../components/Reader'

test('renders content', () => {
  render(<Reader content='<p>Hello test</p>' />)
  expect(screen.getByText(/Hello test/i)).toBeInTheDocument()
})
