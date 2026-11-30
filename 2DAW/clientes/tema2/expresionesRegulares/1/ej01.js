formulario.consultar.addEventListener("click", mostrarDatos);

function mostrarDatos() {
    for (let actor in formulario.actores) {
        if (autor.checked) {
            console.log(actor.value);
        }
    }
}