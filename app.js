// Monta a página a partir de dados.js.
const $=i=>document.getElementById(i), map=q=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(q);
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}}, set=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
const dir=(a,m='walking')=>'https://www.google.com/maps/dir/?api=1&travelmode='+m+'&origin='+encodeURIComponent(a[0])+'&destination='+encodeURIComponent(a.at(-1))+(a.length>2?'&waypoints='+encodeURIComponent(a.slice(1,-1).join('|')):'');

let swap=get('swap',false), aba=0;
const ul=a=>'<ul>'+a.map(x=>`<li>${x}</li>`).join('')+'</ul>', box=(t,a)=>a?.length?`<div><h3>${t}</h3>${ul(a)}</div>`:'', L=(q,t)=>`<a href="${map(q)}" target="_blank" rel="noopener">${t}</a>`;
const iso=i=>+i>20?`2026-12-${i}`:`2027-01-${i.padStart(2,'0')}`;
// "Hoje" segue o relógio da Itália, não o do aparelho.
const hoje=()=>new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Rome',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
const hora=(tz,d=new Date())=>new Intl.DateTimeFormat('pt-BR',{timeZone:tz,hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(d);
let today=hoje();
const cred=k=>{const p=IMG[k];return `${p[1]}. Foto: <a href="${p[4]}" target="_blank" rel="noopener">${p[2]}</a>, ${p[3]}, recortada`};
const POS={ams:'38% 50%',como:'45% 40%',var:'60% 80%',zer:'35% 50%',mole:'65% 50%',ber:'65% 50%',ver:'50% 60%'};
const fundo=k=>`<img src="${IMG[k][0]}" alt="" style="object-position:${POS[k]||'50% 50%'}">`;
const PINO='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.7" d="M12 22s7-7.500 7-12.500a7 7 0 0 0-14 0C5 14.500 12 22 12 22M12 7a2.500 2.500 0 1 0 .1 0"/></svg>';

// TROCA DOS DIAS 31/12 E 09/01
const trocas=()=>document.querySelectorAll('[data-troca]').forEach(e=>{e.innerHTML=`<h3>Trocar o dia 31 com o dia 09</h3><p>${swap?'Verona no 31 sai mais barato: o carro já faz a Suíça no dia 09.':'Verona no 09 pega as liquidações, que começam em 05/01.'}</p><div class="op">${[['Bellinzona e Lugano','Verona'],['Verona','Bellinzona e Lugano']].map(([x,y],i)=>`<button data-s="${i}" aria-pressed="${swap===!!i}"><b>31/12</b>${x}<b style="margin-top:6px">09/01</b>${y}</button>`).join('')}</div>`});
document.addEventListener('click',e=>{const b=e.target.closest('[data-s]');if(b){swap=b.dataset.s==='1';set('swap',swap);const y=scrollY;tela();scrollTo(0,y)}
 const t=e.target.closest('[data-aba]');if(t){aba=+t.dataset.aba;abas();if(t.closest('#avisos'))document.querySelector('.abas').scrollIntoView({behavior:'smooth'})}
 if(e.target.closest('[data-ir]')){aba=0;abas();document.querySelector('.jaz')?.scrollIntoView({behavior:'smooth',block:'center'})}});
const abas=()=>{document.querySelectorAll('.abas [data-aba]').forEach((b,i)=>b.setAttribute('aria-selected',i===aba));document.querySelectorAll('.pn').forEach((p,i)=>p.hidden=i!==aba)};

const lista=()=>$('dias').innerHTML=days().map(d=>{const c=CAP.find(x=>x[0]===d.i);return `${c?`<header class="cap"><h2>${c[1]}</h2><p>${c[2]}</p></header>`:''}<a class="foto${iso(d.i)===today?' hj':''}" href="#dia-${d.i}" style="${cores(d.tm)}">${fundo(d.im[0])}<div><strong>${d.i}</strong><span><small>${iso(d.i)===today?'Hoje':d.w}</small><h2>${d.t}</h2></span></div></a>`}).join('');

// Em dia com roteiros separados, "Iago: " e "Isabela: " no título viram subtítulos.
const linhas=H=>{const dois=H.some(x=>/^(Iago|Isabela): /.test(x[1]));let ant='';return H.map(([h,t,o,q])=>{const m=t.match(/^(Iago|Isabela): (.)(.*)$/),p=m?m[1]:'Juntos',tt=m?m[2].toUpperCase()+m[3]:t,cab=dois&&p!==ant?`<li class="quem"><h3>${p}</h3></li>`:'';ant=p;return `${cab}<li data-h="${h}"><time>${h}</time><div><b>${q?L(q,tt):tt}</b>${o?`<span>${o}</span>`:''}</div></li>`}).join('')};
const dia=i=>{const D=days(),n=D.findIndex(d=>d.i===i),d=D[n],ant=D[n-1],prox=D[n+1];
 $('v-dia').style.cssText=cores(d.tm);
 $('fita').innerHTML=D.map(x=>`<a href="#dia-${x.i}" class="${x.i===i?'on':''}${iso(x.i)===today?' now':''}"${x.i===i?' aria-current="page"':''}>${x.i}<small>${x.w.slice(0,3)}</small></a>`).join('');
 const f=$('fita').querySelector('.on');$('fita').scrollLeft=f.offsetLeft-$('fita').clientWidth/2+f.clientWidth/2;
 $('dia').innerHTML=`<section class="topo" aria-label="Clima do dia"><div class="in wx" data-dia="${d.i}"></div><div class="in" id="avisos"></div></section><header class="foto dcab">${fundo(d.im[0])}<div class="in"><div><strong>${d.i}</strong><h1>${d.t}</h1></div><p>${d.k}</p><p>${d.tag?`<b>${d.tag}.</b> `:''}${d.q}.${d.z?` Dormir: ${d.z}.`:''}</p></div></header>
 <div class="in"><div class="abas" role="tablist">${['Roteiro','Comer','Plano B'].map((t,k)=>`<button role="tab" data-aba="${k}">${t}</button>`).join('')}</div>
 <div class="pn dois" role="tabpanel"><ol class="tl">${linhas(d.h)}</ol>
 <div class="gap"><div class="go"><h3>Rotas no Google Maps</h3>${d.r.map(([t,a,m])=>`<a href="${dir(a,m)}" target="_blank" rel="noopener">${PINO}${t}</a>`).join('')}</div><div class="at"><h3>Pontos de atenção</h3>${ul(d.a)}</div>${d.sw?'<div class="troca" data-troca></div>':''}${d.im.slice(1).map(k=>`<figure><img src="${IMG[k][0]}" alt="${IMG[k][1]}" loading="lazy"><figcaption>${cred(k)}</figcaption></figure>`).join('')}</div></div>
 <div class="pn dois" role="tabpanel"><div><h3>Onde comer hoje</h3><div class="gr" style="margin-top:10px">${d.e.map(([k,s])=>`<article><h3>${L(E[k][2],E[k][1])}</h3><small>${s}</small><p>${E[k][4]}</p></article>`).join('')}</div></div>${d.n?`<div class="at">${box('Noite a dois',d.n)}</div>`:''}</div>
 <div class="pn" role="tabpanel">${d.b?`<div class="at"><h3>Plano B</h3><p>${d.b}</p></div>`:''}${box('Se sobrar tempo',d.o)}${d.c?`<div><h3>Compras</h3><p>${d.c}</p></div>`:''}</div>
 <p class="cr" style="margin-top:28px">Foto de fundo: ${cred(d.im[0])}.</p></div>
 <div class="fim"><div class="in">${desenho(d.tm)}<nav aria-label="Outros dias">${ant?`<a href="#dia-${ant.i}"><small>Dia ${ant.i}</small>${ant.t}</a>`:''}${prox?`<a href="#dia-${prox.i}"><small>Dia ${prox.i}</small>${prox.t}</a>`:''}</nav></div></div>`;
 abas();marca()};

// PAINEL "AGORA": relógios, próximo compromisso e clima. Previsão da Open-Meteo, guardada no aparelho para quando não houver sinal.
const CEU=[[[0],'céu limpo','sol'],[[1,2],'sol e nuvens','parcial'],[[3],'nublado','nuvem'],[[45,48],'neblina','neblina'],[[51,53,55,56,57],'garoa','chuva'],[[61,63,65,66,67,80,81,82],'chuva','chuva'],[[71,73,75,77,85,86],'neve','neve'],[[95,96,99],'trovoada','raio']];
const NUV='M7 18h10a4 4 0 0 0 .6-7.9A6 6 0 0 0 6 9.6 4.2 4.2 0 0 0 7 18',NU2='M7 14h10a4 4 0 0 0 .6-7.9A6 6 0 0 0 6 5.6 4.2 4.2 0 0 0 7 14';
const ICO={sol:'M12 7a5 5 0 1 0 .1 0M12 1v3M12 20v3M1 12h3M20 12h3M4 4l2 2M18 18l2 2M20 4l-2 2M4 20l2-2',parcial:NUV+'M15 4a4.5 4.5 0 0 1 5.6 5.4M17 .8v1.6M22.6 4.4l-1.4.9',nuvem:NUV,neblina:NU2+'M4 18h16M7 22h10',chuva:NU2+'M8 17l-1 4M12.5 17l-1 4M17 17l-1 4',neve:NU2+'M8 18h.1M12 21h.1M16 18h.1M12 17h.1',raio:NU2+'M13 14l-3 4h4l-3 4'};
const ceu=c=>CEU.find(x=>x[0].includes(c))||[0,'','nuvem'], ico=c=>`<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICO[ceu(c)[2]]}"/></svg>`, gr=x=>Math.round(x)+'°';
let clima=get('clima',null);if(clima&&Object.keys(LUGAR).some(k=>!clima.l?.[k]))clima=null; // descarta previsão antiga sem os lugares novos
let falhou=false, aqui=null, tentou=0; // atualiza a cada 30 min; se falhar, espera 5 min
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
const tipico=k=>LUGAR[k][4];
const tempo=()=>document.querySelectorAll('[data-dia]').forEach(e=>{const d=days().find(x=>x.i===e.dataset.dia),t=iso(d.i);
 e.innerHTML=d.p.map(k=>{const p=previsao(k,t),n=`<b>${LUGAR[k][0]}</b>`;return p?`<div>${ico(p.c)}<p>${n} <span class="tp">${gr(p.mn)} a ${gr(p.mx)}</span><br>${ceu(p.c)[1]}${p.nv>=.5?`, ${Math.round(p.nv)||1} cm de neve`:p.ch>=30?`, ${p.ch}% chuva ou neve`:''}</p></div>`:`<div><p>${n} <span class="tp">${gr(tipico(k)[0])} a ${gr(tipico(k)[1])}</span><br>típico de janeiro</p></div>`}).join('');marca()});
const FIM='2027-01-10';
const min=z=>{const[h,m]=hora(z).split(':');return +h*60+ +m}, emMin=x=>{const[h,n]=x.split('h');return(+h||24)*60+ +n};
const proximo=d=>iso(d.i)===today?d.h.filter(x=>emMin(x[0])>=min('Europe/Rome')).sort((a,b)=>emMin(a[0])-emMin(b[0]))[0]:null;
// Destaca o próximo horário na lista do dia de hoje.
const marca=()=>{const id=location.hash.slice(5),d=location.hash.startsWith('#dia-')&&days().find(x=>x.i===id);if(!d||!$('avisos'))return;
 const p=proximo(d),eh=iso(d.i)===today,ag=min('Europe/Rome');
 document.querySelectorAll('.tl li[data-h]').forEach(l=>{l.classList.toggle('jaz',!!p&&l.dataset.h===p[0]);l.classList.toggle('foi',eh&&emMin(l.dataset.h)<ag)});
 const v=d.p.map(k=>[LUGAR[k][0],previsao(k,iso(d.i))]).filter(x=>x[1]),molha=v.filter(x=>x[1].ch>=50||x[1].nv>=1).map(x=>x[0]),frio=v.filter(x=>x[1].mn<=-8).map(x=>x[0]);
 $('avisos').innerHTML=(p?`<button data-ir>A seguir, ${p[0]}: <b>${p[1]}</b></button>`:'')+(molha.length?`<button data-aba="2">Chance de chuva ou neve em ${molha.join(' e ')}. <b>Ver plano B</b></button>`:'')+(frio.length?`<p>Frio forte em ${frio.join(' e ')}: três camadas, luva e gorro.</p>`:'')};
const agora=()=>{
 today=hoje();
 const D=days(),antes=today<iso(D[0].i),d=D.find(x=>iso(x.i)===today)||(antes?D[0]:D.at(-1)),px=proximo(d),k=antes?'var':d.im[0];
 const br=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Sao_Paulo',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date()),faltam=Math.round((new Date(iso(D[0].i))-new Date(br))/864e5);
 $('v-hoje').style.cssText=antes?'--dia:#1c313c':cores(d.tm);
 if($('hfoto').getAttribute('src')!==IMG[k][0])$('hfoto').src=IMG[k][0];$('hfoto').style.objectPosition=POS[k]||'50% 50%';
 const bt=`<div class="bts" style="margin-top:18px"><a class="bt" href="#${antes||today>FIM?'roteiro':'dia-'+d.i}">${antes||today>FIM?'Ver o roteiro':'Abrir o dia de hoje'}</a><a class="bt o" href="https://open.spotify.com/playlist/5Q6yMhmyn8gyE0vhTDf7xx" target="_blank" rel="noopener">Nossa playlist</a></div>`;
 $('hj').innerHTML=(antes?`<h1>Itália e Suíça 2026-2027</h1><p style="margin-top:10px">${faltam===1?'Falta 1 dia':`Faltam ${faltam} dias`}. Primeira parada: Amsterdã para ele, Milão para ela.</p>`:today>FIM?'<h1>Boa volta para casa</h1>':`<p>Dia ${d.i}</p><h1>${d.t}</h1><p style="margin-top:10px">${px?`A seguir, ${px[0]}: <b>${px[3]?L(px[3],px[1]):px[1]}</b>`:'Os planos de hoje já passaram.'}</p>`)+bt;
 const dif=((min('Europe/Rome')-min('America/Sao_Paulo'))%1440+1440)%1440/60;
 $('rel').innerHTML=[['Itália e Suíça','Europe/Rome',''],['Brasil','America/Sao_Paulo',`, ${dif} horas a menos`]].map(([n,z,x])=>`<div><p><b>${n}</b>${x}</p><time>${hora(z)}</time><p>${new Intl.DateTimeFormat('pt-BR',{timeZone:z,weekday:'short',day:'numeric',month:'short'}).format(new Date())}</p></div>`).join('');
 const card=(n,c)=>`<div>${ico(c.weather_code)}<p><b>${n}</b> ${gr(c.temperature_2m)}<br>${ceu(c.weather_code)[1]}, sensação ${gr(c.apparent_temperature)}</p></div>`;
 $('cl').innerHTML=(aqui?card('Onde vocês estão',aqui):'')+d.p.map(k=>clima?card(LUGAR[k][0],clima.l[k].c):`<div><p><b>${LUGAR[k][0]}</b> ${gr(tipico(k)[0])} a ${gr(tipico(k)[1])}<br>típico de janeiro</p></div>`).join('');
 $('at').textContent=clima?`Clima de ${new Intl.DateTimeFormat('pt-BR',{timeZone:'Europe/Rome',day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'}).format(clima.em)}, hora da Itália${falhou?'. Sem sinal para atualizar':''}. `:falhou?'Sem contato com a previsão ao vivo. ':'';marca()};
$('gps').onclick=()=>{const m=x=>$('gm').textContent=x;if(!navigator.geolocation)return m('Este navegador não informa a localização.');m('Procurando vocês.');
 navigator.geolocation.getCurrentPosition(async p=>{try{aqui=(await pega(`${API}&latitude=${p.coords.latitude.toFixed(2)}&longitude=${p.coords.longitude.toFixed(2)}`)).current;m('');agora()}catch{m('Sem contato com a previsão agora.')}},()=>m('Sem acesso à localização. Libere nas permissões do navegador.'),{timeout:15e3})};

// TELAS: #hoje, #roteiro, #dia-29, #comer, #compras, #dicas
const tela=()=>{const x=location.hash.slice(1),i=x.startsWith('dia-')?x.slice(4):'',ok=days().some(d=>d.i===i),v=ok?'dia':['roteiro','comer','compras','dicas'].includes(x)?x:'hoje';
 document.querySelectorAll('.v').forEach(e=>e.classList.toggle('on',e.id==='v-'+v));
 document.querySelectorAll('#bar a').forEach(a=>{const on=a.hash==='#'+(v==='dia'?'roteiro':v);a.classList.toggle('on',on);on?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});
 lista();if(ok)dia(i);trocas();tempo();agora()};
// Link abre no topo; botão voltar devolve ao ponto onde a pessoa estava.
history.scrollRestoration='manual';
const onde={};let atual=location.hash,clicou=false;
addEventListener('scroll',()=>{if(location.hash===atual)onde[atual]=scrollY},{passive:true});
document.addEventListener('click',e=>{if(e.target.closest('a[href^="#"]'))clicou=true},true);
addEventListener('hashchange',()=>{const y=clicou?0:onde[location.hash]||0;clicou=false;atual=location.hash;aba=0;tela();scrollTo(0,y)});

const done=get('feito',{});
$('todo').innerHTML=TODO.map(([k,t])=>`<label><input type="checkbox" id="t-${k}"${done[k]?' checked':''}><span>${t}</span></label>`).join('');
const conta=()=>$('qt').textContent=`${TODO.filter(x=>done[x[0]]).length} de ${TODO.length} resolvidos.`;conta();
$('todo').onchange=e=>{done[e.target.id.slice(2)]=e.target.checked;set('feito',done);conta()};
$('lojas').innerHTML=[...new Set(S.map(s=>s[0]))].map(c=>`<div><h3>${c}</h3>${ul(S.filter(s=>s[0]===c).map(s=>`<b>${L(s[2],s[1])}</b>: ${s[3]}`))}</div>`).join('');
// Abre na região do dia de hoje; antes e depois da viagem, em Milão.
const doDia=()=>{const d=days().find(x=>iso(x.i)===today);return d?E[d.e.at(-1)[0]][0]:'Milão'};
let city=doDia();const eat=()=>{const v=Object.values(E);
 $('fl').innerHTML=['Milão','Turim','Aosta e montanha','Lagos','Suíça e Tirano','Verona','Amsterdã','Todas'].map(c=>`<button aria-pressed="${c===city}">${c}</button>`).join('');
 $('gr').innerHTML=v.filter(e=>city==='Todas'||e[0]===city).map(e=>`<article><h3>${L(e[2],e[1])}</h3><small>${e[3]}</small><p>${e[4]}</p></article>`).join('')};
$('fl').onclick=e=>{if(e.target.tagName==='BUTTON'){city=e.target.textContent;eat()}};eat();
document.querySelectorAll('[data-cred]').forEach(e=>e.innerHTML=cred(e.dataset.cred));
tela();busca();
setInterval(()=>{agora();busca()},3e4);
document.addEventListener('visibilitychange',()=>{if(!document.hidden){agora();busca()}});
// O tocador do Spotify só carrega no site publicado; em outros lugares fica o link.
if(location.hostname.endsWith('github.io'))$('tocador').innerHTML='<iframe title="Playlist no Spotify" src="https://open.spotify.com/embed/playlist/5Q6yMhmyn8gyE0vhTDf7xx" width="100%" height="352" style="border:0;border-radius:12px" loading="lazy" allow="encrypted-media; fullscreen"></iframe>';
// Guarda o site no aparelho para abrir sem sinal.
if('serviceWorker' in navigator&&(location.hostname.endsWith('github.io')||location.hostname==='localhost')){
 // Versão nova chegou: recarrega uma vez, sozinho.
 if(navigator.serviceWorker.controller){let ja=false;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!ja){ja=true;location.reload()}})}
 navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(r=>document.addEventListener('visibilitychange',()=>{if(!document.hidden)r.update().catch(()=>{})})).catch(()=>{});
}
