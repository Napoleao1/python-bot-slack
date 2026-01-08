import { useEffect, useState } from 'react'
import { getPending, provision } from './api'

export default function App(){
  const [items,setItems]=useState([])
  const [loading,setLoading]=useState(false)
  useEffect(()=>{ refresh() },[])
  async function refresh(){
    setLoading(true); setItems(await getPending()); setLoading(false)
  }
  async function handleProvision(it){
    const parsed = {
      full_name: it.summary.split(' - ')[0],
      cpf:"", personal_email:"", birth_date:"", phone:"",
      department:"", leader_immediate:"", role:"", hire_model:"",
      leader_general:"", start_date:"", shirt_size:"", work_model:"",
      address_street:"", address_number:"", address_complement:"",
      address_zip:"", address_district:"", address_city:"", address_state:"",
      company:""
    }
    const res = await provision({ ticket_id: it.ticket_id, parsed, primary_email: it.suggested_email })
    alert(`Criado: ${res.created}\nSenha: ${res.temp_password}`)
    refresh()
  }
  return (
    <div style={{fontFamily:'sans-serif', padding:16}}>
      <h2>Admissões pendentes</h2>
      {loading ? <p>Carregando…</p> : (
        <ul>
          {items.map(it=>(
            <li key={it.ticket_id} style={{margin:'12px 0'}}>
              <b>#{it.ticket_id}</b> — {it.summary} — sugerido: <code>{it.suggested_email}</code>
              <button onClick={()=>handleProvision(it)} style={{marginLeft:8}}>Criar conta</button>
            </li>
          ))}
        </ul>
      )}
      <button onClick={refresh}>Atualizar</button>
    </div>
  )
}
