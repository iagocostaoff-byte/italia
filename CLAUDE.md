# Itália e Suíça 2026-2027

Site de viagem do Iago e da Isabela, com a família dela em boa parte dos dias, de 28/12/2026 a 10/01/2027, pelo norte da Itália e pela Suíça. No dia 28 o Iago faz escala em Amsterdã e a Isabela chega a Milão às 16h; no dia 10 ela volta de manhã e ele à noite. Os dois consultam no celular, na rua, muitas vezes com sinal ruim. Texto em português do Brasil, curto e direto.

## Arquivos
- `index.html`: página, estilos e textos fixos (dicas, compras, rodapé).
- `dados.js`: todo o conteúdo dos dias, restaurantes, lojas e fotos. Quase toda mudança é aqui.
- `temas.js`: cores e desenho em linha de cada lugar.
- `app.js`: monta a página, os links do Google Maps, o menu e as marcações.
- `sw.js` e `manifest.webmanifest`: uso sem sinal e ícone na tela inicial. Arquivo novo entra na lista de `sw.js`.
- `fontes/`: fontes do site, licença OFL.
- `fotos/`: imagens do Wikimedia Commons.

Não há build nem dependências. Para ver: `python3 -m http.server` e abrir `http://localhost:8000`.

## Campos de cada dia (`days` em dados.js)
`i` dia, `w` dia da semana, `t` título, `im` fotos, `q` quem, `z` onde dormem, `k` resumo, `h` horários `[hora, título, nota, busca no Maps]`, `r` rotas `[nome, [paradas], modo]`, `a` pontos de atenção, `e` onde comer `[chave de E, nota]`, `n` noite a dois, `o` se sobrar tempo, `c` compras, `b` plano B, `tm` tema em temas.js, `p` lugares da previsão, chaves de `LUGAR`.

## Telas
Funciona como um app, com endereço por tela: `#hoje`, `#roteiro`, `#dia-29`, `#comer`, `#compras`, `#dicas`. Menu fixo embaixo no celular e no topo no computador. Ao abrir um dia, o clima vem primeiro, acima da foto. Cada dia tem três abas: Roteiro, Comer, Plano B. No topo do dia aparecem também "A seguir" e avisos de chuva e frio, tirados da previsão. "Comer" abre na região do dia. O Roteiro é dividido em capítulos (`CAP`). O prefixo "Iago: " ou "Isabela: " no título de um horário separa os dois roteiros.

A tela Hoje traz relógios da Itália e do Brasil, próximo horário e clima (Open-Meteo, sem chave, crédito obrigatório). "Hoje" segue o fuso da Itália. A última previsão fica no aparelho para uso sem sinal; sem previsão, aparece a faixa típica de janeiro. Falha de rede nunca pode quebrar a página.

Os dias 31/12 e 09/01 são trocáveis: `LUG` e `VER` guardam os dois passeios, e o botão da página inverte. Testar sempre as duas ordens.

## Regras de conteúdo
- É um guia do casal. À noite, só programas a dois ou com a família: jantar, passeio, mirante, luzes de Natal.
- O repositório é público: nada de código de reserva, documento, telefone pessoal, valor pago, nome de hotel, número ou horário exato de voo (a chegada dela às 16h o Iago pediu).
- Não inventar horário, preço nem restaurante. Conferir na fonte oficial; sem confirmação, escrever "confirme".
- Foto nova só com licença livre, com autor, licença e link na legenda.
- Zermatt (07/01) segue "Ainda a confirmar" até o Iago dizer que fechou.

## Visual
Foto de fundo com o texto por cima, em toda tela e nos cartões dos dias, com véu na cor do dia para garantir a leitura. Cores e desenho de cada lugar em `temas.js`. Bodoni Moda nos títulos e números, Figtree no texto, as duas em `fontes/`. Cantos arredondados, botões grandes, ocre para o item ativo. Intuitivo e visual, nada sóbrio demais. Funcionar em 360 px de largura, no claro e no escuro. Sem emojis.

## Melhorias, em ordem
1. Mapa por dia com as paradas numeradas (Leaflet), mantendo os botões do Google Maps.
2. Fotos de inverno melhores para Lugano, Aosta e Pila.
3. Reconferir horários de feriado (31/12, 01/01 e 06/01) e as reservas da lista "O que falta fechar".

## Publicar
GitHub Pages, branch `main`, pasta raiz. O `noindex` do `index.html` deve continuar.

A cada publicação, suba o número da versão nos dois lugares: `?v=` dos três scripts em `index.html` e `V` em `sw.js`. Sem isso, os celulares podem continuar com a versão antiga.
