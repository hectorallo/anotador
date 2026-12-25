// Conexion con la base de partidas compartidas. La clave es publica: solo permite llamar a las tres funciones.
const rpc=async(f,b)=>{
  const c=new AbortController(),t=setTimeout(()=>c.abort(),12000);
  try{
    const r=await fetch('https://eeawecqidcvrjowcofyv.supabase.co/rest/v1/rpc/'+f,{method:'POST',signal:c.signal,headers:{apikey:'sb_publishable_equ27RwsL4h_piaHeQofZQ_MAoXNeNa','Content-Type':'application/json'},body:JSON.stringify(b)});
    if(!r.ok)throw Error(r.status);
    return r.status===204?null:await r.json();
  }finally{clearTimeout(t)}
};
