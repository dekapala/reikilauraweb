// Inicialización principal
const initLucide = () => {
  if (window.lucide) {
    window.lucide.createIcons();
  }
};

document.addEventListener('DOMContentLoaded', () => {
  initLucide();
  setupSmoothScroll();
  setupTabs();
  setupAudio();
  setupMobileMenu();
  setupLazyLoading();
  setupYear();
  setupConsoleEasterEgg();
});

// Navegación suave
function setupSmoothScroll() {
  const links = document.querySelectorAll('a[href^="#"]');
  links.forEach(link => {
    link.addEventListener('click', event => {
      const targetId = link.getAttribute('href');
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        event.preventDefault();
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

// Tabs de servicios
function setupTabs() {
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');
  tabButtons.forEach(button => {
    button.addEventListener('click', () => {
      const target = button.dataset.target;
      tabButtons.forEach(btn => {
        btn.classList.toggle('active', btn === button);
        btn.setAttribute('aria-selected', btn === button);
      });
      tabPanels.forEach(panel => {
        panel.classList.toggle('active', panel.id === target);
        panel.setAttribute('hidden', panel.id !== target);
      });
      showToast(`Mostrando: ${button.textContent}`);
    });
  });
}

// Audio ambiente
function setupAudio() {
  const audio = document.getElementById('ambientAudio');
  const toggle = document.getElementById('audioToggle');
  if (!audio || !toggle) return;

  let isPlaying = false;
  toggle.addEventListener('click', () => {
    if (!isPlaying) {
      audio.play().then(() => {
        isPlaying = true;
        toggle.setAttribute('aria-pressed', 'true');
        showToast('Audio ambiente activado');
      }).catch(() => showToast('No se pudo reproducir el audio')); 
    } else {
      audio.pause();
      isPlaying = false;
      toggle.setAttribute('aria-pressed', 'false');
      showToast('Audio en pausa');
    }
  });
}

// Toast notifications
function showToast(message) {
  const container = document.getElementById('toastContainer');
  if (!container) return;
  const toast = document.createElement('div');
  toast.className = 'toast glass';
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(-6px)';
  }, 2600);
  setTimeout(() => toast.remove(), 3200);
}

// Menú móvil
function setupMobileMenu() {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.getElementById('primary-nav');
  if (!toggle || !nav) return;
  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });
}

// Lazy loading simple
function setupLazyLoading() {
  const lazyImages = document.querySelectorAll('img[loading="lazy"]');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.getAttribute('src');
        observer.unobserve(img);
      }
    });
  }, { rootMargin: '50px' });

  lazyImages.forEach(img => observer.observe(img));
}

// Año dinámico
function setupYear() {
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}

// Mensaje oculto
function setupConsoleEasterEgg() {
  console.info('%cReiki Laura', 'color: #D4AF37; font-size: 16px;');
}
