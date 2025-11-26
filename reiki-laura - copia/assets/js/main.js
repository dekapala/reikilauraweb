// Inicializar Lucide icons
lucide.createIcons();

// Tab system
function openTab(tabName) {
    // Ocultar todos los tabs
    document.querySelectorAll('.service-content').forEach(el =>
        el.classList.remove('active')
    );
    document.querySelectorAll('.tab-btn').forEach(el =>
        el.classList.remove('active')
    );
    // Mostrar tab seleccionado
    document.getElementById(tabName).classList.add('active');
    // Encontrar el botón que llamó a la función y activarlo
    // Nota: event.currentTarget funciona si se pasa el evento, pero aquí lo hacemos buscando el botón
    const buttons = document.querySelectorAll('.tab-btn');
    buttons.forEach(btn => {
        if (btn.getAttribute('onclick').includes(tabName)) {
            btn.classList.add('active');
        }
    });
}

// Audio player
const bgMusic = document.getElementById('bgMusic');
let isPlaying = false;
function toggleAudio() {
    if (isPlaying) {
        bgMusic.pause();
    } else {
        bgMusic.volume = 0.3;
        bgMusic.play().catch(e => console.log("Audio play failed:", e));
    }
    isPlaying = !isPlaying;
}

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});
