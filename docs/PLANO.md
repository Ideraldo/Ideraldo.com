# Plano: publicar e evoluir o ideraldo.com

Estado em 05/12/2026: o código está no GitHub (`Ideraldo/Ideraldo.com`, branch `main`), mas o site ainda não está no ar. O domínio `ideraldo.com` está registrado na Hostinger e mostra a página de domínio estacionado.

## 1. Publicar (feito em 05/12/2026)

O site está no ar em `ideraldo-com.vercel.app`, pelo projeto `ideraldo-com` da Vercel, ligado a `Ideraldo/Ideraldo.com`. Todo push no `main` publica sozinho.

Registro do que foi feito, caso precise refazer:
- A Vercel tinha pego o repositório errado (`Ideraldo/Ideraldo`, o do README do perfil). Criado o projeto certo a partir de `Ideraldo/Ideraldo.com` e apagado o errado.
- O primeiro build falhou porque a Vercel bloqueia o Next.js por uma falha de segurança (CVE-2025-66478). Atualizado para o Next.js 15.5.29; o deploy seguinte ficou Ready.
- Domínio: `ideraldo.com` e `www.ideraldo.com` adicionados ao projeto. DNS na Hostinger: `A @ -> 216.198.79.1`, `CNAME www -> 2f5ec7045080025c.vercel-dns-017.com`, e removido o `A @` antigo do estacionamento (167.172.218.68). Os registros de `financas`, `viagens` e `sharkk` foram mantidos. Falta a propagação (de 15 minutos a algumas horas) para `ideraldo.com` abrir o site.

## 2. Antes de divulgar o link

Coisas pequenas que fazem diferença quando o link for para recrutador ou LinkedIn:

- [x] **Imagem de compartilhamento (Open Graph).** Feita com o retrato em pontos (`src/app/opengraph-image.jpg`). Hoje o link colado no LinkedIn ou no WhatsApp aparece sem imagem. Fazer uma de 1200×630 com o nome, o título e um dos objetos de pontos.
- [ ] **Favicon próprio.** Ainda é o ícone padrão do Next.js.
- [ ] **Página 404** no visual do site.
- [ ] **Currículo em PDF** para baixar (PT e EN), com botão no hero e no contato.
- [x] **Versão em inglês** (`/en`): dois root layouts com route groups, conteúdo em `src/content/site.en.ts`, seletor PT/EN no menu.
- [ ] Conferir o site no celular de verdade (desempenho da cena de pontos).

## 3. Conteúdo que falta

- [x] Retrato do Ideraldo em pontos no hero, no lugar da esfera (depende de uma foto de frente, fundo simples).
- [x] Vídeos refeitos em 1280x800 (06/12): RuiFinance e Desde Quinta pelas demos com dados fictícios, Estuda10 (antes só imagem) e Dragons. Capturados em pedaços com a página ampliada 1,6x e montados com ffmpeg.
- [ ] Ideraldinho: vídeo e link quando o projeto estiver pronto.
- [ ] Decidir se os clientes aparecem pelo nome (Best Western, HarbourVest) ou seguem genéricos.

## 4. Ideias de interação (por ordem de retorno)

1. **Clique para desmontar.** Clicar no objeto faz os pontos explodirem e voltarem com mola. É o gesto que mais dá vontade de repetir, e é barato de fazer.
2. **Arrastar para girar.** Hoje o objeto segue o mouse; arrastar com inércia (e com o dedo no celular) dá sensação de objeto físico.
3. **Texto que se monta.** O nome no hero começa como pontos soltos e se junta nas letras ao carregar, usando o mesmo amostrador `glifo` da cena.
4. **Indicador de seção.** Uma fileira discreta de pontos na lateral mostrando em qual forma você está, clicável.
5. **Transição entre projetos mais marcada.** Na troca, os pontos passam em fluxo pela tela (como um enxame) antes de formar o próximo objeto.
6. **Detalhes por forma.** O robô pisca e acena quando o mouse chega perto; a moeda gira; as cartas abrem em leque.

## 5. Revisão de 06/12/2026 (referência motionsites.ai)

Feito hoje: vídeo do Dragons regravado com a UI nova; link do Dragons em `dragons.ideraldo.com`; projeto Desde Quinta (app da banda) com forma `nota`; dispersão da nuvem mais suave (`sin²`); borda dos previews no hover com 2px de cobertura.

Comparação com os modelos Dragon Lore, Poetry Club e Dot Portrait do motionsites.ai. O que deixamos passar:

- [x] **Composição de pôster.** Objeto grande no centro, tipografia grande nos cantos sobrepondo a imagem. Hoje é texto à esquerda e objeto à direita.
- [x] **Anotações em volta do objeto.** Rótulos mono curtos com um quadradinho na cor de destaque, presos ao redor da forma de cada seção ("278 cartas", "em uso diário").
- [x] **Pontos de uma cor só**, com variação de densidade e brilho, no lugar da mistura branco, azul e amarelo.
- [x] **Dissolução viva**: a forma fica montada no centro e se desfaz devagar nas bordas o tempo todo.
- [x] **Retrato em pontos no hero**: feito a partir de foto recortada do fundo (`public/retrato.bin`, 14 mil pontos, scripts em `/home/claude/portrait/out/scripts`).

Correções de design e fluidez:

- [x] Largura da coluna dos previews em pixel inteiro (causa real da borda direita sumindo). Hoje contornado com borda + box-shadow.
- [x] Preview em vídeo com hover mas sem clique: tornar clicável (abre o projeto) ou tirar o hover.
- [ ] Padronizar previews (alguns ocupam o quadro todo, outros são uma coluna central com faixas escuras).
- [x] Zona de forma montada calculada pela altura real do conteúdo da seção, não da tela.
- [x] Limitar o giro da forma para ela nunca ficar de perfil.
- [x] Pausar vídeos fora da tela e respeitar `prefers-reduced-motion`.
- [x] Vídeo do Desde Quinta com apelidos e médias reais: Ideraldo confirmou que pode manter.
- [x] `banda.ideraldo.com`: CNAME `banda -> desdequinta.netlify.app` na Hostinger e domínio adicionado na Netlify (06/12).
- [x] Vercel Web Analytics ligado (plano Hobby) e componente no layout.

Fora do visual, a ideia maior que ficou do começo do projeto: **"Pergunte ao Ideraldo"**, um chat com RAG sobre a carreira e os projetos, numa API própria. Só vale depois do site no ar e com feedback.

Também feito em 06/12: sem rótulos acima dos títulos nem números de seção ("Projeto 01"), ícones em SVG no lugar de símbolos Unicode, alvos de toque de 44px, e-mail sem quebra no celular, forma desenhada numa faixa própria no topo de cada seção no celular, preview clicável com botão de pausa e respeito a "reduzir movimento", posições das seções lidas só ao rolar.

Retrato do hero: padrão é `public/retrato.bin` no estilo do Dot Portrait do motionsites (rosto liso sem feições, óculos e cachos acesos), com volume 3D (laterais e nuca, formato de 8 bytes por ponto; gerado por `/home/claude/portrait/alt/scripts/build3d_uniforme.py`), 20% menor e quase sem balanço sozinho; o mouse e o celular giram quase inteiro. Escolhido pelo Ideraldo porque o retrato com olhos e boca em pontos ficava estranho. Versões antigas para comparar: `?retrato=sorrindo`, `?retrato=3d`, `?retrato=2`. A imagem de compartilhamento usa o retrato novo (gerada com /home/claude/portrait/out/scripts/render.py).
