import { useForm } from 'react-hook-form'
import { useAuth } from '../../hooks/useAuth'
const s = { form:{display:'flex',flexDirection:'column',gap:16,width:'100%',maxWidth:400}, title:{fontSize:24,fontWeight:600,marginBottom:8}, field:{display:'flex',flexDirection:'column',gap:4}, input:{padding:'10px 12px',border:'1px solid #ccc',borderRadius:6,fontSize:14}, button:{padding:'12px',background:'#16a34a',color:'#fff',border:'none',borderRadius:6,fontSize:15,cursor:'pointer'}, error:{background:'#fee2e2',color:'#b91c1c',padding:'10px 12px',borderRadius:6,fontSize:14}, fieldError:{color:'#b91c1c',fontSize:12} }
function RegisterForm() {
  const { register, handleSubmit, watch, formState: { errors } } = useForm()
  const { loading, error, handleRegister } = useAuth()
  const password = watch('password')
  return (
    <form onSubmit={handleSubmit(handleRegister)} noValidate style={s.form}>
      <h1 style={s.title}>Crear cuenta</h1>
      {error && <div style={s.error}>{error}</div>}
      <div style={s.field}><label>Nombre</label><input {...register('name',{required:'El nombre es requerido'})} style={s.input}/>{errors.name&&<span style={s.fieldError}>{errors.name.message}</span>}</div>
      <div style={s.field}><label>Email</label><input type="email" {...register('email',{required:'El email es requerido',pattern:{value:/^\S+@\S+$/i,message:'Email inválido'}})} style={s.input}/>{errors.email&&<span style={s.fieldError}>{errors.email.message}</span>}</div>
      <div style={s.field}><label>Contraseña</label><input type="password" {...register('password',{required:'La contraseña es requerida',minLength:{value:8,message:'Mínimo 8 caracteres'}})} style={s.input}/>{errors.password&&<span style={s.fieldError}>{errors.password.message}</span>}</div>
      <div style={s.field}><label>Confirmar contraseña</label><input type="password" {...register('confirmPassword',{required:'Confirma tu contraseña',validate:(v)=>v===password||'Las contraseñas no coinciden'})} style={s.input}/>{errors.confirmPassword&&<span style={s.fieldError}>{errors.confirmPassword.message}</span>}</div>
      <button type="submit" disabled={loading} style={s.button}>{loading?'Registrando...':'Crear cuenta'}</button>
    </form>
  )
}
export default RegisterForm
