/**
 * Función unificada para abrir el modal con Video o Galería de fotos.
 * @param {string} titulo - Título de la categoría.
 * @param {string} texto - Descripción del talento.
 * @param {string} img - URL de la imagen principal.
 * @param {string|Array} media - URL del video (string) O lista de fotos (array).
 */
function abrirModal(titulo, texto, img, media) {
    // 1. Obtener elementos
    const modal = document.getElementById("modal");
    const videoModal = document.getElementById("videoModal");
    const contenedorFotos = document.getElementById("contenedorFotosExtra");

    // 2. Asignar contenido básico
    document.getElementById("tituloModal").innerHTML = titulo;
    document.getElementById("textoModal").innerHTML = texto;
    document.getElementById("imagenModal").src = img;

    // 3. Limpiar estado previo
    videoModal.src = "";
    videoModal.style.display = "none";
    contenedorFotos.innerHTML = "";

    // 4. Lógica Inteligente (Detectar si es Video o Galería)
    if (Array.isArray(media)) {
        // Es una Galería
        contenedorFotos.style.display = "grid";
        media.forEach(foto => {
            contenedorFotos.innerHTML += `<img src="${foto}" style="width:100%; border-radius:10px; border:1px solid #39ff14; margin-bottom:10px;">`;
        });
    } else if (typeof media === 'string' && media.includes("youtube")) {
        // Es un Video
        videoModal.style.display = "block";
        videoModal.src = media + "?autoplay=1&rel=0";
    }

    // 5. Mostrar Modal
    modal.style.display = "flex";
}

/**
 * Función para cerrar el modal y limpiar el reproductor.
 */
function cerrarModal() {
    const modal = document.getElementById("modal");
    const videoModal = document.getElementById("videoModal");

    modal.style.display = "none";
    videoModal.src = ""; // Detiene el video al cerrar
}

// Cerrar al hacer clic fuera del contenido
window.onclick = function(event) {
    const modal = document.getElementById("modal");
    if (event.target == modal) {
        cerrarModal();
    }
};

// js/translator.js
function toggleLanguage() {
    const btn = document.getElementById('langBtn');
    const elements = document.querySelectorAll('.translate');
    
    // Verificamos si actualmente estamos en español
    const isSpanish = btn.innerText === 'ESPAÑOL';

    elements.forEach(el => {
        // Cambiamos el texto al idioma opuesto definido en los data attributes
        el.innerText = isSpanish ? el.getAttribute('data-en') : el.getAttribute('data-es');
    });

    // Cambiamos el texto del botón
    btn.innerText = isSpanish ? 'ENGLISH' : 'ESPAÑOL';
    
    // Guardamos la preferencia para que no se reinicie al cambiar de página
    localStorage.setItem('lang', isSpanish ? 'en' : 'es');
}

// Esto hace que al cargar CUALQUIER página, se mantenga el idioma elegido
document.addEventListener('DOMContentLoaded', () => {
    const savedLang = localStorage.getItem('lang');
    if (savedLang === 'en') {
        const btn = document.getElementById('langBtn');
        // Forzamos el cambio si el usuario había elegido inglés antes
        toggleLanguage();
    }
});