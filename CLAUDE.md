# DU Turismo — landing page

Landing page de alta conversão da **DU Turismo** (@duturismo_msp): passeios, transfers e excursões em Morro de São Paulo – BA.
Clonada do projeto Lovable "Screenshot to Pixel" em 04/12/2026 e reescrita como site estático (HTML + CSS + JS puro, sem build).

## Arquivos
- `index.html` — todo o conteúdo, seção por seção (comentários marcam cada uma)
- `styles.css` — estilos; cores no topo em `:root`; responsivo em `@media (max-width: 1000px)` e `(max-width: 700px)`
- `script.js` — botões de WhatsApp, animações ao rolar (cards em sequência, barra de progresso, cabeçalho que encolhe, barra de reserva no celular), ano do rodapé
- Animações: seção 9 do `styles.css`; todas desligam com "reduzir movimento" do sistema
- `media/` — fotos (ver `media/LEIA-ME.txt`)

## Identidade
- Fonte: Montserrat na página inteira (Google Fonts, pesos 500 e 700). Textos grandes `--weight-big` (700, bold), textos pequenos `--weight-small` (500, medium)
- Azul-marinho `#0F2447` (`--navy`/`--primary`), dourado `#E4B95B` (`--gold`/`--action`/`--sun`), azul clarinho `--secondary` (fundos), verde `--whatsapp`

## Como funcionam os botões de WhatsApp
Qualquer elemento com `data-whats="mensagem"` abre `wa.me/<número>?text=<mensagem>`. O número fica em `WHATSAPP_NUMERO` no `script.js`.

## Pendências / placeholders
- [x] WhatsApp: (75) 98710-5253 → `WHATSAPP_NUMERO = "5575987105253"` no `script.js`; o letreiro do hero é um link direto (`<a href="https://wa.me/...">`) com a mensagem "Olá, quero saber sobre as casas para virada."
- [ ] Fotos em `media/` são ilustrativas (vindas do Lovable) — trocar por fotos reais/drone
- [ ] Seção "Memórias de quem viveu" (#memorias): 3 blocos de foto/vídeo e 3 depoimentos são placeholders — substituir pelas provas sociais reais
- [ ] Excursão de 10/12: confirmar destino e data
- [ ] Passeios: duração e inclusões estão "a confirmar"

## Diferenças em relação ao Lovable
- O FAQ usava o componente Accordion (React/Radix); agora usa `<details>`/`<summary>`, que abre e fecha sem JavaScript.
- Os botões eram componentes shadcn/Tailwind; viraram as classes `.btn`, `.btn-action`, `.btn-outline`, `.btn-link`.
- Só a mensagem dos passeios ("Olá! Vim pelo site e quero reservar o passeio: X") veio do código original; as mensagens dos outros botões foram escritas na cópia (NOTA: texto estimado).
- O selo "Edit with Lovable" foi removido.

## Passeios e preços
- Seção #passeios no estilo "Pacotes e valores": fundo branco com letras azul-marinho, coluna de apresentação à esquerda (botão "Montar orçamento") e cards brancos à direita. Tudo em Montserrat (padrão do site).
- 7 cards, nesta ordem: Volta à Ilha R$ 350,00 · Excursão Xique-Xique → Morro (destaque dourado, R$ 960,00/pessoa, ida 10/12 volta 13/12) · Passeio Privativo (a partir de R$ 2.500 a lancha) · Gamboa R$ 100,00 · Quadriciclo R$ 700,00 · Buggy R$ 700,00 · Jet Ski a combinar.
- Dados da excursão vieram da imagem de referência enviada pelo usuário; demais valores, da tabela de @duturismo_msp (04/12/2026). Para mudar um preço, editar `.tour-price-value` do card.
- Fotos: cada card aponta para `media/<nome>.jpg` (excursao, island, privativo, beach, quadriciclo, buggy, jetski). Sem o arquivo, o `script.js` (item 4c) mostra "Foto em breve".
- Responsivo: 4 colunas no desktop; ≤1100px apresentação em cima; ≤900px 2 colunas; ≤768px carrossel horizontal com `scroll-snap`.

## Vídeo de fundo (CTA final)
- Seção "Sua viagem para Morro começa com uma mensagem." usa `media/mensagem-fundo.mp4` (mudo, loop, sem áudio, vertical 512×910) com poster `media/mensagem-fundo.jpg` e camada azul-marinho por cima. Oculto com `prefers-reduced-motion`. Para trocar, substituir os dois arquivos mantendo os nomes.

## Janela "Ver mais informações" (Volta à Ilha)
- Os cards Volta à Ilha (`info-volta-ilha`) e Passeio Privativo (`info-privativo`) têm o botão `.tour-more[data-modal="info-volta-ilha"]`, que abre o `<dialog id="info-volta-ilha">` (fim do `index.html`) com roteiro, informações rápidas, incluso/não incluso e botão de WhatsApp. Para outro passeio: copiar o `<dialog>` com novo id e usar o mesmo id no `data-modal` do botão (o `script.js`, item 7, já cobre qualquer um).

## Memórias (depoimentos)
- `#memorias` = carrossel `.testi` com 34 prints de WhatsApp em `media/depoimentos/01–34.jpg` (800px de largura, teclado cortado).
- Carrossel INFINITO (script.js item 8): a lista é clonada e uma animação `requestAnimationFrame` (45 px/s) rola sozinha, voltando ao início sem pulo; pausa com mouse/toque/foco e retoma depois; dá para arrastar. Sem scroll-snap. Setas `.testi-prev/.testi-next` só em dispositivos com mouse; clique no print abre `#testi-lightbox` (`data-zoom`).
- Para adicionar um depoimento: copie um `<li class="testi-item">` e troque o número do arquivo.
