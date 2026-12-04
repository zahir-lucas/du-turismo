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

// 4b) Vídeo de fundo do topo: se não carregar, remove o elemento e a
//     foto de fundo continua visível no lugar.
const videoDoTopo = document.querySelector(".hero-video");
if (videoDoTopo) {
  // O erro de arquivo dispara no <source>, não no <video>.
  // Só a última fonte (a de fallback) decide: se a do celular falhar,
  // o navegador tenta a do desktop antes de desistir.
  const fontes = videoDoTopo.querySelectorAll("source");
  const remover = () => videoDoTopo.remove();
  fontes[fontes.length - 1].addEventListener("error", remover);
  // Celular: a capa (poster) também é a versão vertical.
  if (window.matchMedia("(max-width: 700px)").matches) {
    videoDoTopo.poster = "media/hero-praia-mobile-poster.jpg";
  }
  // Se o arquivo falhou antes deste script rodar (ex.: arquivo local ausente),
  // o evento já passou. NETWORK_NO_SOURCE (3) indica que nenhuma fonte serviu.
  if (videoDoTopo.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) remover();
}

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
