
const modal = document.getElementById("modalPlanos");

function abrirPlanos() {
  modal.classList.add("active");
}

function fecharPlanos() {
  modal.classList.remove("active");
}

function escolherPlano(plano) {
  window.location.href =
    "pagamento.html?plano=" + plano;
}

modal.addEventListener("click", function(event) {
  if (event.target === modal) {
    fecharPlanos();
  }
});


// Animação dos elementos ao rolar a página

const elementos = document.querySelectorAll(
    ".catalogo h2, .card"
);

const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
            entrada.target.classList.add("visivel");
            observador.unobserve(entrada.target);
        }
    });
}, {
    threshold: 0.15
});

elementos.forEach((elemento) => {
    elemento.classList.add("revelar");
    observador.observe(elemento);
});

