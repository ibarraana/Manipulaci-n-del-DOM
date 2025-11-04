let textoTitulo = document.getElementById("spnTitulo")

document.getElementById("btnAccionEstilos").onclick = function(){
    textoTitulo.classList.add('estilo-agregar'); 
    textoTitulo.innerHTML = "Hola soy Ana Gabriela Ibarra"
};