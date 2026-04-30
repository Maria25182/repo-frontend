import { useEffect, useState } from 'react'
import { userService } from '../services/api'
import { useAuth } from '../hooks/useAuth'
export default function DashboardPage() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const { handleLogout } = useAuth()
  useEffect(() => { userService.getAll().then(({data})=>setUsers(data)).catch(console.error).finally(()=>setLoading(false)) }, [])
  return (
    <div style={{maxWidth:900,margin:'0 auto',padding:32}}>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:24}}>
        <h1 style={{fontSize:22}}>Dashboard</h1>
        <button onClick={handleLogout} style={{padding:'8px 16px',background:'#ef4444',color:'#fff',border:'none',borderRadius:6,cursor:'pointer'}}>Cerrar sesión</button>
      </div>
      {loading ? <p>Cargando...</p> : (
        <table style={{width:'100%',borderCollapse:'collapse',fontSize:14}}>
          <thead><tr style={{borderBottom:'2px solid #e5e7eb'}}><th style={{textAlign:'left',padding:'8px 12px'}}>Nombre</th><th style={{textAlign:'left',padding:'8px 12px'}}>Email</th><th style={{textAlign:'left',padding:'8px 12px'}}>Rol</th></tr></thead>
          <tbody>{users.map((u)=><tr key={u.id} style={{borderBottom:'1px solid #f3f4f6'}}><td style={{padding:'10px 12px'}}>{u.name}</td><td style={{padding:'10px 12px'}}>{u.email}</td><td style={{padding:'10px 12px'}}>{u.role}</td></tr>)}</tbody>
        </table>
      )}
    </div>
  )
}
