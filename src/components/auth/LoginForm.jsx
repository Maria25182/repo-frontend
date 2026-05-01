```jsx
import { useForm } from 'react-hook-form'
import { useAuth } from '../../hooks/useAuth'
import { useState } from 'react'

const s = { 
  form: { 
    display:'flex',
    flexDirection:'column',
    gap:16,
    width:'100%',
    maxWidth:400 
  }, 
  title: { 
    fontSize:24,
    fontWeight:600,
    marginBottom:8 
  }, 
  field: { 
    display:'flex',
    flexDirection:'column',
    gap:4 
  }, 
  input: { 
    padding:'10px 12px',
    border:'1px solid #ccc',
    borderRadius:6,
    fontSize:14 
  }, 
  button: { 
    padding:'12px',
    background:'#2563eb',
    color:'#fff',
    border:'none',
    borderRadius:6,
    fontSize:15,
    cursor:'pointer',
    '&:disabled': {
      opacity: 0.5,
      cursor: 'not-allowed'
    }
  }, 
  error: { 
    background:'#fee2e2',
    color:'#b91c1c',
    padding:'10px 12px',
    borderRadius:6,
    fontSize:14,
    marginBottom: 12
  }, 
  fieldError: { 
    color:'#b91c1c',
    fontSize:12 
  },
  passwordHint: {
    fontSize: 12,
    color: '#6b7280',
    marginTop: 4
  }
}

function LoginForm() {
  const { register, handleSubmit, formState: { errors } } = useForm()
  const { loading, error, handleLogin } = useAuth()
  const [showPasswordHint, setShowPasswordHint] = useState(false)
  const [passwordVisible, setPasswordVisible] = useState(false)

  const handleLoginSubmit = async (data) => {
    try {
      await handleLogin(data)
    } catch (loginError) {
      console.error('Login error:', loginError)
    }
  }

  const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
  const PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/

  const togglePasswordVisibility = () => {
    setPasswordVisible(!passwordVisible)
  }

  return (
    <form 
      onSubmit={handleSubmit(handleLoginSubmit)} 
      noValidate 
      style={s.form}
      aria-labelledby="login-form-title"
    >
      <h1 id="login-form-title" style={s.title}>Iniciar sesión</h1>
      {error && (
        <div 
          style={s.error} 
          role="alert" 
          aria-live="assertive"
        >
          {error}
        </div>
      )}
      
      <div style={s.field}>
        <label 
          htmlFor="email"
          id="email-label"
        >
          Email
        </label>
        <input 
          id="email" 
          type="email" 
          {...register('email', { 
            required: 'El email es requerido', 
            pattern: { 
              value: EMAIL_REGEX, 
              message: 'Email debe ser válido (ejemplo: usuario@dominio.com)' 
            },
            validate: {
              notGeneric: (value) => 
                !['example.com', 'test.com', 'invalid.com'].includes(value.split('@')[1]) 
                || 'Por favor, usa un email real'
            }
          })} 
          style={s.input} 
          aria-labelledby="email-label"
          aria-invalid={errors.email ? 'true' : 'false'}
          aria-describedby={errors.email ? 'email-error' : undefined}
          autoComplete="email"
          required
        />
        {errors.email && (
          <span 
            id="email-error" 
            style={s.fieldError}
            role="alert"
          >
            {errors.email.message}
          </span>
        )}
      </div>
      
      <div style={s.field}>
        <label 
          htmlFor="password"
          id="password-label"
        >
          Contraseña
        </label>
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
          <input 
            id="password" 
            type={passwordVisible ? 'text' : 'password'}
            {...register('password', { 
              required: 'La contraseña es requerida',
              minLength: {
                value: 8,
                message: 'La contraseña debe tener al menos 8 caracteres'
              },
              pattern: {
                value: PASSWORD_REGEX,
                message: 'Contraseña debe contener mayúsculas, minúsculas, número y carácter especial'
              }
            })} 
            style={{
              ...s.input,
              paddingRight: '40px'
            }}
            onFocus={() => setShowPasswordHint(true)}
            onBlur={() => setShowPasswordHint(false)}
            aria-labelledby="password-label"
            aria-invalid={errors.password ? 'true' : 'false'}
            aria-describedby={errors.password ? 'password-error' : undefined}
            autoComplete="current-password"
            required
          />
          <button
            type="button"
            onClick={togglePasswordVisibility}
            style={{
              position: 'absolute', 
              right: '10px',
              background: 'transparent',
              border: 'none',
              cursor: 'pointer'
            }}
            aria-label={passwordVisible ? 'Ocultar contraseña' : 'Mostrar contraseña'}
          >
            {passwordVisible ? '👁️' : '👁️‍🗨️'}
          </button>
        </div>
        {errors.password && (
          <span 
            id="password-error" 
            style={s.fieldError}
            role="alert"
          >
            {errors.password.message}
          </span>
        )}
        {showPasswordHint && (
          <p 
            style={s.passwordHint}
            id="password-hint"
          >
            La contraseña debe:
            <br />
            • Tener al menos 8 caracteres
            • Incluir mayúsculas y minúsculas
            • Contener un número
            • Tener un carácter especial
          </p>
        )}
      </div>
      
      <button 
        type="submit" 
        disabled={loading} 
        style={{
          ...s.button,
          ...(loading ? { opacity: 0.5, cursor: 'not-allowed' } : {})
        }}
        aria-busy={loading}
        aria-label="Iniciar sesión"
      >
        {loading ? 'Cargando...' : 'Ingresar'}
      </button>
      
      <p style={{ marginTop:12,fontSize:14,textAlign:'center' }}>
        ¿No tienes cuenta? <a href="/register" aria-label="Ir a registro">Regístrate</a>
      </p>
    </form>
  )
}

export default LoginForm
```