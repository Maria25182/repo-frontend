```jsx
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import { MemoryRouter } from 'react-router-dom'
import LoginForm from '../components/auth/LoginForm'

vi.mock('../hooks/useAuth', () => ({ 
  useAuth: () => ({ 
    loading: false, 
    error: null, 
    handleLogin: vi.fn() 
  }) 
}))

describe('LoginForm', () => {
  it('renders email and password inputs', () => {
    render(<MemoryRouter><LoginForm /></MemoryRouter>)
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/contraseña/i)).toBeInTheDocument()
  })

  it('shows validation errors on empty submit', async () => {
    render(<MemoryRouter><LoginForm /></MemoryRouter>)
    fireEvent.click(screen.getByRole('button', { name: /ingresar/i }))
    await waitFor(() => { 
      expect(screen.getByText(/email es requerido/i)).toBeInTheDocument() 
    })
  })

  it('shows password validation error on empty submit', async () => {
    render(<MemoryRouter><LoginForm /></MemoryRouter>)
    fireEvent.click(screen.getByRole('button', { name: /ingresar/i }))
    await waitFor(() => { 
      expect(screen.getByText(/contraseña es requerida/i)).toBeInTheDocument() 
    })
  })

  it('validates invalid email format', async () => {
    render(<MemoryRouter><LoginForm /></MemoryRouter>)
    const emailInput = screen.getByLabelText(/email/i)
    const submitButton = screen.getByRole('button', { name: /ingresar/i })
    
    fireEvent.change(emailInput, { target: { value: 'invalidemail' } })
    fireEvent.click(submitButton)
    
    await waitFor(() => {
      expect(screen.getByText(/formato de email inválido/i)).toBeInTheDocument()
    })
  })

  it('validates password minimum length', async () => {
    render(<MemoryRouter><LoginForm /></MemoryRouter>)
    const emailInput = screen.getByLabelText(/email/i)
    const passwordInput = screen.getByLabelText(/contraseña/i)
    const submitButton = screen.getByRole('button', { name: /ingresar/i })
    
    fireEvent.change(emailInput, { target: { value: 'valid@email.com' } })
    fireEvent.change(passwordInput, { target: { value: '123' } })
    fireEvent.click(submitButton)
    
    await waitFor(() => {
      expect(screen.getByText(/contraseña debe tener al menos 6 caracteres/i)).toBeInTheDocument()
    })
  })

  it('calls handleLogin on valid form submission', async () => {
    const mockHandleLogin = vi.fn()
    vi.mock('../hooks/useAuth', () => ({ 
      useAuth: () => ({ 
        loading: false, 
        error: null, 
        handleLogin: mockHandleLogin 
      }) 
    }))

    render(<MemoryRouter><LoginForm /></MemoryRouter>)
    const emailInput = screen.getByLabelText(/email/i)
    const passwordInput = screen.getByLabelText(/contraseña/i)
    const submitButton = screen.getByRole('button', { name: /ingresar/i })
    
    fireEvent.change(emailInput, { target: { value: 'valid@email.com' } })
    fireEvent.change(passwordInput, { target: { value: 'validpassword123' } })
    fireEvent.click(submitButton)
    
    await waitFor(() => {
      expect(mockHandleLogin).toHaveBeenCalledWith({
        email: 'valid@email.com', 
        password: 'validpassword123'
      })
    })
  })
})
```