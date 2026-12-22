// Monta a página a partir de dados.js.
const $=i=>document.getElementById(i), map=q=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(q);
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}}, set=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
const dir=(a,m='walking')=>'https://www.google.com/maps/dir/?api=1&travelmode='+m+'&origin='+encodeURIComponent(a[0])+'&destination='+encodeURIComponent(a.at(-1))+(a.length>2?'&waypoints='+encodeURIComponent(a.slice(1,-1).join('|')):'');

let swap=get('swap',false);
const ul=a=>'<ul>'+a.map(x=>`<li>${x}</li>`).join('')+'</ul>', box=(t,a)=>a?.length?`<div><h3>${t}</h3>${ul(a)}</div>`:'', L=(q,t)=>`<a href="${map(q)}" target="_blank" rel="noopener">${t}</a>`;
const iso=i=>+i>20?`2026-12-${i}`:`2027-01-${i.padStart(2,'0')}`;
// "Hoje" segue o relógio da Itália, não o do aparelho.
const hoje=()=>new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Rome',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
const hora=(tz,d=new Date())=>new Intl.DateTimeFormat('pt-BR',{timeZone:tz,hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(d);
let today=hoje();
const pic=k=>{const p=IMG[k];return `<figure><img src="${p[0]}" alt="${p[1]}" loading="lazy"><figcaption>${p[1]}. Foto: <a href="${p[4]}" target="_blank" rel="noopener">${p[2]}</a>, ${p[3]}, recortada</figcaption></figure>`};
const draw=()=>{
 $('days').innerHTML=days().map(d=>`<section class="day" id="dia-${d.i}" style="${cores(d.tm)}">
 <header class="cab"><div class="in"><div class="top"><div class="num">${d.i}<small>${d.w}</small></div><div><h2>${d.t}</h2><p class="meta">${d.tag?`<b>${d.tag}.</b> `:''}${d.q}. Dormir: ${d.z}.</p></div></div>${desenho(d.tm)}<div class="wx" data-dia="${d.i}"></div></div></header>
 <div class="band"><div class="in">
 <div class="pics n${d.im.length}">${d.im.map(pic).join('')}</div>
 <p style="font-size:18px">${d.k}</p>
 ${d.sw?`<div class="sw"><p>Os dias 31/12 e 09/01 são trocáveis. Escolha a ordem:</p><button data-s="0" aria-pressed="${!swap}">Lugano no 31, Verona no 09</button><button data-s="1" aria-pressed="${swap}">Verona no 31, Lugano no 09</button><p class="meta">Verona no 09 pega a liquidação. Verona no 31 sai mais barato, porque o carro já faz a Suíça no dia 09.</p></div>`:''}
 <div class="cols"><div><ol class="tl">${d.h.map(([h,t,o,q])=>`<li><time>${h}</time><div><b>${q?L(q,t):t}</b>${o?`<span>${o}</span>`:''}</div></li>`).join('')}</ol>
 <div class="go">${d.r.map(([t,a,m])=>`<a href="${dir(a,m)}" target="_blank" rel="noopener">Abrir no Maps: ${t}</a>`).join('')}</div></div>
 <div class="side"><div class="at"><h3>Pontos de atenção</h3>${ul(d.a)}</div>${box('Onde comer hoje',d.e.map(([k,s])=>`<b>${L(E[k][2],E[k][1])}</b>: ${s}`))}${box('Noite a dois',d.n)}${box('Se sobrar tempo',d.o)}${d.c?`<div><h3>Compras</h3><p>${d.c}</p></div>`:''}${d.b?`<div class="b"><h3>Plano B</h3><p>${d.b}</p></div>`:''}</div></div></div></div></section>`).join('');
 document.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{const id=b.closest('section').id;swap=b.dataset.s==='1';set('swap',swap);draw();menu();tempo();agora();$(id).scrollIntoView({behavior:'instant'});spy()});
};
draw();
const menu=()=>$('nav').innerHTML='<a href="#agora">Agora</a><a href="#falta">Falta</a>'+days().map(d=>`<a href="#dia-${d.i}" style="${cores(d.tm)}"${iso(d.i)===today?' class="now"':''}>${d.i}<small>${iso(d.i)===today?'hoje':d.w.slice(0,3)}</small></a>`).join('')+'<a href="#compras">Compras</a><a href="#comer">Comer</a><a href="#dicas">Dicas</a><a href="#trilha">Trilha</a>';
menu();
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

// PAINEL "AGORA": relógios, próximo compromisso e clima. Previsão da Open-Meteo, guardada no aparelho para quando não houver sinal.
const CEU=[[[0],'céu limpo','sol'],[[1,2],'sol e nuvens','parcial'],[[3],'nublado','nuvem'],[[45,48],'neblina','neblina'],[[51,53,55,56,57],'garoa','chuva'],[[61,63,65,66,67,80,81,82],'chuva','chuva'],[[71,73,75,77,85,86],'neve','neve'],[[95,96,99],'trovoada','raio']];
const NUV='M7 18h10a4 4 0 0 0 .6-7.9A6 6 0 0 0 6 9.6 4.2 4.2 0 0 0 7 18',NU2='M7 14h10a4 4 0 0 0 .6-7.9A6 6 0 0 0 6 5.6 4.2 4.2 0 0 0 7 14';
const ICO={sol:'M12 7a5 5 0 1 0 .1 0M12 1v3M12 20v3M1 12h3M20 12h3M4 4l2 2M18 18l2 2M20 4l-2 2M4 20l2-2',parcial:NUV+'M15 4a4.5 4.5 0 0 1 5.6 5.4M17 .8v1.6M22.6 4.4l-1.4.9',nuvem:NUV,neblina:NU2+'M4 18h16M7 22h10',chuva:NU2+'M8 17l-1 4M12.5 17l-1 4M17 17l-1 4',neve:NU2+'M8 18h.1M12 21h.1M16 18h.1M12 17h.1',raio:NU2+'M13 14l-3 4h4l-3 4'};
const ceu=c=>CEU.find(x=>x[0].includes(c))||[0,'','nuvem'], ico=c=>`<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICO[ceu(c)[2]]}"/></svg>`, gr=x=>Math.round(x)+'°';
let clima=get('clima',null), falhou=false, aqui=null, tentou=0; // atualiza a cada 30 min; se falhar, espera 5 min
const API='https://api.open-meteo.com/v1/forecast?current=temperature_2m,apparent_temperature,weather_code&timezone=Europe%2FRome';
const pega=async u=>{const r=await fetch(u);if(!r.ok)throw 0;const j=await r.json();if(j.error)throw 0;return j};
const busca=async()=>{
 if(clima&&Date.now()-clima.em<18e5||Date.now()-tentou<3e5)return;
 tentou=Date.now();
 try{const k=Object.keys(LUGAR),c=i=>k.map(x=>LUGAR[x][i]).join(',');
  const j=await pega(`${API}&latitude=${c(1)}&longitude=${c(2)}&elevation=${c(3)}&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,snowfall_sum&forecast_days=16`);
  clima={em:Date.now(),l:Object.fromEntries(k.map((x,i)=>[x,{c:j[i].current,d:j[i].daily}]))};set('clima',clima);falhou=false}catch{falhou=true}
 tempo();agora()};
const previsao=(k,dia)=>{const d=clima?.l[k]?.d,i=d?d.time.indexOf(dia):-1;return i<0||d.temperature_2m_max[i]==null?null:{c:d.weather_code[i],mx:d.temperature_2m_max[i],mn:d.temperature_2m_min[i],ch:d.precipitation_probability_max[i],nv:d.snowfall_sum[i]}};
const tempo=()=>document.querySelectorAll('.wx').forEach(e=>{const d=days().find(x=>x.i===e.dataset.dia),dia=iso(d.i),v=d.p.map(k=>[k,previsao(k,dia)]).filter(x=>x[1]);
 const abre=new Date(new Date(dia+'T12:00Z')-15*864e5);
 e.innerHTML=v.length?v.map(([k,p])=>`<div>${ico(p.c)}<p><b>${LUGAR[k][0]}</b> ${gr(p.mn)} a ${gr(p.mx)}<br>${ceu(p.c)[1]}${p.nv>=.5?`, ${Math.round(p.nv)||1} cm de neve`:p.ch>=30?`, ${p.ch}% de chance de chuva ou neve`:''}</p></div>`).join('')
 :dia<today?'':clima&&hoje()<abre.toISOString().slice(0,10)?`<p>Previsão a partir de ${abre.toISOString().slice(8,10)}/${abre.toISOString().slice(5,7)}.</p>`:falhou?'<p>Previsão indisponível agora.</p>':''});
const FIM='2027-01-09';
const agora=()=>{
 const t=hoje();if(t!==today){today=t;menu();spy();tempo()}
 const D=days(),d=D.find(x=>iso(x.i)===today)||(today<iso('29')?D[0]:D.at(-1)),em=iso(d.i)===today,agr=new Date();
 // Diferença real entre os dois fusos, sem número fixo.
 const min=z=>{const[h,m]=hora(z,agr).split(':');return +h*60+ +m},dif=Math.round((((min('Europe/Rome')-min('America/Sao_Paulo'))%1440)+1440)%1440/60);
 const m=min('Europe/Rome'),px=em&&d.h.map(x=>{const[h,n]=x[0].split('h');return[(+h||24)*60+ +n,x]}).sort((a,b)=>a[0]-b[0]).find(x=>x[0]>=m);
 const faltam=Math.round((new Date(iso('29'))-new Date(today))/864e5);
 $('agora').style.cssText=cores(d.tm);
 $('rel').innerHTML=[['Itália e Suíça','Europe/Rome'],['Brasil, Brasília','America/Sao_Paulo']].map(([n,z])=>`<div><p>${n}</p><time>${hora(z,agr)}</time><p>${new Intl.DateTimeFormat('pt-BR',{timeZone:z,weekday:'long',day:'numeric',month:'long'}).format(agr)}</p></div>`).join('')+`<p class="dif">O Brasil está ${dif} horas atrás.</p>`;
 $('hj').innerHTML=today<iso('29')?`<h2>${faltam===1?'Falta 1 dia':`Faltam ${faltam} dias`}</h2><p>Primeira parada: <a href="#dia-29">${d.t}</a>.</p>`:today>FIM?'<h2>Boa volta para casa</h2>':`<h2>${d.t}</h2><p>${px?`A seguir, ${px[1][0]}: <b>${px[1][3]?L(px[1][3],px[1][1]):px[1][1]}</b>.`:'Os planos de hoje já passaram.'}</p><p><a href="#dia-${d.i}">Ver o dia ${d.i} inteiro</a></p>`;
 const card=(n,c)=>`<div>${ico(c.weather_code)}<p><b>${n}</b><br>${gr(c.temperature_2m)}, ${ceu(c.weather_code)[1]}<br>sensação de ${gr(c.apparent_temperature)}</p></div>`;
 $('cl').innerHTML=(aqui?card('Onde vocês estão',aqui):'')+(clima?d.p.map(k=>card(LUGAR[k][0],clima.l[k].c)).join(''):`<p>${falhou?'Sem contato com a previsão agora. Tente de novo com sinal.':'Buscando o clima.'}</p>`);
 $('at').textContent=clima?`Clima de ${new Intl.DateTimeFormat('pt-BR',{timeZone:'Europe/Rome',day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'}).format(clima.em)}, hora da Itália${falhou?'. Sem sinal para atualizar':''}. `:''};
$('gps').onclick=()=>{const m=x=>$('gm').textContent=x;if(!navigator.geolocation)return m('Este navegador não informa a localização.');m('Procurando vocês.');
 navigator.geolocation.getCurrentPosition(async p=>{try{aqui=(await pega(`${API}&latitude=${p.coords.latitude.toFixed(2)}&longitude=${p.coords.longitude.toFixed(2)}`)).current;m('');agora()}catch{m('Sem contato com a previsão agora.')}},()=>m('Sem acesso à localização. Libere nas permissões do navegador.'),{timeout:15e3})};
tempo();agora();busca();
setInterval(()=>{agora();busca()},3e4);
document.addEventListener('visibilitychange',()=>{if(!document.hidden){agora();busca()}});
// Durante a viagem, abre no painel do dia.
const go=location.hash.length>1?document.querySelector(location.hash):today>=iso('29')&&today<=FIM?$('agora'):null;
if(go)go.scrollIntoView({behavior:'instant'});
spy();
// O tocador do Spotify só carrega no site publicado; em outros lugares fica o link.
if(location.hostname.endsWith('github.io'))$('tocador').innerHTML='<iframe title="Playlist no Spotify" src="https://open.spotify.com/embed/playlist/5Q6yMhmyn8gyE0vhTDf7xx" width="100%" height="352" style="border:0;border-radius:12px" loading="lazy" allow="encrypted-media; fullscreen"></iframe>';
