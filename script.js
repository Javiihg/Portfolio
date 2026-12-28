const blob = document.querySelector('.blob');

// La burbuja solo vive en el hero: en cuanto se hace scroll hacia abajo
// se desvanece (y reaparece al volver arriba). Umbral bajo a propósito
// para que desaparezca de inmediato al empezar a desplazarse.
const BLOB_HIDE_OFFSET = 120; // px de scroll antes de ocultarla

if (blob) {
    const toggleBlobVisibility = () => {
        blob.classList.toggle('off', window.scrollY > BLOB_HIDE_OFFSET);
    };
    window.addEventListener('scroll', toggleBlobVisibility, { passive: true });
    // Estado inicial: por si la página carga con scroll restaurado
    toggleBlobVisibility();
}

// Movimiento del blob según la posición del ratón
if (blob) {
    document.addEventListener('mousemove', (event) => {
        const { clientX, clientY } = event;
        const centerX = window.innerWidth / 2;
        const centerY = window.innerHeight / 2;

        const moveX = (clientX - centerX) * 0.05;
        const moveY = (clientY - centerY) * 0.05;

        // El centrado (-50%, -50%) vive en el CSS; aquí solo se desplaza
        blob.style.setProperty('--blob-x', moveX + 'px');
        blob.style.setProperty('--blob-y', moveY + 'px');
    });
}

// ---------- Modo oscuro (opcional: si existe el toggle) ----------
const darkModeToggle = document.getElementById('dark-mode-toggle');
const body = document.body;

if (darkModeToggle) {
    if (localStorage.getItem('darkMode') === 'enabled') {
        body.classList.add('dark-mode');
        darkModeToggle.querySelector('i').classList.replace('fa-sun', 'fa-moon');
    }

    darkModeToggle.addEventListener('click', () => {
        body.classList.toggle('dark-mode');
        const icon = darkModeToggle.querySelector('i');

        if (body.classList.contains('dark-mode')) {
            icon.classList.replace('fa-sun', 'fa-moon');
            localStorage.setItem('darkMode', 'enabled');
        } else {
            icon.classList.replace('fa-moon', 'fa-sun');
            localStorage.setItem('darkMode', 'disabled');
        }
    });
}

// ---------- Nav: estado al hacer scroll ----------
const storeNav = document.getElementById('storeNav');

window.addEventListener('scroll', () => {
    if (!storeNav) return;
    storeNav.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

// ---------- Render de proyectos ----------
const productGrid = document.getElementById('productGrid');
const filtersWrap = document.getElementById('filters');

const CATEGORY_LABELS = {};
CATEGORIES.forEach(c => { CATEGORY_LABELS[c.id] = c.label; });

function createProductCard(product) {
    const card = document.createElement('article');
    card.className = 'product-card';
    card.dataset.category = product.category;
    card.dataset.id = product.id;

    const media = document.createElement('div');
    media.className = 'product-media';

    if (product.img) {
        const img = document.createElement('img');
        img.src = product.img;
        img.alt = product.name;
        img.loading = 'lazy';
        media.appendChild(img);
    } else {
        // Sin imagen: placeholder con icono de cubo
        const ph = document.createElement('div');
        ph.className = 'product-placeholder';
        ph.innerHTML = '<i class="fa-solid fa-cube"></i>';
        media.appendChild(ph);
    }

    if (product.video) {
        const video = document.createElement('video');
        video.src = product.video;
        video.muted = true;
        video.loop = true;
        video.playsInline = true;
        video.preload = 'metadata';
        media.appendChild(video);

        card.addEventListener('mouseenter', () => {
            video.play().catch(() => { /* autoplay bloqueado: ignorar */ });
        });
        card.addEventListener('mouseleave', () => {
            video.pause();
        });
    }

    if (product.tag) {
        const tag = document.createElement('span');
        tag.className = 'product-tag';
        tag.textContent = product.tag;
        media.appendChild(tag);
    }

    const info = document.createElement('div');
    info.className = 'product-info';

    const name = document.createElement('h3');
    name.className = 'product-name';
    name.textContent = product.name;

    const cat = document.createElement('p');
    cat.className = 'product-cat';
    cat.textContent = CATEGORY_LABELS[product.category] || product.category;

    if (product.stl) {
        const stl = document.createElement('a');
        stl.className = 'product-stl';
        stl.href = product.stl;
        stl.setAttribute('download', '');
        stl.innerHTML = '<i class="fa-solid fa-cube"></i> STL';
        stl.addEventListener('click', e => e.stopPropagation());
        info.appendChild(stl);
    }

    info.appendChild(name);
    info.appendChild(cat);

    card.appendChild(media);
    card.appendChild(info);

    // Clic en la tarjeta -> lightbox
    card.addEventListener('click', () => openLightbox(product));

    return card;
}

if (productGrid) {
    PRODUCTS.forEach(product => {
        productGrid.appendChild(createProductCard(product));
    });
}

// ---------- Filtros por categoría ----------
// Los botones se generan automáticamente desde CATEGORIES (products.js):
// añade una categoría ahí y aparecerá sola, sin tocar el HTML.
if (filtersWrap) {
    filtersWrap.innerHTML = '';
    CATEGORIES.forEach(cat => {
        const btn = document.createElement('button');
        btn.className = 'filter-btn' + (cat.id === 'todo' ? ' active' : '');
        btn.dataset.category = cat.id;
        btn.textContent = cat.label;
        filtersWrap.appendChild(btn);
    });
}

if (filtersWrap) {
    filtersWrap.addEventListener('click', (e) => {
        const btn = e.target.closest('.filter-btn');
        if (!btn) return;

        filtersWrap.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const cat = btn.dataset.category;
        productGrid.querySelectorAll('.product-card').forEach(card => {
            const show = cat === 'todo' || card.dataset.category === cat;
            card.classList.toggle('hidden', !show);
        });
    });
}

// ---------- Lightbox ----------
const lightbox = document.getElementById('lightbox');
const lightboxContent = document.getElementById('lightboxContent');
const lightboxClose = document.getElementById('lightboxClose');

function openLightbox(product) {
    if (!lightbox || !lightboxContent) return;

    lightboxContent.innerHTML = '';

    if (product.model) {
        // Visor 3D en tiempo real (web component <model-viewer>):
        // rota con el ratón / el dedo, zoom con rueda o pellizco.
        const viewer = document.createElement('model-viewer');
        viewer.setAttribute('src', product.model);
        viewer.setAttribute('camera-controls', '');
        viewer.setAttribute('auto-rotate', '');
        viewer.setAttribute('touch-rotate', '');
        viewer.setAttribute('interaction-prompt', 'none');
        viewer.style.width = 'min(92vw, 900px)';
        viewer.style.height = 'min(70vh, 620px)';
        viewer.style.background = '#fff';
        lightboxContent.appendChild(viewer);
    } else if (product.video) {
        const video = document.createElement('video');
        video.src = product.video;
        video.controls = true;
        video.autoplay = true;
        video.loop = true;
        video.muted = true;
        video.playsInline = true;
        lightboxContent.appendChild(video);
    } else if (product.img) {
        const img = document.createElement('img');
        img.src = product.img;
        img.alt = product.name;
        lightboxContent.appendChild(img);
    } else {
        // Sin medio: aviso con enlace de descarga STL si existe
        const empty = document.createElement('div');
        empty.className = 'lightbox-empty';
        if (product.stl) {
            const a = document.createElement('a');
            a.href = product.stl;
            a.download = '';
            a.innerHTML = '<i class="fa-solid fa-cube"></i> Descargar STL';
            empty.appendChild(a);
        } else {
            empty.textContent = 'Sin vista previa disponible';
        }
        lightboxContent.appendChild(empty);
    }

    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';

    // Detener vídeo tras la transición de cierre
    setTimeout(() => {
        if (lightboxContent) lightboxContent.innerHTML = '';
    }, 500);
}

if (lightbox) {
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });
}

if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
}

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
});

// ---------- Reveal on scroll ----------
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
