# Modernistas no Feed: Se a literatura tivesse Instagram…

Grupo 7 · Curso de Informática · Língua Portuguesa
Autora: **Lygia Fagundes Telles** · Obra: **As Formigas** (em *Seminário dos Ratos*, 1977)

## Como abrir

1. Descompacte a pasta.
2. Dê dois cliques em `index.html` (abre em qualquer navegador moderno: Chrome, Edge, Firefox, Safari).
3. Não precisa de internet. Com internet, as fontes Cormorant Garamond e Inter são carregadas; sem ela, o site usa fontes do sistema.

Para apresentar: clique no ícone de **monitor** no topo (Modo apresentação). Aparece um cronômetro e as setas ← → do teclado trocam de seção.

## Estrutura

```
index.html      estrutura das seções, modais e ícones (sprite SVG)
style.css       tema claro/escuro, layout responsivo, animações
script.js       DADOS no início (posts, stories, destaques, carrossel, reels, quiz) + lógica
assets/img/     ilustrações SVG dos posts, avatar e capa do carrossel
assets/icons/   favicon
```

## Como editar

- **Textos**: altere os objetos `POSTS`, `STORIES`, `HIGHLIGHTS`, `SLIDES`, `REEL` e `QUIZ` no início do `script.js`.
  Nas legendas, `{F}` vira o selo "Fato" e `{L}` vira "Leitura".
- **Imagens**: troque os arquivos em `assets/img/` mantendo o nome, ou mude o caminho no `script.js`.
  O avatar é uma ilustração (monograma LFT). Se usarem uma foto real da autora, coloquem o crédito da foto.
- **Nomes do grupo e da professora**: no final do `index.html` (campos amarelos `[Nome 1]`…).

## Antes de entregar (pendências marcadas em amarelo no site)

- [ ] Página da citação no slide 11 do carrossel (conferir no exemplar usado).
- [ ] (Opcional) Segundo trecho do conto, copiado do livro, com página.
- [ ] Nomes dos integrantes e da professora.

## Checklist dos requisitos

| Requisito | Onde está |
|---|---|
| Perfil com foto/ilustração, @, bio, números fictícios, Seguir, Mensagem, Destaques | Seção **Perfil** |
| 6 publicações com imagem, legenda, curtidas, ícones e comentários | Seção **Feed** (e grade do perfil) |
| Carrossel com os 10 tópicos + trecho autêntico com referência | Seção **Carrossel** (12 slides) |
| Reels 30–90 s: roteiro, cenas, legendas em blocos, transições, trilha | Seção **Reels** (60 s) |
| 3 Stories (informativo, enquete, pergunta com feedback) | Círculos "Stories" no perfil |
| Destaques VIDA, OBRAS, ESTILO | Círculos "Destaques" no perfil |
| 12 funcionalidades técnicas | Todas, testáveis na seção **Experiência Digital** |
| Seção "Experiência Literária Digital" | Última seção |
| Comentários fictícios identificados | Selo "Comentário fictício" em cada um |
| Fatos separados de interpretações | Selos "Fato" e "Leitura" |

## Confiabilidade

- Datas, obras e prêmios foram conferidos em fontes públicas (ABL, editora, imprensa, artigos acadêmicos).
- Nenhuma frase foi atribuída a Lygia Fagundes Telles. As mensagens da DM são respostas automáticas do grupo, identificadas como tal.
- Único trecho citado: primeira frase do conto, conferida no material da Companhia das Letras (edição de 2009).
- A trilha do Reels é gerada pelo próprio código (Web Audio API), sem uso de música protegida.
