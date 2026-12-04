import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import App from './App'

describe('Counter App Testing', () => {

  it('should render counter with initial value 0', () => {
    render(<App />)

    expect(screen.getByTestId('count')).toHaveTextContent('0')
  })

  it('should increment counter', () => {
    render(<App />)

    fireEvent.click(screen.getByText('Increment +'))

    expect(screen.getByTestId('count')).toHaveTextContent('1')
  })

  it('should decrement counter', () => {
    render(<App />)

    fireEvent.click(screen.getByText('Decrement -'))

    expect(screen.getByTestId('count')).toHaveTextContent('-1')
  })

  it('should reset counter', () => {
    render(<App />)

    fireEvent.click(screen.getByText('Increment +'))
    fireEvent.click(screen.getByText('Increment +'))

    fireEvent.click(screen.getByText('Reset'))

    expect(screen.getByTestId('count')).toHaveTextContent('0')
  })

})