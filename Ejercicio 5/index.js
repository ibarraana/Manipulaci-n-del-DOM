document.addEventListener('DOMContentLoaded', function() {

    const modal = document.getElementById('modal');
    const botonAbrir = document.getElementById('boton');
    const botonCerrar = document.querySelector('.cerrar');

    botonAbrir.addEventListener('click', () => {
        modal.style.display = 'block';
    });

    botonCerrar.addEventListener('click', () => {
        modal.style.display = 'none';
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            modal.style.display = 'none';
        }
    });
});
