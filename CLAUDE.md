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

## Vídeo de fundo do topo (hero)
- Desktop: `media/hero-praia.mp4` (1280×720, 8 s em loop, a partir da foto do farol, ~0,5 MB). Capa: `media/hero-praia-poster.jpg`.
- Celular (até 700px): `media/hero-praia-mobile.mp4` (720×1280, 8 s em loop, recorte vertical do farol, ~0,35 MB) com capa `media/hero-praia-mobile-poster.jpg`. Escolhido por `<source media=...>` no HTML e pelo `script.js` (item 4b).
- Camadas do topo: foto (`.hero-photo`) → vídeo (`.hero-video`) → camada azul-marinho (`.hero::after`, opacidade 0,82 → 0,72) → conteúdo.
- Se o vídeo não carregar, o script (`script.js`, item 4b) remove o elemento e a foto continua. Com "reduzir movimento" ativo, o CSS esconde o vídeo.
- Para trocar o vídeo, substitua o `.mp4` mantendo o nome, ou ajuste o `<source>` no HTML.
