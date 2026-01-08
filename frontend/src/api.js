export async function getPending(){
  const r = await fetch('/api/pending'); return r.json();
}
export async function provision(payload){
  const r = await fetch('/api/provision',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});
  return r.json();
}
