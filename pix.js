
const formulario = document.getElementById("pixForm");

formulario.addEventListener("submit", function(event) {
  event.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const dataNascimento = document.getElementById("dataNascimento").value;

  if (!nome || !dataNascimento) {
    alert("Preencha todos os campos.");
    return;
  }

  const perfilFacebook =
    "https://www.facebook.com/share/1984Cqrb4v/?mibextid=wwXIfr";

  window.location.href = perfilFacebook;
});
