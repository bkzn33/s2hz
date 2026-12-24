(()=>{if(!SB.url||!SB.key)return;const p=location.pathname,id=p.includes('projets')?'projects':p.includes('equipe')?'team':'home';
const form=document.querySelector('#contact form');if(form)form.addEventListener('submit',()=>{const d=new FormData(form);if(d.get('_honey'))return;
fetch(SB.url+'/rest/v1/messages',{method:'POST',keepalive:true,headers:{apikey:SB.key,'Content-Type':'application/json'},body:JSON.stringify(Object.fromEntries(['nom','telephone','email','message'].map(k=>[k,d.get(k)])))})});
let rows;const T=s=>window.tr?tr(s):s,el=(t,x)=>{const e=document.createElement(t);e.textContent=x||'';return e};
function draw(){if(!rows)return;if(id=='home'){const r=rows[0];['.hero h1','.hero p','main section p'].forEach((q,i)=>document.querySelector(q).textContent=T(r['abc'[i]]));return}
document.querySelector('main .grid').replaceChildren(...rows.map(r=>{const d=el('div');if(id=='team')d.append(el('span',(r.a||'?').slice(0,2).toUpperCase()),el('h2',T(r.a)),el('p',T(r.b)));
else d.append(el('h3',T(r.a)),el('p',r.b),el('strong',r.c?r.c+' DH TTC':''));return d}))}
addEventListener('lang',draw);
fetch(SB.url+'/rest/v1/content?select=data&id=eq.'+id,{headers:{apikey:SB.key}}).then(r=>r.json()).then(j=>{rows=j[0]&&j[0].data;draw()}).catch(()=>{})})();
