# Itália a dois

Site de viagem de um casal, Iago e Isabela, de 29/12/2026 a 09/01/2027, pelo norte da Itália e pela Suíça. Os dois consultam no celular, na rua, muitas vezes com sinal ruim. Texto em português do Brasil, curto e direto.

## Arquivos
- `index.html`: página, estilos e textos fixos (dicas, compras, rodapé).
- `dados.js`: todo o conteúdo dos dias, restaurantes, lojas e fotos. Quase toda mudança é aqui.
- `app.js`: monta a página, os links do Google Maps, o menu e as marcações.
- `fontes/`: fontes do site, licença OFL.
- `fotos/`: imagens do Wikimedia Commons.

Não há build nem dependências. Para ver: `python3 -m http.server` e abrir `http://localhost:8000`.

## Campos de cada dia (`days` em dados.js)
`i` dia, `w` dia da semana, `t` título, `im` fotos, `q` quem, `z` onde dormem, `k` resumo, `h` horários `[hora, título, nota, busca no Maps]`, `r` rotas `[nome, [paradas], modo]`, `a` pontos de atenção, `e` onde comer `[chave de E, nota]`, `n` noite a dois, `o` se sobrar tempo, `c` compras, `b` plano B.

Os dias 31/12 e 09/01 são trocáveis: `LUG` e `VER` guardam os dois passeios, e o botão da página inverte. Testar sempre as duas ordens.

## Regras de conteúdo
- É um guia do casal. À noite, só programas a dois ou com a família: jantar, passeio, mirante, luzes de Natal.
- O repositório é público: nada de código de reserva, documento, telefone pessoal, valor pago, nome de hotel ou horário de voo.
- Não inventar horário, preço nem restaurante. Conferir na fonte oficial; sem confirmação, escrever "confirme".
- Foto nova só com licença livre, com autor, licença e link na legenda.
- Zermatt (07/01) segue "Ainda a confirmar" até o Iago dizer que fechou.

## Visual
Sóbrio, nas cores da foto de Varenna: azul do lago, pedra clara, ocre só no botão da playlist e no rodapé, telha só nos avisos. Bodoni Moda nos títulos e números, Figtree no texto, as duas em `fontes/`. Linhas finas, cantos quase retos. Funcionar em 360 px de largura, no claro e no escuro. Sem emojis.

## Melhorias, em ordem
1. Funcionar sem internet: service worker com página, dados e fotos.
2. Ícone e manifesto para adicionar à tela inicial.
3. Abrir direto no dia de hoje, com o próximo horário em destaque.
4. Previsão do tempo por cidade (Open-Meteo, sem chave), com falha silenciosa sem sinal.
5. Mapa por dia com as paradas numeradas (Leaflet), mantendo os botões do Google Maps.
6. Fotos de inverno melhores para Lugano, Aosta e Pila.
7. Reconferir horários de feriado (31/12, 01/01 e 06/01) e as reservas da lista "O que falta fechar".

## Publicar
GitHub Pages, branch `main`, pasta raiz. O `noindex` do `index.html` deve continuar.
