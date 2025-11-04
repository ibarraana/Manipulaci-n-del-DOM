document.addEventListener('DOMContentLoaded', function() {

    const preguntasRespuestas = [
        { pregunta: "Por que estoy programando?", respuesta: "Porque me gusta, aunque es dificil me atrae esto" },
        { pregunta: "Que lenguajes me gustan?", respuesta: "Varios, entre ellos Java, Python, JavaScript, C# y demas" },
        { pregunta: "Cuanto tiempo llevo programando?", respuesta: "Y un par de años (no mucho igual), pero le he agarrado el gusto y la mano" }
    ];

    const botones = document.querySelectorAll('.accordion');
    const paneles = document.querySelectorAll('.panel');

    botones.forEach((boton, index) => {
        boton.textContent = preguntasRespuestas[index].pregunta;
        paneles[index].textContent = preguntasRespuestas[index].respuesta;

        boton.addEventListener('click', function() {
            this.classList.toggle('active');
            const panel = this.nextElementSibling;
            panel.style.display = panel.style.display === 'block' ? 'none' : 'block';
        });
    });
});
