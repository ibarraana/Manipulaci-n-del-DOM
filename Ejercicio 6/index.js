document.getElementById("boton1").onclick = function(){
    let panel1 = document.getElementById("panel1")    
    let panel2 = document.getElementById("panel2")
    let panel3 = document.getElementById("panel3")

    panel1.classList = "clase1"
    panel2.classList = "hidden"
    panel3.classList = "hidden"
};

document.getElementById("boton2").onclick = function(){
    let panel1 = document.getElementById("panel1")    
    let panel2 = document.getElementById("panel2")
    let panel3 = document.getElementById("panel3")
    
    panel1.classList = "hidden"
    panel2.classList = "clase2"
    panel3.classList = "hidden"
};

document.getElementById("boton3").onclick = function(){
    let panel1 = document.getElementById("panel1")    
    let panel2 = document.getElementById("panel2")
    let panel3 = document.getElementById("panel3")

    panel1.classList = "hidden"
    panel2.classList = "hidden"
    panel3.classList = "clase3"
};