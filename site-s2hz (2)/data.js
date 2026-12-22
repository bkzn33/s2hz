(()=>{if(!SB.url)return;const id=location.pathname.includes('projets')?'projects':'team';
const box=document.querySelector('main .grid');let rows;const T=s=>window.tr?tr(s):s;
const el=(t,x)=>{const e=document.createElement(t);e.textContent=x||'';return e};
function draw(){if(!rows)return;box.replaceChildren(...rows.map(r=>{const d=el('div');
if(id=='team')d.append(el('span',(r.a||'?').slice(0,2).toUpperCase()),el('h2',T(r.a)),el('p',T(r.b)));
else d.append(el('h3',T(r.a)),el('p',r.b),el('strong',r.c?r.c+' DH TTC':''));return d}))}
addEventListener('lang',draw);
fetch(SB.url+'/rest/v1/content?select=data&id=eq.'+id,{headers:{apikey:SB.key}}).then(r=>r.json()).then(j=>{rows=j[0]&&j[0].data;draw()}).catch(()=>{})})();
