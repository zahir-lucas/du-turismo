// =========================================================
// DU Turismo — comportamento da página
// =========================================================

// 1) COLOQUE AQUI O WHATSAPP REAL (só números, com 55 + DDD).
//    Exemplo: "5575999998888". Enquanto estiver vazio, o WhatsApp
//    abre e a pessoa escolhe o contato manualmente.
const WHATSAPP_NUMERO = "5575987105253";

// 2) Todo botão com o atributo data-whats abre o WhatsApp
//    já com a mensagem escrita nesse atributo.
document.querySelectorAll("[data-whats]").forEach((botao) => {
  botao.addEventListener("click", () => {
    const mensagem = encodeURIComponent(botao.dataset.whats);
    const link = `https://wa.me/${WHATSAPP_NUMERO}?text=${mensagem}`;
    window.open(link, "_blank", "noopener");
  });
});

// 3) Seções aparecem suavemente quando entram na tela.
const observador = new IntersectionObserver(
  (entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add("scroll-visible");
        observador.unobserve(entrada.target); // anima só uma vez
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll(".scroll-enter").forEach((el) => observador.observe(el));

// 3b) Cards entram um de cada vez: cada filho das grades ganha um
//     número (--i) que o CSS usa para atrasar a animação.
document
  .querySelectorAll(".transfer-grid, .tour-grid, .benefit-grid, .social-grid, .steps")
  .forEach((grade) => {
    [...grade.children].forEach((card, indice) => {
      card.classList.add("stagger-item");
      card.style.setProperty("--i", indice);
      observador.observe(card);
    });
  });

// 4c) Foto de passeio ainda não enviada: troca a imagem quebrada por
//     um fundo azul-marinho com o aviso "Foto em breve" (classe no-photo).
document.querySelectorAll(".tour-image").forEach((img) => {
  const semFoto = () => img.closest(".tour-image-wrap").classList.add("no-photo");
  img.addEventListener("error", semFoto);
  if (img.complete && img.naturalWidth === 0) semFoto(); // o erro pode ter passado antes do script
});

// 5) Ao rolar: barra dourada de progresso e cabeçalho que encolhe.
//    requestAnimationFrame junta várias rolagens em um só desenho por quadro.
const barra = document.querySelector(".scroll-progress");
const cabecalho = document.querySelector(".site-header");
let agendado = false;
function aoRolar() {
  const total = document.documentElement.scrollHeight - window.innerHeight;
  const progresso = total > 0 ? window.scrollY / total : 0;
  barra.style.setProperty("--progress", progresso.toFixed(4));
  cabecalho.classList.toggle("is-scrolled", window.scrollY > 40);
  agendado = false;
}
window.addEventListener("scroll", () => {
  if (!agendado) { agendado = true; requestAnimationFrame(aoRolar); }
}, { passive: true });
aoRolar();

// 6) Celular: a barra fixa "Reservar" só sobe quando o botão do topo
//    sai da tela, para não esconder a foto logo de cara.
const botaoDoTopo = document.querySelector(".hero .booking-large");
if (botaoDoTopo) {
  new IntersectionObserver(([entrada]) => {
    document.body.classList.toggle("show-bar", !entrada.isIntersecting);
  }).observe(botaoDoTopo);
}

// 4) Ano do rodapé sempre atualizado.
document.getElementById("ano").textContent = new Date().getFullYear();

// 7) Janela "Ver mais informações" dos passeios (usa o elemento <dialog> do navegador)
document.querySelectorAll("[data-modal]").forEach((botao) => {
  const janela = document.getElementById(botao.dataset.modal);
  if (!janela) return;
  botao.addEventListener("click", () => janela.showModal());          // abre por cima de tudo
  janela.querySelector("[data-close]").addEventListener("click", () => janela.close());
  janela.addEventListener("click", (e) => { if (e.target === janela) janela.close(); }); // clique fora fecha
});

// 8) Carrossel de depoimentos INFINITO: anda sozinho, dá para arrastar, e volta ao início sem "pulo"
document.querySelectorAll(".testi").forEach((bloco) => {
  const trilho = bloco.querySelector(".testi-track");
  const anterior = bloco.querySelector(".testi-prev");
  const proximo = bloco.querySelector(".testi-next");
  const originais = [...trilho.children];

  // Truque do loop infinito: coloca uma CÓPIA da lista logo depois da original.
  // Quando a rolagem termina a 1ª lista, voltamos para o começo — e a 2ª lista é idêntica, então ninguém percebe.
  originais.forEach((li) => {
    const copia = li.cloneNode(true);
    copia.setAttribute("aria-hidden", "true");
    copia.querySelector("button").tabIndex = -1;
    trilho.appendChild(copia);
  });
  const tamanhoLista = () => trilho.children[originais.length].offsetLeft - trilho.children[0].offsetLeft;

  const reduzir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const VELOCIDADE = 75;                                       // pixels por segundo
  let pos = trilho.scrollLeft, pausado = false, visivel = false, retomar, anterior_t = 0;

  const dar_volta = () => {                                    // mantém a posição sempre dentro da 1ª lista (+ margem)
    const L = tamanhoLista();
    if (!L) return;
    if (trilho.scrollLeft >= L) { trilho.scrollLeft -= L; pos = trilho.scrollLeft; }
    else if (trilho.scrollLeft <= 0) { trilho.scrollLeft += L; pos = trilho.scrollLeft; }
  };
  trilho.scrollLeft = 1; pos = 1;
  trilho.addEventListener("scroll", () => { if (pausado) pos = trilho.scrollLeft; dar_volta(); }, { passive: true });

  const quadro = (t) => {
    const dt = Math.min((t - anterior_t) / 1000, 0.1);        // segundos desde o quadro anterior
    anterior_t = t;
    if (!pausado && visivel && !reduzir && !document.getElementById("testi-lightbox")?.open) {
      pos += VELOCIDADE * dt;
      trilho.scrollLeft = pos;
      dar_volta();
    }
    requestAnimationFrame(quadro);
  };
  requestAnimationFrame(quadro);

  const passo = () => trilho.clientWidth * 0.8;
  anterior.addEventListener("click", () => trilho.scrollBy({ left: -passo(), behavior: "smooth" }));
  proximo.addEventListener("click", () => trilho.scrollBy({ left: passo(), behavior: "smooth" }));

  const pausar = () => { pausado = true; clearTimeout(retomar); };
  const voltar = (ms) => { clearTimeout(retomar); retomar = setTimeout(() => { pos = trilho.scrollLeft; pausado = false; }, ms); };
  bloco.addEventListener("mouseenter", pausar);                // mouse em cima = pausa
  bloco.addEventListener("mouseleave", () => voltar(300));
  bloco.addEventListener("touchstart", pausar, { passive: true });
  bloco.addEventListener("touchend", () => voltar(2500), { passive: true });
  bloco.addEventListener("focusin", pausar);
  bloco.addEventListener("focusout", () => voltar(300));
  new IntersectionObserver(([e]) => (visivel = e.isIntersecting), { threshold: 0.2 }).observe(bloco);
});

const lightbox = document.getElementById("testi-lightbox");
if (lightbox) {
  const foto = lightbox.querySelector("img");
  document.querySelectorAll("[data-zoom]").forEach((botao) => {
    botao.addEventListener("click", () => {
      foto.src = botao.dataset.zoom;
      lightbox.showModal();
    });
  });
  lightbox.querySelector("[data-close]").addEventListener("click", () => lightbox.close());
  lightbox.addEventListener("click", (e) => { if (e.target === lightbox) lightbox.close(); });
}
