# Plano: publicar e evoluir o ideraldo.com

Estado em 05/12/2026: o código está no GitHub (`Ideraldo/Ideraldo.com`, branch `main`), mas o site ainda não está no ar. O domínio `ideraldo.com` está registrado na Hostinger e mostra a página de domínio estacionado.

## 1. Publicar (Vercel + domínio da Hostinger)

O Ideraldo já usa a Vercel no RuiFinance (`financas.ideraldo.com`), então é o mesmo processo.

1. Vercel: **Add New → Project**, importar `Ideraldo/Ideraldo.com`. O Next.js é detectado sozinho; não mudar build nem output (o projeto usa `output: "export"`).
2. Conferir o primeiro deploy na URL `*.vercel.app` que a Vercel gerar.
3. No projeto, **Settings → Domains**: adicionar `ideraldo.com` e `www.ideraldo.com`.
4. Hostinger, **Domínios → ideraldo.com → DNS**: criar exatamente os registros que a Vercel mostrar (em geral um A para a raiz e um CNAME para `www`). Se houver um registro A do estacionamento, substituir em vez de somar. Não mexer nos registros de `financas` e `banda`.
5. Esperar a propagação e conferir que `https://ideraldo.com` abre o site com HTTPS.

Depois disso, todo `git push` no `main` publica sozinho.

Alternativa sem Vercel: rodar `npm run build` e enviar a pasta `out/` para a hospedagem da Hostinger. Exige reenviar a cada mudança.

## 2. Antes de divulgar o link

Coisas pequenas que fazem diferença quando o link for para recrutador ou LinkedIn:

- [ ] **Imagem de compartilhamento (Open Graph).** Hoje o link colado no LinkedIn ou no WhatsApp aparece sem imagem. Fazer uma de 1200×630 com o nome, o título e um dos objetos de pontos.
- [ ] **Favicon próprio.** Ainda é o ícone padrão do Next.js.
- [ ] **Página 404** no visual do site.
- [ ] **Currículo em PDF** para baixar (PT e EN), com botão no hero e no contato.
- [ ] **Versão em inglês** (`/en`), já que o alvo inclui vagas internacionais.
- [ ] Conferir o site no celular de verdade (desempenho da cena de pontos).

## 3. Conteúdo que falta

- [ ] Retrato do Ideraldo em pontos no hero, no lugar da esfera (depende de uma foto de frente, fundo simples).
- [ ] Vídeos reais gravados da tela para Dragons e RuiFinance (hoje são sequências de capturas). Salvar em `public/shots/<projeto>.mp4`.
- [ ] Ideraldinho: vídeo e link quando o projeto estiver pronto.
- [ ] Decidir se os clientes aparecem pelo nome (Best Western, HarbourVest) ou seguem genéricos.

## 4. Ideias de interação (por ordem de retorno)

1. **Clique para desmontar.** Clicar no objeto faz os pontos explodirem e voltarem com mola. É o gesto que mais dá vontade de repetir, e é barato de fazer.
2. **Arrastar para girar.** Hoje o objeto segue o mouse; arrastar com inércia (e com o dedo no celular) dá sensação de objeto físico.
3. **Texto que se monta.** O nome no hero começa como pontos soltos e se junta nas letras ao carregar, usando o mesmo amostrador `glifo` da cena.
4. **Indicador de seção.** Uma fileira discreta de pontos na lateral mostrando em qual forma você está, clicável.
5. **Transição entre projetos mais marcada.** Na troca, os pontos passam em fluxo pela tela (como um enxame) antes de formar o próximo objeto.
6. **Detalhes por forma.** O robô pisca e acena quando o mouse chega perto; a moeda gira; as cartas abrem em leque.

Fora do visual, a ideia maior que ficou do começo do projeto: **"Pergunte ao Ideraldo"**, um chat com RAG sobre a carreira e os projetos, numa API própria. Só vale depois do site no ar e com feedback.
