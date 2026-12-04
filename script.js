// =========================================================
// DU Turismo — comportamento da página
// =========================================================

// 1) COLOQUE AQUI O WHATSAPP REAL (só números, com 55 + DDD).
//    Exemplo: "5575999998888". Enquanto estiver vazio, o WhatsApp
//    abre e a pessoa escolhe o contato manualmente.
const WHATSAPP_NUMERO = "";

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

// 4) Ano do rodapé sempre atualizado.
document.getElementById("ano").textContent = new Date().getFullYear();
