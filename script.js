const formulario = document.getElementById("formContato");
const modal = document.getElementById("modal");
const fecharModal = document.getElementById("fecharModal");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    modal.style.display = "flex";

    formulario.reset();
});

fecharModal.addEventListener("click", function() {

    modal.style.display = "none";

});