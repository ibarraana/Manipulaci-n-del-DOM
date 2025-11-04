document.getElementById("btnValidar").onclick = function(event){

    event.preventDefault()

    let txtNombre = document.getElementById("txtNombre").value
    let txtEmail = document.getElementById("txtEmail").value
    
    let pNombre = document.getElementById("pNombre")
    let pEmail = document.getElementById("pEmail")
   
    let controlNombre = ValidacionNombre(txtNombre)

    let controlEmail = ValidacionEmail(txtEmail)

    if(!controlNombre)
        pNombre.innerHTML = "Nombre no valido!"
    else
        pNombre.innerHTML = ""

    if(!controlEmail) 
        pEmail.innerHTML = "Email no valido!"        
    else
        pEmail.innerHTML = ""        

    let textoAlert = (controlEmail && controlNombre) ? "Correcto" : "Hay errores"    
    alert(textoAlert)
}

function ValidacionNombre(nombre) {
    return (nombre.length > 3)
}

function ValidacionEmail(email) {
    // Esto lo saque de esta pagina
    // https://mailtrap.io/blog/javascript-email-validation/
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (emailRegex.test(email)) {
        return true
    } else {
        return false
    }
}

