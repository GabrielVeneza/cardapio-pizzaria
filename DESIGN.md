# Design

Direção escolhida pelo dono: o padrão da categoria (cardápio de delivery no estilo iFood / Goomer / Anota AI), bem executado. Tela de uso (Operate), clara, mobile-first.

## Cores
- Fundo `#f6f3ef`, superfícies brancas, linhas `#e7e0d8` / `#d3c9be`.
- Texto `#1f1a16`, secundário `#6a5f56`.
- Marca (tomate) `#b8321f`, escuro `#8f2414`, suave `#fbe9e5`: capa, botão principal, aba ativa, foco.
- Verde `#17784a` para aberto/disponível/desconto; WhatsApp `#168048` só no botão de enviar.

## Tipografia
Figtree Variable (self-hosted via @fontsource). Títulos 800, rótulos 700, corpo 400/500. Números com `tabular-nums`.

## Componentes
- Item do cardápio: cartão branco, nome + selo, descrição em 2 linhas, preço; foto real da pizza vista de cima, recortada em círculo, à direita. Meio a meio mostra metade de cada foto. Esgotado fica cinza e desabilitado.
- Fotos: Wikimedia Commons (CC0, CC BY, CC BY-SA), com autor e licença no rodapé (`src/data/credits.ts`). Capa: forno a lenha.
- Navegação de categorias fixa no topo com scrollspy; busca em pílula.
- Sheet: `<dialog>` que sobe de baixo no celular e abre centralizado no desktop.
- Sacola: barra fixa no celular; coluna lateral fixa a partir de 1024px.
- Escolhas: lista de rádio com fundo marca-suave quando marcada; segmented control para alternativas curtas; switch verde no painel.
- Raio 14px (cartões), 10–12px (campos e botões). Sombra só suave, com deslocamento.

## Movimento
Ease-out exponencial; a sheet sobe, a barra da sacola entra, toast ao adicionar. Tudo desligado com `prefers-reduced-motion`.
