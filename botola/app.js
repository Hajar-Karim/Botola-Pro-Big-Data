const T={"Raja Casablanca":["Raja Casablanca","RCA","#0c9b45","raja-casablanca"],"Wydad":["Wydad AC","WAC","#d3202f","wydad-ac"],"FAR Rabat":["AS FAR","FAR","#2f7d4f","as-far"],"Berkane":["RS Berkane","RSB","#f28c00","rs-berkane"],"FUS Rabat":["FUS Rabat","FUS","#5b6ee1","fus-rabat"],"Hassania Agadir":["Hassania Agadir","HUSA","#2b8be0","hassania-agadir"],"IR Tanger":["IR Tanger","IRT","#3aa0d8","ir-tanger"],"Moghreb Tetouan":["Moghreb Tétouan","MAT","#8a5cc2","moghreb-tetouan"],"Mouloudia Oujda":["Mouloudia Oujda","MCO","#c2410c","mouloudia-oujda"],"Olympique Khouribga":["OC Khouribga","OCK","#b8a000","olympique-khouribga"],"Olympique de Safi":["OC Safi","OCS","#d9a400","olympique-safi"],"Raja Beni Mellal":["Raja Beni Mellal","RBM","#2e9e6b","raja-beni-mellal"],"Rapide Oued Zem":["Rapide Oued Zem","ROZ","#e07a3f","rapide-oued-zem"],"Renaissance Zemamra":["RS Zemamra","RSZ","#7a8b99","renaissance-zemamra"],"Youssoufia Berrechid":["Youssoufia Berrechid","YB","#c2527a","youssoufia-berrechid"],"Difaa El Jadidi":["Difaa El Jadidi","DHJ","#3f9c9c","difaa-el-jadidi"]};
const $=s=>document.querySelector(s),EXT=['png','svg','webp','jpg'];
const ls=(k,v)=>{try{return v===undefined?localStorage.getItem(k):v===null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){return null}};
const crest=k=>{const [,s,c]=T[k];return 'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 120"><path d="M8 8h84v56c0 30-30 46-42 52C38 110 8 94 8 64z" fill="${c}" stroke="#fff" stroke-width="4"/><text x="50" y="68" font-size="${s.length>3?24:30}" font-weight="800" text-anchor="middle" fill="#fff" font-family="Arial">${s}</text></svg>`)};
const L=k=>`<img class="lg" alt="${T[k][0]}" data-k="${k}" data-e="0" src="${ls('logo:'+k)||'logos/'+T[k][3]+'.png'}" onerror="lgErr(this)">`;
function lgErr(i){const k=i.dataset.k,e=+i.dataset.e+1;if(ls('logo:'+k)||e>=EXT.length){i.onerror=null;i.src=crest(k)}else{i.dataset.e=e;i.src='logos/'+T[k][3]+'.'+EXT[e]}}
const N=k=>T[k][0];
// ---- calculs
function build(){const S={};for(const k in T)S[k]={k,p:0,w:0,d:0,l:0,gf:0,ga:0,form:[],pts:[0],ms:[]};
 MATCHES.forEach(m=>{const h=S[m.h],a=S[m.a];h.gf+=m.hg;h.ga+=m.ag;a.gf+=m.ag;a.ga+=m.hg;const r=m.hg>m.ag?'wl':m.hg<m.ag?'lw':'dd';
 [[h,r[0]],[a,r[1]]].forEach(([s,x])=>{s[x]++;s.p++;s.form.push(x);s.pts.push(s.pts.at(-1)+(x=='w'?3:x=='d'?1:0));s.ms.push(m)})});
 return Object.values(S).map(s=>({...s,pt:s.w*3+s.d,gd:s.gf-s.ga}))}
const S=build().sort((a,b)=>b.pt-a.pt||b.gd-a.gd||b.gf-a.gf),R={};S.forEach((s,i)=>R[s.k]=i+1);const byK=Object.fromEntries(S.map(s=>[s.k,s]));
const goals=MATCHES.reduce((a,m)=>a+m.hg+m.ag,0),dots=f=>f.slice(-5).map(x=>`<i class="dot ${x}"></i>`).join('');
// ---- accueil
const cnt=(el,v,dec=0)=>{let t0;const f=t=>{t0??=t;const p=Math.min((t-t0)/1200,1);el.textContent=(v*p).toFixed(dec);p<1&&requestAnimationFrame(f)};requestAnimationFrame(f)};
$('#lead').innerHTML=`<span>En tête :</span>${L(S[0].k)}<b data-t="${S[0].k}" style="cursor:pointer">${N(S[0].k)}</b><span>${S[0].pt} pts</span>`;
$('#kpi').innerHTML=[[MATCHES.length,'matchs',0],[goals,'buts',0],[goals/MATCHES.length,'buts par match',2],[16,'équipes',0]].map(([v,l,d])=>`<div class="k"><div class="num" data-v="${v}" data-d="${d}">0</div><small>${l}</small></div>`).join('');
document.querySelectorAll('.k .num').forEach(e=>cnt(e,+e.dataset.v,+e.dataset.d));
$('#strip').innerHTML=S.map(s=>`<span data-t="${s.k}" title="${N(s.k)}">${L(s.k)}</span>`).join('');
// ---- classement
let sk='pt',sd=-1;const cols=[['pt','Pts'],['p','J'],['w','G'],['d','N'],['l','P'],['gf','BP'],['ga','BC'],['gd','Diff']];
function table(){const rows=[...S].sort((a,b)=>sd*((a[sk]-b[sk])||(a.pt-b.pt)||(a.gd-b.gd)));
 $('#tbl').innerHTML=`<tr><th>#</th><th style="text-align:left">Équipe</th>${cols.map(c=>`<th data-s="${c[0]}">${c[1]}${c[0]==sk?(sd<0?' ▼':' ▲'):''}</th>`).join('')}<th>Forme</th></tr>`+rows.map(s=>`<tr class="${R[s.k]<=3?'z1':R[s.k]>14?'z3':''}"><td class="rk">${R[s.k]}</td><td class="n" data-t="${s.k}">${L(s.k)}${N(s.k)}</td>${cols.map(c=>`<td class="${c[0]=='pt'?'pt':''}">${c[0]=='gd'&&s.gd>0?'+':''}${s[c[0]]}</td>`).join('')}<td>${dots(s.form)}</td></tr>`).join('')}
$('#tbl').onclick=e=>{const h=e.target.closest('th[data-s]');if(h){sd=sk==h.dataset.s?-sd:-1;sk=h.dataset.s;table()}};
// ---- équipes
function grid(){$('#grid').innerHTML=S.map(s=>`<div class="card" data-t="${s.k}" data-drop="${s.k}">${L(s.k)}<button class="up" data-up="${s.k}">Logo</button><h3>${N(s.k)}</h3><p>${R[s.k]}e · ${s.pt} pts · ${s.w}G ${s.d}N ${s.l}P</p></div>`).join('')}
$('#grid').addEventListener('mousemove',e=>{const c=e.target.closest('.card');if(!c)return;const r=c.getBoundingClientRect();c.style.transform=`rotateY(${((e.clientX-r.left)/r.width-.5)*14}deg) rotateX(${-((e.clientY-r.top)/r.height-.5)*14}deg)`});
$('#grid').addEventListener('mouseout',e=>{const c=e.target.closest('.card');if(c)c.style.transform=''});
let upK;const setLogo=(k,f)=>{if(!f||!f.type.startsWith('image/'))return;const im=new Image,u=URL.createObjectURL(f);im.onload=()=>{const c=document.createElement('canvas'),r=Math.min(1,320/Math.max(im.width,im.height));c.width=im.width*r;c.height=im.height*r;c.getContext('2d').drawImage(im,0,0,c.width,c.height);ls('logo:'+k,c.toDataURL('image/png'));renderAll()};im.src=u};
document.addEventListener('click',e=>{const u=e.target.closest('[data-up]');if(u){e.stopPropagation();upK=u.dataset.up;$('#file').click()}});
$('#file').onchange=e=>{setLogo(upK,e.target.files[0]);e.target.value=''};
document.addEventListener('dragover',e=>{const c=e.target.closest('[data-drop]');if(c){e.preventDefault();c.classList.add('over')}});
document.addEventListener('dragleave',e=>e.target.closest?.('[data-drop]')?.classList.remove('over'));
document.addEventListener('drop',e=>{const c=e.target.closest('[data-drop]');if(c){e.preventDefault();setLogo(c.dataset.drop,e.dataTransfer.files[0])}});
$('#reset').onclick=()=>{for(const k in T)ls('logo:'+k,null);renderAll()};
// ---- matchs
const mrow=m=>`<div class="m"><span class="d">${m.d} ${m.t}</span><span class="th" data-t="${m.h}">${N(m.h)}${L(m.h)}</span><b class="sc">${m.hg}–${m.ag}</b><span data-t="${m.a}">${L(m.a)}${N(m.a)}</span></div>`;
const opts='<option value="">Toutes les équipes</option>'+S.map(s=>`<option value="${s.k}">${N(s.k)}</option>`).join('');$('#fT').innerHTML=opts;
function list(){const t=$('#fT').value,r=$('#fR').value;const a=MATCHES.filter(m=>(!t||m.h==t||m.a==t)&&(!r||(r=='v'&&m.hg>m.ag)||(r=='n'&&m.hg==m.ag)||(r=='e'&&m.hg<m.ag)||(r=='g'&&m.hg+m.ag>=4)));
 $('#list').innerHTML=`<p class="hint">${a.length} match(s)</p>`+a.map(mrow).join('')}
$('#fT').onchange=$('#fR').onchange=list;
// ---- comparateur
$('#cA').innerHTML=S.map(s=>`<option value="${s.k}">${N(s.k)}</option>`).join('');$('#cB').innerHTML=$('#cA').innerHTML;$('#cB').selectedIndex=1;
function cmp(){const a=byK[$('#cA').value],b=byK[$('#cB').value];const st=[['Points','pt'],['Victoires','w'],['Nuls','d'],['Défaites','l'],['Buts marqués','gf'],['Buts encaissés','ga']];
 const ha=MATCHES.filter(m=>(m.h==a.k&&m.a==b.k)||(m.h==b.k&&m.a==a.k));
 $('#cmp').innerHTML=`<div class="pan"><div class="row"><div style="text-align:right">${L(a.k)} <b>${N(a.k)}</b></div><b></b><div><b>${N(b.k)}</b> ${L(b.k)}</div></div>`+st.map(([l,f])=>{const x=a[f],y=b[f],t=(x+y)||1;return `<div class="row"><div class="b l"><i style="width:${x/t*100}%;background:${T[a.k][2]}"></i></div><b>${x} · ${l} · ${y}</b><div class="b"><i style="width:${y/t*100}%;background:${T[b.k][2]}"></i></div></div>`}).join('')+`</div><h3 style="font-family:'Bebas Neue';font-size:28px">Confrontations directes</h3>`+(ha.map(mrow).join('')||'<p class="hint">Pas de confrontation directe dans ce fichier.</p>')}
$('#cA').onchange=$('#cB').onchange=cmp;
// ---- stats
function stats(){const hw=MATCHES.filter(m=>m.hg>m.ag).length,dr=MATCHES.filter(m=>m.hg==m.ag).length,aw=MATCHES.length-hw-dr,P=x=>x/MATCHES.length*360;
 const bars=(arr,f,c='')=>{const mx=Math.max(...arr.map(s=>s[f]))||1;return arr.map(s=>`<div class="hb"><span>${N(s.k)}</span><i class="${c}" style="width:${s[f]/mx*100}%"></i><b>${s[f]}</b></div>`).join('')};
 const big=[...MATCHES].sort((a,b)=>Math.abs(b.hg-b.ag)-Math.abs(a.hg-a.ag)||b.hg+b.ag-a.hg-a.ag).slice(0,3),top=[...MATCHES].sort((a,b)=>b.hg+b.ag-a.hg-a.ag).slice(0,3);
 $('#st').innerHTML=`<div class="gp"><div class="pan"><h3>Meilleures attaques</h3>${bars([...S].sort((a,b)=>b.gf-a.gf),'gf')}</div><div class="pan"><h3>Buts encaissés</h3>${bars([...S].sort((a,b)=>a.ga-b.ga),'ga','r')}</div>
 <div class="pan"><h3>Résultats</h3><div class="donut" style="background:conic-gradient(var(--gold) 0 ${P(hw)}deg,#9aa5a0 ${P(hw)}deg ${P(hw+dr)}deg,var(--red) ${P(hw+dr)}deg 360deg)"></div><p class="hint" style="text-align:center">Domicile ${hw} · Nuls ${dr} · Extérieur ${aw}</p></div>
 <div class="pan"><h3>Records</h3><p class="hint">Plus larges victoires</p>${big.map(mrow).join('')}<p class="hint">Matchs les plus riches en buts</p>${top.map(mrow).join('')}</div></div>`}
// ---- fiche équipe
const dlg=$('#dlg');document.addEventListener('click',e=>{const t=e.target.closest('[data-t]');if(t&&!e.target.closest('[data-up]'))open(t.dataset.t);if(e.target==dlg||e.target.closest('.x'))dlg.close()});
function open(k){const s=byK[k],W=520,H=120,mx=Math.max(...s.pts,1),pl=s.pts.map((v,i)=>`${i/(s.pts.length-1||1)*W},${H-v/mx*(H-10)}`).join(' ');
 dlg.innerHTML=`<button class="x">×</button><h2 style="font-size:46px;border:0">${L(k)} ${N(k)}</h2><p class="hint">${R[k]}e du classement</p><div class="tiles">${[['pt','Pts'],['p','J'],['w','G'],['d','N'],['l','P'],['gf','BP'],['ga','BC']].map(([f,l])=>`<div class="k"><div class="num">${s[f]}</div><small>${l}</small></div>`).join('')}</div><div>Forme ${dots(s.form)}</div><h3 style="font-family:'Bebas Neue';font-size:24px;margin:14px 0 4px">Points cumulés</h3><svg viewBox="0 0 ${W} ${H}" width="100%"><polyline points="${pl}" fill="none" stroke="${T[k][2]}" stroke-width="3"/></svg>${s.ms.map(mrow).join('')}`;dlg.showModal()}
function renderAll(){table();grid();list();cmp();stats();$('#lead').innerHTML=$('#lead').innerHTML;document.querySelectorAll('#strip,#lead').forEach(e=>{});$('#strip').innerHTML=S.map(s=>`<span data-t="${s.k}" title="${N(s.k)}">${L(s.k)}</span>`).join('');$('#lead').innerHTML=`<span>En tête :</span>${L(S[0].k)}<b data-t="${S[0].k}" style="cursor:pointer">${N(S[0].k)}</b><span>${S[0].pt} pts</span>`}
renderAll();
