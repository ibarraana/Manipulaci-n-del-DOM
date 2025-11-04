let txtNombre = document.getElementById("txtNombre");
let listaNombres = ["Ana", "Gabriela", "Maria", "Juana", "Yohana", "Paula", "Melisa",
        "Maria", "Marcelo", "Mario", "Juan", "Pedro"];

txtNombre.addEventListener("input", function() {
    let valor = txtNombre.value.toLowerCase(); 
    filtrarNombres(valor);

});

function cargarTabla(nombres) {
    let listaUsuarios = document.getElementById("listaUsuarios");

    if (listaUsuarios) {

        listaUsuarios.innerHTML = "";

        nombres.forEach((nombre) => {
            listaUsuarios.innerHTML += `
            <tr class="border-b">
                <td>${nombre}</td>
            </tr>
            `
        })
    }
}

function filtrarNombres(texto) {
    let nombresFiltrados = listaNombres.filter(nombre =>
        nombre.toLowerCase().includes(texto)
    )
    
    cargarTabla(nombresFiltrados)
}

cargarTabla(listaNombres)
