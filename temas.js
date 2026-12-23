// O VISUAL DE CADA DIA. c: [fundo do cabeçalho, destaque claro, destaque escuro, fundo suave claro, fundo suave escuro].
// d: desenho em linha do lugar, numa área de 400 x 160, com a base em y=160.
const reps=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const arco=(x,y,w,b=160)=>`M${x} ${b}V${y+w/2}a${w/2} ${w/2} 0 0 1 ${w} 0V${b}`;
const TEMAS={
// Amsterdã: noite azul e luz de lampião
canal:{c:['#2b2a45','#7a4f1c','#f0c17c','#f3eee6','#22202b'],d:'M0 118H400'+reps(7,i=>{const x=22+i*52,y=[52,40,58,34,50,42,56][i],m=x+22;return `M${x} 118V${y}h44v66`+(i%2?`M${x} ${y}h8v-8h7v-8h14v8h7v8h8`:`M${x} ${y}q10-4 12-16h20q2 12 12 16`)+`M${x+7} ${y+10}h9v13h-9zM${x+28} ${y+10}h9v13h-9zM${x+7} ${y+32}h9v13h-9zM${x+28} ${y+32}h9v13h-9zM${m-5} 118v-12h10v12`})+'M20 134q10-6 20 0t20 0 20 0M150 142q10-6 20 0t20 0 20 0 20 0M280 134q10-6 20 0t20 0 20 0M90 154q10-6 20 0t20 0M240 156q10-6 20 0t20 0'},
// Como: a funicular subindo de Brunate
funicular:{c:['#14504f','#1c6462','#92d1cd','#e5efee','#142625'],d:'M0 104 50 74 96 90 190 22 268 70 318 54 400 96M176 32v-14h12v14M179 18l3-8 3 8M96 130 200 40M104 130 208 40M138 82l22-19 10 11-22 19zM150 72l10 11M0 130H400'+reps(5,i=>`M${226+i*30} 130v-${[14,22,12,18,14][i]}l11-9 11 9V130`)+'M20 144q10-6 20 0t20 0 20 0M150 150q10-6 20 0t20 0 20 0M290 144q10-6 20 0t20 0 20 0'},
// Duomo: mármore rosado de Candoglia
duomo:{c:['#4b3a3d','#7d4a52','#e2b6bb','#f1ebea','#251d1f'],d:'M60 160V96L200 34 340 96V160M60 110 200 48 340 110'+reps(9,i=>{const x=60+i*35,y=96-(1-Math.abs(i-4)/4)*62;return `M${x-5} 160V${y}l5-${i===4?32:24} 5 ${i===4?32:24}V160`})+reps(5,i=>{const x=[77,112,182,252,287][i],w=i===2?36:24;return `M${x} 160v-${i===2?34:24}q0-${w/2} ${w/2}-${w*.8} ${w/2} ${w*.3} ${w/2} ${w*.8}V160`})+'M188 92q0-14 12-20 12 6 12 20v14h-24z'},
// Varenna: a água funda do lago
lago:{c:['#1f3d4d','#24566b','#9cc4d3','#e6ecee','#16262e'],d:'M0 78 50 44 84 62 142 18 196 66 232 48 290 92 330 74 400 104M0 118H176M400 128H372'+'M176 128V104h20v24M196 128V94h18v34M214 128V106h22v22M236 128V62l8-16 8 16v66M252 128V98h22v30M274 128V108h20v20M294 128V100h24v28M318 128V110h26v18M344 128v-12h28v12M168 128H376'+'M20 140q10-6 20 0t20 0 20 0M120 146q10-6 20 0t20 0 20 0 20 0M250 142q10-6 20 0t20 0 20 0M60 156q10-6 20 0t20 0M310 154q10-6 20 0t20 0'+'M64 120h50l-8 10H72zM76 120v-8h24v8'},
// Bellinzona: granito e musgo
castelo:{c:['#3c4437','#51613a','#bccb9f','#ebeee6','#1f241c'],d:'M0 160q60-40 110-44h200q50 6 90 44M96 116V92'+reps(9,i=>`${i?'':'M96 92'}h6v-7h8v7h6`)+'M276 92h20v24M130 85V34h30V85M130 34v-8h7v5h5v-5h6v5h5v-5h7v8M222 92V20h28v72M222 20v-8h7v5h4v-5h6v5h4v-5h7v8M141 52v10M236 40v10M178 116v-10q8-10 16 0v10'},
// Museu Egípcio: basalto e ouro
egito:{c:['#29251f','#7a5a17','#dcb766','#f1ede3','#231f18'],d:'M70 160 84 60H160L166 160M234 160 240 60h76l14 100M78 60h88v-10H78zM234 60h88v-10h-88zM166 96h68M166 84h68M172 160V96M228 160V96M200 60a14 14 0 1 0 .1 0M186 74q-22-12-46-4M214 74q22-12 46-4'+reps(4,i=>`M${96+i*16} 78v14M${252+i*16} 78v14M${94+i*17} 112h8v14h-8zM${250+i*17} 112h8v14h-8z`)+'M20 160v-60q-8-10 0-22 8 12 0 22M380 160v-60q-8-10 0-22 8 12 0 22M0 160h400'},
// Mole Antonelliana à noite
mole:{c:['#24224a','#443f8c','#bcb8ef','#ebebf4','#1c1b30'],d:'M150 160V112H250V160M158 112V98H242V112'+reps(6,i=>`M${163+i*14} 98v14`)+'M160 98Q164 56 192 42H208Q236 56 240 98M176 98Q178 62 195 42M224 98Q222 62 205 42M200 98V42M192 42V32H208V42M194 32V24H206V32M196 24 200 0 204 24M0 160V138H26V126H52V140H80V122H108V136H136V160M264 160V134H292V124H318V140H346V128H372V142H400V160'+reps(4,i=>`M${10+i*32} 148h4M${276+i*30} 148h4M${30+i*86} ${24+i%2*22}h.1`)},
// Turim real: tijolo e arcadas
palacio:{c:['#5c2c22','#8a3d2b','#e9aa95','#f4ebe7','#281a16'],d:'M0 160h400M20 160V62H380V160M12 62h376M20 108H380M150 62 200 38 250 62'+reps(12,i=>arco(26+i*29.2,120,20))+reps(12,i=>`M${31+i*29.2} 98V78h10v20zM${29+i*29.2} 76h14`)+'M188 38V24q12-14 24 0V38M200 16V4'},
// Aosta: pedra romana
arco:{c:['#4c453c','#6b5a44','#d5c4aa','#efece6','#221f1a'],d:'M0 92 60 50 96 72 150 26 190 44M250 44 300 70 340 46 400 88M110 160V62H290V160M100 62h200v-9H100zM104 53h192V42H104z'+arco(166,78,68)+arco(174,86,52)+reps(4,i=>{const x=[118,142,244,268][i];return `M${x} 160V74h12v86M${x-3} 74h18v-6h-18z`})+'M0 160h400'},
// Skyway: gelo e cabo
cabo:{c:['#1c4a6e','#1f5f92','#a0cbef','#e6eff6','#142433'],d:'M0 160 46 104 70 118 120 52 142 74 188 14 226 66 246 48 296 108 322 90 400 160M188 14 180 48 196 60 186 84M120 52l-4 24 12 10M246 48l2 20-10 10M0 150 188 14M400 60 188 14'+'M306 41v14M292 55h28v22h-28zM292 65h28M306 55v10'},
// Pila: pinheiros e pista
pista:{c:['#1f4839','#2a6350','#9accb8','#e7efeb','#152520'],d:'M0 84 70 34 120 66 190 20 262 74 320 46 400 92M0 128Q120 84 220 116T400 122M150 104Q210 128 150 160M166 106Q232 130 176 160'+reps(9,i=>{const x=[24,54,86,262,292,322,352,378,112][i],y=[150,136,152,140,154,138,152,140,138][i];return `M${x} ${y+8}v-8M${x-13} ${y}l13-20 13 20zM${x-10} ${y-13}l10-17 10 17`})},
// Zermatt: o Matterhorn no fim de tarde
matterhorn:{c:['#56263a','#8b2f4f','#eeabc0','#f5eaee','#29171e'],d:'M0 132 60 108 104 116 150 78 176 34 194 8 208 12 226 50 262 92 308 118 350 106 400 128M194 8 190 40 200 62 188 92 198 118M208 12l2 26 14 26-6 20M150 78l22 6 18-10'+reps(6,i=>`M${46+i*54} 160v-16l13-10 13 10v16M${42+i*54} 146l17-13 17 13M${56+i*54} 160v-8h6v8`)+'M0 160h400'},
// Bernina: o trem vermelho
viaduto:{c:['#7a1b20','#a3222a','#f3a5a3','#f6eaea','#2a1717'],d:'M0 62 60 28 104 50 170 10 236 52 290 30 400 74M0 104H400M0 112H400'+reps(8,i=>arco(8+i*50,118,34))+'M70 100V80h62v20zM138 100V80h62v20zM206 100V80h50q12 4 18 20zM64 104h212'+reps(3,i=>`M${76+i*18} 85h12v8h-12zM${144+i*18} 85h12v8h-12z`)+'M212 85h12v8h-12zM230 85h12v8h-12zM150 80l8-10 8 10'},
// Verona: ocre e mármore
arena:{c:['#6c4917','#855811','#e8c07c','#f5efe2','#281f12'],d:'M0 160h400M30 160V72H330V160M30 116H330M24 72h312'+reps(10,i=>arco(36+i*29.4,126,20))+reps(10,i=>arco(36+i*29.4,82,20,116))+'M242 72V36H330V72M236 36h100'+reps(3,i=>arco(248+i*28,46,20,72))}
};
const desenho=k=>`<svg class="des" viewBox="0 0 400 160" aria-hidden="true"><path d="${TEMAS[k].d}"/></svg>`;
const cores=k=>{const[d,a,b,t,u]=TEMAS[k].c;return `--dia:${d};--lake:light-dark(${a},${b});--tint:light-dark(${t},${u})`};
