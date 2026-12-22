// Monta a página a partir de dados.js.
const $=i=>document.getElementById(i), map=q=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(q);
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}}, set=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
const dir=(a,m='walking')=>'https://www.google.com/maps/dir/?api=1&travelmode='+m+'&origin='+encodeURIComponent(a[0])+'&destination='+encodeURIComponent(a.at(-1))+(a.length>2?'&waypoints='+encodeURIComponent(a.slice(1,-1).join('|')):'');

let swap=get('swap',false);
const ul=a=>'<ul>'+a.map(x=>`<li>${x}</li>`).join('')+'</ul>', box=(t,a)=>a?.length?`<div><h3>${t}</h3>${ul(a)}</div>`:'', L=(q,t)=>`<a href="${map(q)}" target="_blank" rel="noopener">${t}</a>`;
const iso=i=>+i>20?`2026-12-${i}`:`2027-01-${i.padStart(2,'0')}`, n=new Date(), today=`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,'0')}-${String(n.getDate()).padStart(2,'0')}`;
const pic=k=>{const p=IMG[k];return `<figure><img src="${p[0]}" alt="${p[1]}" loading="lazy"><figcaption>${p[1]}. Foto: <a href="${p[4]}" target="_blank" rel="noopener">${p[2]}</a>, ${p[3]}, recortada</figcaption></figure>`};
const draw=()=>{
 $('days').innerHTML=days().map(d=>`<section class="band day" id="dia-${d.i}"><div class="in">
 <div class="top"><div class="num">${d.i}<small>${d.w}</small></div><div><h2>${d.t}</h2><p class="meta">${d.tag?`<b style="color:var(--brick)">${d.tag}.</b> `:''}${d.q}. Dormir: ${d.z}.</p></div></div>
 <div class="pics n${d.im.length}">${d.im.map(pic).join('')}</div>
 <p style="font-size:18px">${d.k}</p>
 ${d.sw?`<div class="sw"><p>Os dias 31/12 e 09/01 são trocáveis. Escolha a ordem:</p><button data-s="0" aria-pressed="${!swap}">Lugano no 31, Verona no 09</button><button data-s="1" aria-pressed="${swap}">Verona no 31, Lugano no 09</button><p class="meta">Verona no 09 pega a liquidação. Verona no 31 sai mais barato, porque o carro já faz a Suíça no dia 09.</p></div>`:''}
 <div class="cols"><div><ol class="tl">${d.h.map(([h,t,o,q])=>`<li><time>${h}</time><div><b>${q?L(q,t):t}</b>${o?`<span>${o}</span>`:''}</div></li>`).join('')}</ol>
 <div class="go">${d.r.map(([t,a,m])=>`<a href="${dir(a,m)}" target="_blank" rel="noopener">Abrir no Maps: ${t}</a>`).join('')}</div></div>
 <div class="side"><div class="at"><h3>Pontos de atenção</h3>${ul(d.a)}</div>${box('Onde comer hoje',d.e.map(([k,s])=>`<b>${L(E[k][2],E[k][1])}</b>: ${s}`))}${box('Noite a dois',d.n)}${box('Se sobrar tempo',d.o)}${d.c?`<div><h3>Compras</h3><p>${d.c}</p></div>`:''}${d.b?`<div class="b"><h3>Plano B</h3><p>${d.b}</p></div>`:''}</div></div></div></section>`).join('');
 document.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{const id=b.closest('section').id;swap=b.dataset.s==='1';set('swap',swap);draw();$(id).scrollIntoView({behavior:'instant'});spy()});
};
draw();
$('nav').innerHTML='<a href="#falta">Falta</a>'+days().map(d=>`<a href="#dia-${d.i}"${iso(d.i)===today?' class="now"':''}>${d.i}<small>${iso(d.i)===today?'hoje':d.w.slice(0,3)}</small></a>`).join('')+'<a href="#compras">Compras</a><a href="#comer">Comer</a><a href="#dicas">Dicas</a><a href="#trilha">Trilha</a>';
const spy=()=>{let c='';for(const a of $('nav').children){const e=document.querySelector(a.hash);if(e&&e.getBoundingClientRect().top<140)c=a}
 for(const a of $('nav').children){const on=a===c;if(on&&!a.classList.contains('on'))$('nav').scrollTo({left:a.offsetLeft-$('nav').clientWidth/2+a.clientWidth/2});a.classList.toggle('on',on)}};
addEventListener('scroll',spy,{passive:true});
const done=get('feito',{});
$('todo').innerHTML=TODO.map(([k,t])=>`<label><input type="checkbox" id="t-${k}"${done[k]?' checked':''}><span>${t}</span></label>`).join('');
$('todo').onchange=e=>{done[e.target.id.slice(2)]=e.target.checked;set('feito',done)};
$('lojas').innerHTML=[...new Set(S.map(s=>s[0]))].map(c=>`<div><h3>${c}</h3>${ul(S.filter(s=>s[0]===c).map(s=>`<b>${L(s[2],s[1])}</b>: ${s[3]}`))}</div>`).join('');
let city='Todas';const eat=()=>{const v=Object.values(E);
 $('fl').innerHTML=['Todas',...new Set(v.map(e=>e[0]))].map(c=>`<button aria-pressed="${c===city}">${c}</button>`).join('');
 $('gr').innerHTML=v.filter(e=>city==='Todas'||e[0]===city).map(e=>`<article><h3>${L(e[2],e[1])}</h3><small>${e[3]}</small><p>${e[4]}</p></article>`).join('')};
$('fl').onclick=e=>{if(e.target.tagName==='BUTTON'){city=e.target.textContent;eat()}};eat();
const go=location.hash.length>1&&document.querySelector(location.hash)||$('dia-'+(+today.slice(8)));
if(go&&(location.hash||today>='2026-12-29'&&today<='2027-01-09'))go.scrollIntoView({behavior:'instant'});
spy();
// O tocador do Spotify só carrega no site publicado; em outros lugares fica o link.
if(location.hostname.endsWith('github.io'))$('tocador').innerHTML='<iframe title="Playlist no Spotify" src="https://open.spotify.com/embed/playlist/5Q6yMhmyn8gyE0vhTDf7xx" width="100%" height="352" style="border:0;border-radius:12px" loading="lazy" allow="encrypted-media; fullscreen"></iframe>';
