import { useForm } from 'react-hook-form'
import { useAuth } from '../../hooks/useAuth'
const s = { form: { display:'flex',flexDirection:'column',gap:16,width:'100%',maxWidth:400 }, title: { fontSize:24,fontWeight:600,marginBottom:8 }, field: { display:'flex',flexDirection:'column',gap:4 }, input: { padding:'10px 12px',border:'1px solid #ccc',borderRadius:6,fontSize:14 }, button: { padding:'12px',background:'#2563eb',color:'#fff',border:'none',borderRadius:6,fontSize:15,cursor:'pointer' }, error: { background:'#fee2e2',color:'#b91c1c',padding:'10px 12px',borderRadius:6,fontSize:14 }, fieldError: { color:'#b91c1c',fontSize:12 } }
function LoginForm() {
  const { register, handleSubmit, formState: { errors } } = useForm()
  const { loading, error, handleLogin } = useAuth()
  return (
    <form onSubmit={handleSubmit(handleLogin)} noValidate style={s.form}>
      <h1 style={s.title}>Iniciar sesión</h1>
      {error && <div style={s.error}>{error}</div>}
      <div style={s.field}>
        <label htmlFor="email">Email</label>
        <input id="email" type="email" {...register('email', { required: 'El email es requerido', pattern: { value: /^\S+@\S+$/i, message: 'Email inválido' } })} style={s.input} />
        {errors.email && <span style={s.fieldError}>{errors.email.message}</span>}
      </div>
      <div style={s.field}>
        <label htmlFor="password">Contraseña</label>
        <input id="password" type="password" {...register('password', { required: 'La contraseña es requerida' })} style={s.input} />
        {errors.password && <span style={s.fieldError}>{errors.password.message}</span>}
      </div>
      <button type="submit" disabled={loading} style={s.button}>{loading ? 'Cargando...' : 'Ingresar'}</button>
      <p style={{ marginTop:12,fontSize:14,textAlign:'center' }}>¿No tienes cuenta? <a href="/register">Regístrate</a></p>
    </form>
  )
}
export default LoginForm
