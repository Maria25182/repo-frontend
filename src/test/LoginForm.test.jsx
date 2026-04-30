import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import { MemoryRouter } from 'react-router-dom'
import LoginForm from '../components/auth/LoginForm'
vi.mock('../hooks/useAuth', () => ({ useAuth: () => ({ loading: false, error: null, handleLogin: vi.fn() }) }))
describe('LoginForm', () => {
  it('renders email and password inputs', () => {
    render(<MemoryRouter><LoginForm /></MemoryRouter>)
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/contraseña/i)).toBeInTheDocument()
  })
  it('shows validation errors on empty submit', async () => {
    render(<MemoryRouter><LoginForm /></MemoryRouter>)
    fireEvent.click(screen.getByRole('button', { name: /ingresar/i }))
    await waitFor(() => { expect(screen.getByText(/email es requerido/i)).toBeInTheDocument() })
  })
})
