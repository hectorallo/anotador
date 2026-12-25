// Valida una palabra con las listas de la carpeta palabras/. Lo usan index.html y ver.html.
const norm=w=>w.normalize('NFC').toLowerCase().replace(/ñ/g,'\u0001').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\u0001/g,'ñ').trim();
const lists={};
// Devuelve {t: mensaje, w: palabra para el enlace a la RAE}
async function buscar(txt){
  const raw=txt.trim().toLowerCase(),w=norm(raw),W=raw.toUpperCase();
  if(!/^[a-zñ]{2,15}$/.test(w))return {t:w?'Escribí una sola palabra, de 2 a 15 letras.':'Escribí una palabra para validarla.'};
  const f=w[0]==='ñ'?'enie':w[0];
  try{
    const t=lists[f]||(lists[f]=await fetch('palabras/'+f+'.txt').then(r=>{if(!r.ok)throw 0;return r.text()}));
    const has=x=>t.includes('\n'+x+'\n'),at=t.indexOf('\n'+w+'\n');
    if(at>=0)return {w:raw,t:at<t.indexOf('\n#\n')?`✓ ${W} vale: está en la lista de la RAE.`:`✓ ${W} vale como plural o variante (lista complementaria).`};
    const sg=[/s$/.test(w)&&w.slice(0,-1),/es$/.test(w)&&w.slice(0,-2),/ces$/.test(w)&&w.slice(0,-3)+'z'].find(x=>x&&x.length>1&&has(x));
    return {w:raw,t:sg?`${W} no aparece, pero ${sg.toUpperCase()} sí. Si es su plural, vale.`:`✗ ${W} no aparece en la lista.`};
  }catch(e){return {w:raw,t:'No pude cargar la lista de palabras. Probá de nuevo o fijate acá:'}}
}
