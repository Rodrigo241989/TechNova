document.addEventListener("DOMContentLoaded", () => {

    // 1. Seleccionar el botón y el cuerpo de la pagina
    const btnDarkMode = document.getElementById('btn-dark-mode');
    const body = document.body;

    // 2 Escuchar el clic en el boton
    btnDarkMode.addEventListener('click', () => {
        // Alternar la clase 'light-mode' en el body
        body.classList.toggle('light-mode');
        
        // Cambiar el icono del botón
        if (body.classList.contains('light-mode')) {
            btnDarkMode.textContent = '☀️'; // Sol para volver a oscuro
        } else {
            btnDarkMode.textContent = '🌙'; // Luna para volver a claro
        }

        console.log("Cambiando tema...");
    })

    // 3. Anicmación al hacer Scroll (Scroll Reveal)
    const elementosRevelar = document.querySelectorAll('.revelar');

    const mostrarElementos = () => {
        const alturaPantalla = window.innerHeight / 1.2;

        elementosRevelar.forEach(elemento => {
            const distanciaElemento = elemento.getBoundingClientRect().top;

            if (distanciaElemento < alturaPantalla) {
                elemento.classList.add('activo')
            }
        });
    };

    //Ejecutar al cargar y al hacer Scroll
    window.addEventListener('scroll', mostrarElementos);
    mostrarElementos();
})