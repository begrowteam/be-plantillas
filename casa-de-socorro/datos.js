// Unica puerta a la base de datos. Hoy: demostracion (se guarda en este dispositivo).
// Al conectar la nube solo se cambian estas funciones.
window.BD=(()=>{let mem={};const leer=k=>{try{return JSON.parse(localStorage.getItem(k))||[]}catch{return mem[k]||[]}},poner=(k,x)=>{mem[k]=x;try{localStorage.setItem(k,JSON.stringify(x))}catch{}},K='socorro-reservas',R='socorro-resenas';
return{demo:true,async guardar(r){const n={...r,id:Date.now().toString(36),estado:'nueva',creada:new Date().toISOString()};poner(K,[...leer(K),n]);return n},async listar(){return leer(K)},async estado(id,e){poner(K,leer(K).map(r=>r.id===id?{...r,estado:e}:r))},async resenar(r){poner(R,[...leer(R),r])},async resenas(){return leer(R)}}})();
