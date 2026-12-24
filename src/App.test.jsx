import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import App from './App'

describe('React App', () => {
  it('renders the application heading', () => {
    render(<App />)

    expect(
      screen.getByRole('heading', { name: 'Get started' })
    ).toBeInTheDocument()
  })

  it('displays the initial counter value', () => {
    render(<App />)

    expect(
      screen.getByRole('button', { name: 'Count is 0' })
    ).toBeInTheDocument()
  })

  it('increments the counter when clicked', () => {
    render(<App />)

    fireEvent.click(
      screen.getByRole('button', { name: 'Count is 0' })
    )

    expect(
      screen.getByRole('button', { name: 'Count is 1' })
    ).toBeInTheDocument()
  })
})
