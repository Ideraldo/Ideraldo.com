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
