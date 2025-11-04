let contador = 0

document.getElementById("btnSumar").onclick = function(){
    contador++
    document.getElementById("contador").innerHTML = contador
};

document.getElementById("btnRestar").onclick = function(){
    contador--
    document.getElementById("contador").innerHTML = contador
};

document.getElementById("btnReset").onclick = function(){
    contador = 0
    document.getElementById("contador").innerHTML = contador
};