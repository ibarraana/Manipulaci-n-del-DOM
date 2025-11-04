document.addEventListener('DOMContentLoaded', function() {

    const formulario = document.getElementById('formulario')
    const cuerpoTabla = document.getElementById('cuerpo-tabla')
    const encabezados = document.querySelectorAll('th[data-columna]')
    let datos = []
    let ordenAscendente = {
        nombre: true,
        edad: true
    }

    formulario.addEventListener('submit', function(e) {
        e.preventDefault();
        const nombre = document.getElementById('nombre').value
        const edad = document.getElementById('edad').value

        datos.push({ nombre, edad })
        renderizarTabla()

        formulario.reset()
    })

    function renderizarTabla() {
        cuerpoTabla.innerHTML = ''
        datos.forEach(persona => {
            const fila = document.createElement('tr')
            fila.innerHTML = `
                <td>${persona.nombre}</td>
                <td>${persona.edad}</td>
            `
            cuerpoTabla.appendChild(fila)
        })
    }

    encabezados.forEach(encabezado => {
        encabezado.addEventListener('click', () => {
            const columna = encabezado.getAttribute('data-columna')
            datos.sort((a, b) => {
                if (a[columna] < b[columna]) return ordenAscendente[columna] ? -1 : 1
                if (a[columna] > b[columna]) return ordenAscendente[columna] ? 1 : -1
                return 0
            });
            ordenAscendente[columna] = !ordenAscendente[columna];
            renderizarTabla()

           
        })
    })
})
