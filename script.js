// =====================================================================
// BASE DE DATOS DEL COSMOS (ORBIT) - ASSETS LOCALES WEBP
// =====================================================================
const universeData = {
    sol: {
        title: "El Sol",
        type: "Estrella G2V",
        text: "Nuestra estrella es una esfera colosal de plasma a alta temperatura, tejida por intensos campos magnéticos. Concentra el 99.86% de la masa total del sistema solar y sostiene todo el vecindario planetario.",
        dist: "0 UA (Centro)",
        temp: "5,500 °C / 15M °C",
        mass: "1.989 × 10³⁰ kg",
        diameter: "1,392,700 km",
        gravity: "274 m/s² (28g)",
        period: "230M años (Galáctica)",
        curiosity: "Cada segundo, el núcleo del Sol fusiona 600 millones de toneladas de hidrógeno en helio. Su luz tarda 8 minutos y 20 segundos en llegar a la Tierra.",
        orbitable: true,
        images: [
            { src: "assets/modal/sol-anim.webp", wide: false },
            { src: "assets/modal/sol-photo.webp", wide: false }
        ]
    },
    mercurio: {
        title: "Mercurio",
        type: "Planeta Rocoso",
        text: "El planeta más cercano al Sol y el más pequeño del sistema solar. Carece de atmósfera densa que retenga el calor, sufriendo los contrastes térmicos más extremos del sistema.",
        dist: "0.39 UA (57.9M km)",
        temp: "-180 °C a 430 °C",
        mass: "3.285 × 10²³ kg",
        diameter: "4,879 km",
        gravity: "3.7 m/s² (0.38g)",
        period: "88 días",
        curiosity: "A pesar de su cercanía al Sol, las sondas MESSENGER y Mariner 10 detectaron depósitos de hielo de agua en el fondo de sus cráteres polares en sombra perpetua.",
        orbitable: true,
        images: [
            { src: "assets/modal/mercurio-anim.webp", wide: false },
            { src: "assets/modal/mercurio-photo.webp", wide: false }
        ]
    },
    venus: {
        title: "Venus",
        type: "Planeta Rocoso",
        text: "Gemelo en tamaño de la Tierra convertido en un mundo de presión extrema. Su densa atmósfera de dióxido de carbono genera un efecto invernadero desbocado que supera el calor de Mercurio.",
        dist: "0.72 UA (108.2M km)",
        temp: "465 °C constante",
        mass: "4.867 × 10²⁴ kg",
        diameter: "12,104 km",
        gravity: "8.87 m/s² (0.90g)",
        period: "225 días",
        curiosity: "Venus gira en sentido retrógrado y tan lento que un día venusiano (243 días terrestres) dura más que su propio año solar.",
        orbitable: true,
        images: [
            { src: "assets/modal/venus-anim.webp", wide: false },
            { src: "assets/modal/venus-photo.webp", wide: false }
        ]
    },
    tierra: {
        title: "La Tierra",
        type: "Planeta Habitable",
        text: "El único mundo con vida confirmada en el universo. Posee magnetosfera activa, agua líquida superficial y una atmósfera de nitrógeno y oxígeno en equilibrio térmico.",
        dist: "1.00 UA (149.6M km)",
        temp: "15 °C promedio",
        mass: "5.972 × 10²⁴ kg",
        diameter: "12,742 km",
        gravity: "9.81 m/s² (1g)",
        period: "365.25 días",
        curiosity: "Es el planeta más denso del sistema solar y el único con tectónica de placas activa conocida, clave para estabilizar su clima durante miles de millones de años.",
        orbitable: true,
        images: [
            { src: "assets/modal/tierra-anim.webp", wide: false },
            { src: "assets/modal/tierra-photo.webp", wide: false }
        ]
    },
    luna: {
        title: "La Luna",
        type: "Satélite Natural",
        text: "El único satélite natural de la Tierra. Su rotación síncrona nos muestra siempre la misma cara mientras modera las mareas y estabiliza la inclinación del eje terrestre.",
        dist: "384,400 km",
        temp: "-130 °C a 120 °C",
        mass: "7.342 × 10²² kg",
        diameter: "3,474 km",
        gravity: "1.62 m/s² (0.17g)",
        period: "27.3 días",
        curiosity: "Las huellas de los 12 astronautas del programa Apolo permanecerán intactas millones de años por la ausencia de viento y erosión atmosférica.",
        orbitable: true,
        images: [
            { src: "assets/modal/luna-anim.webp", wide: false },
            { src: "assets/modal/luna-photo.webp", wide: false }
        ]
    },
    marte: {
        title: "Marte",
        type: "Planeta Rocoso",
        text: "El Planeta Rojo, teñido por óxidos de hierro. Sus antiguos cauces fluviales y minerales hidratados muestran que hace 3,500 millones de años albergó ríos, lagos y un océano.",
        dist: "1.52 UA (227.9M km)",
        temp: "-62 °C promedio",
        mass: "6.39 × 10²³ kg",
        diameter: "6,779 km",
        gravity: "3.72 m/s² (0.38g)",
        period: "687 días",
        curiosity: "Alberga el Monte Olimpo (22 km de altitud, tres veces el Everest) y el gigantesco sistema de cañones Valles Marineris.",
        orbitable: true,
        images: [
            { src: "assets/modal/marte-anim.webp", wide: false },
            { src: "assets/modal/marte-photo.webp", wide: false }
        ]
    },
    jupiter: {
        title: "Júpiter",
        type: "Gigante Gaseoso",
        text: "El planeta más masivo del sistema solar: supera en más del doble la masa de todos los demás juntos. Su enorme gravedad desvía cometas y asteroides del sistema interior.",
        dist: "5.20 UA (778.5M km)",
        temp: "-110 °C (Nubes)",
        mass: "1.898 × 10²⁷ kg",
        diameter: "139,820 km",
        gravity: "24.79 m/s² (2.53g)",
        period: "11.86 años",
        curiosity: "Su Gran Mancha Roja es un anticiclón colosal más grande que la Tierra que lleva activo desde hace más de tres siglos.",
        orbitable: true,
        images: [
            { src: "assets/modal/jupiter-anim.webp", wide: false },
            { src: "assets/modal/jupiter-photo.webp", wide: false },
            { src: "assets/modal/jupiter-juno.webp", wide: false }
        ]
    },
    saturno: {
        title: "Saturno",
        type: "Gigante Anillado",
        text: "Famoso por su sistema de anillos de hielo de agua, polvo y roca que se extiende hasta 282,000 km alrededor del planeta.",
        dist: "9.58 UA (1,434M km)",
        temp: "-140 °C promedio",
        mass: "5.683 × 10²⁶ kg",
        diameter: "116,460 km",
        gravity: "10.44 m/s² (1.06g)",
        period: "29.45 años",
        curiosity: "Es el único planeta del sistema solar menos denso que el agua líquida (0.687 g/cm³).",
        orbitable: true,
        images: [
            { src: "assets/modal/saturno-photo.webp", wide: true },
            { src: "assets/modal/saturno-anim.webp", wide: true }
        ]
    },
    urano: {
        title: "Urano",
        type: "Gigante de Hielo",
        text: "Séptimo planeta del sistema solar, compuesto por un manto fluido de agua, metano y amoníaco bajo una atmósfera de hidrógeno, helio y metano que le otorga su tono cian.",
        dist: "19.2 UA (2,870M km)",
        temp: "-224 °C (Mínima)",
        mass: "8.681 × 10²⁵ kg",
        diameter: "50,724 km",
        gravity: "8.69 m/s² (0.89g)",
        period: "84 años",
        curiosity: "Rota prácticamente de costado con una inclinación axial de 98°, provocando estaciones extremas de 21 años seguidos de luz o sombra polar.",
        orbitable: true,
        images: [
            { src: "assets/modal/urano-photo.webp", wide: false },
            { src: "assets/modal/urano-rings.webp", wide: true }
        ]
    },
    neptuno: {
        title: "Neptuno",
        type: "Gigante de Hielo",
        text: "El octavo y más lejano planeta del sistema solar. Un mundo azul profundo azotado por vientos supersónicos de hasta 2,100 km/h, los más veloces conocidos.",
        dist: "30.1 UA (4,495M km)",
        temp: "-200 °C (Nubes)",
        mass: "1.024 × 10²⁶ kg",
        diameter: "49,244 km",
        gravity: "11.15 m/s² (1.14g)",
        period: "164.8 años",
        curiosity: "Fue el primer planeta descubierto por cálculo matemático antes de verse con telescopio, gracias a sus perturbaciones sobre la órbita de Urano.",
        orbitable: true,
        images: [
            { src: "assets/modal/neptuno-photo.webp", wide: false },
            { src: "assets/modal/neptuno-clouds.webp", wide: false }
        ]
    },
    agujero: {
        title: "Sagitario A*",
        type: "Agujero Negro Supermasivo",
        text: "El coloso gravitatorio en el centro de la Vía Láctea, con una masa equivalente a 4.1 millones de soles confinada en un horizonte de sucesos compacto.",
        dist: "26,000 años luz",
        temp: "Cercano al 0 K",
        mass: "4.15M Soles",
        diameter: "44M km (Horizonte)",
        gravity: "Singularidad",
        period: "Estrellas a 8,000 km/s",
        curiosity: "En mayo de 2022, el Event Horizon Telescope publicó la primera imagen directa del gas brillante orbitando alrededor de Sagitario A*.",
        orbitable: false,
        images: [
            { src: "assets/modal/agujero-photo.webp", wide: true }
        ]
    },
    cometa: {
        title: "Cometa 1P/Halley",
        type: "Cometa Periódico",
        text: "Un núcleo helado de agua, metano y amoníaco. Al acercarse al Sol, la radiación sublima sus hielos formando enormes colas luminosas de gas y polvo.",
        dist: "0.58 a 35 UA",
        temp: "-200 °C a 77 °C",
        mass: "2.2 × 10¹⁴ kg",
        diameter: "11 km",
        gravity: "0.001 m/s²",
        period: "75 - 76 años",
        curiosity: "Es el único cometa visible a simple vista que una persona puede ver dos veces en su vida. Regresará en 2061.",
        orbitable: false,
        images: [
            { src: "assets/modal/cometa-photo.webp", wide: true }
        ]
    },
    asteroides: {
        title: "Cinturón de Asteroides",
        type: "Escombros Protoplanetarios",
        text: "Anillo de millones de cuerpos rocosos y metálicos entre Marte y Júpiter: restos primigenios de la nebulosa solar que nunca llegaron a formar un planeta.",
        dist: "2.2 a 3.2 UA",
        temp: "-73 °C promedio",
        mass: "4% de la Luna",
        diameter: "150M km de ancho",
        gravity: "Microgravedad",
        period: "3 a 6 años",
        curiosity: "Casi la mitad de su masa total está concentrada en solo cuatro cuerpos: Ceres, Vesta, Palas e Higía.",
        orbitable: false,
        images: [
            { src: "assets/modal/asteroides-photo.webp", wide: true }
        ]
    },
    nebulosa: {
        title: "Nebulosa de Orión",
        type: "Guardería Estelar (M42)",
        text: "Una de las regiones de formación estelar más activas y cercanas a la Tierra: inmensas nubes de hidrógeno ionizado donde nacen nuevos sistemas planetarios.",
        dist: "1,344 años luz",
        temp: "10,000 °C (Gas)",
        mass: "2,000 Soles",
        diameter: "24 años luz",
        gravity: "Gradiente difuso",
        period: "Millones de años",
        curiosity: "En su interior se han observado más de 150 discos protoplanetarios ('proplyds'), sistemas solares en plena formación.",
        orbitable: false,
        images: [
            { src: "assets/modal/nebulosa-photo.webp", wide: true }
        ]
    }
};

// =====================================================================
// ESTADO GLOBAL Y UTILIDADES
// =====================================================================
let currentImgIndex = 0;
let imgRotationAngle = 0;
let activeObjId = '';
let camTransitionTimer = null;

const speedSteps = [0.5, 1, 3, 8, 15];
let speedIndex = 1;
let currentSpeedMultiplier = 1;

function normalizeText(str) {
    return (str || '')
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .trim();
}

function stopPropagation(e) {
    e.stopPropagation();
}

function isModalOpen() {
    return document.getElementById('zoom-overlay').classList.contains('active');
}

// =====================================================================
// SIDEBAR Y POPOVER DE CAPAS
// =====================================================================
function toggleSidebar() {
    document.getElementById('sidebar').classList.toggle('open');
}

function toggleLayersPopover() {
    const popover = document.getElementById('layers-popover');
    const btn = document.getElementById('btn-layers');
    const isOpen = popover.classList.toggle('open');
    btn.classList.toggle('active', isOpen);
}

// Cerrar popover al hacer clic fuera
document.addEventListener('click', (e) => {
    const popover = document.getElementById('layers-popover');
    if (popover.classList.contains('open') && !e.target.closest('#dock-wrapper')) {
        popover.classList.remove('open');
        document.getElementById('btn-layers').classList.remove('active');
    }
});

// =====================================================================
// ESTADO ORBITAL, VELOCIDAD Y RELOJ COMPACTO
// =====================================================================
let isPaused = false;
function togglePause() {
    isPaused = !isPaused;
    const btn = document.getElementById('btn-pause');
    const icon = document.getElementById('pause-icon');

    if (isPaused) {
        document.body.classList.add('orbits-paused');
        btn.classList.add('paused');
        icon.innerHTML = '<polygon points="6 4 20 12 6 20 6 4"></polygon>';
    } else {
        document.body.classList.remove('orbits-paused');
        btn.classList.remove('paused');
        icon.innerHTML = '<rect x="6" y="4" width="4" height="16" rx="1"></rect><rect x="14" y="4" width="4" height="16" rx="1"></rect>';
    }
}

function cycleSpeed() {
    speedIndex = (speedIndex + 1) % speedSteps.length;
    currentSpeedMultiplier = speedSteps[speedIndex];
    document.documentElement.style.setProperty('--orbit-speed-multiplier', currentSpeedMultiplier);
    document.getElementById('speed-label').textContent = `${currentSpeedMultiplier}x`;
}

// Reloj orbital calibrado a la órbita terrestre (22 s reales a 1x = 365.25 días)
let simEarthDays = 0;
let lastClockTick = performance.now();
const clockTextEl = document.getElementById('sim-clock-text');

setInterval(() => {
    const now = performance.now();
    const dtSec = Math.min(0.5, (now - lastClockTick) / 1000);
    lastClockTick = now;

    if (isPaused || document.hidden) return;

    simEarthDays += dtSec * (365.25 / 22) * currentSpeedMultiplier;
    const years = Math.floor(simEarthDays / 365.25);
    const days = Math.floor(simEarthDays % 365.25);
    if (clockTextEl) {
        clockTextEl.textContent = `${years}a · ${days}d`;
    }
}, 120);

// =====================================================================
// CÁMARA, DRAG (MOUSE & TÁCTIL) Y ZOOM
// =====================================================================
let currentCamX = 60;
let currentCamZ = -12;
let currentZoom = 1.0;

const cameraPresets = {
    '3d': { x: 60, z: -12 },
    '2d': { x: 0, z: 0 },
    'iso': { x: 45, z: 45 },
    'front': { x: 80, z: 0 }
};

function applyCamera(smooth = false) {
    const solarSystem = document.getElementById('solar-system');
    if (smooth) {
        solarSystem.classList.add('smooth-transition');
        clearTimeout(camTransitionTimer);
        camTransitionTimer = setTimeout(() => solarSystem.classList.remove('smooth-transition'), 650);
    }
    document.documentElement.style.setProperty('--cam-x', `${currentCamX.toFixed(1)}deg`);
    document.documentElement.style.setProperty('--cam-z', `${currentCamZ.toFixed(1)}deg`);
    document.documentElement.style.setProperty('--zoom-level', currentZoom.toFixed(2));
}

function setCamera(type, btn) {
    const cam = cameraPresets[type] || cameraPresets['3d'];
    currentCamX = cam.x;
    currentCamZ = cam.z;
    applyCamera(true);

    document.querySelectorAll('.cam-btn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
}

function adjustZoom(amount) {
    currentZoom = Math.max(0.45, Math.min(2.6, currentZoom + amount));
    applyCamera(false);
}

function resetCameraView() {
    stopFollow();
    currentZoom = 1.0;
    setCamera('3d', document.querySelector('.cam-btn[data-cam="3d"]'));
}

// Click & Drag + Táctil
let isDragging = false;
let startX = 0, startY = 0;
let hasDragged = false;
const stageEl = document.getElementById('space-stage');

function isUiTarget(target) {
    return Boolean(
        target.closest('#sidebar') ||
        target.closest('#sidebar-toggle') ||
        target.closest('#dock-wrapper') ||
        target.closest('.search-container') ||
        target.closest('.zoom-overlay') ||
        target.closest('.follow-banner') ||
        target.closest('.sim-clock')
    );
}

function startDrag(clientX, clientY, target) {
    if (isUiTarget(target)) return;
    isDragging = true;
    hasDragged = false;
    startX = clientX;
    startY = clientY;
}

function moveDrag(clientX, clientY) {
    if (!isDragging) return;

    const dx = clientX - startX;
    const dy = clientY - startY;

    if (Math.abs(dx) > 3 || Math.abs(dy) > 3) {
        hasDragged = true;
    }

    currentCamZ += dx * 0.35;
    currentCamX = Math.max(0, Math.min(86, currentCamX - dy * 0.35));

    startX = clientX;
    startY = clientY;

    applyCamera(false);
}

function endDrag() {
    if (!isDragging) return;
    isDragging = false;
    setTimeout(() => { hasDragged = false; }, 50);
}

stageEl.addEventListener('mousedown', (e) => startDrag(e.clientX, e.clientY, e.target));
window.addEventListener('mousemove', (e) => moveDrag(e.clientX, e.clientY));
window.addEventListener('mouseup', endDrag);

stageEl.addEventListener('touchstart', (e) => {
    if (e.touches.length !== 1) return;
    startDrag(e.touches[0].clientX, e.touches[0].clientY, e.target);
}, { passive: true });

window.addEventListener('touchmove', (e) => {
    if (!isDragging || e.touches.length !== 1) return;
    moveDrag(e.touches[0].clientX, e.touches[0].clientY);
}, { passive: true });

window.addEventListener('touchend', endDrag);
window.addEventListener('touchcancel', endDrag);

window.addEventListener('wheel', (e) => {
    if (isModalOpen()) return;
    if (e.target.closest('#sidebar') || e.target.closest('#dock-wrapper')) return;

    e.preventDefault();
    const zoomDelta = e.deltaY > 0 ? -0.09 : 0.09;
    adjustZoom(zoomDelta);
}, { passive: false });

// =====================================================================
// SEGUIMIENTO DE PLANETA EN ÓRBITA (FOLLOW CAMERA)
// =====================================================================
let followedBodyId = null;
let followRafId = null;
let currentPanX = 0;
let currentPanY = 0;
const solarPanEl = document.getElementById('solar-pan');
const followBannerEl = document.getElementById('follow-banner');
const followTargetNameEl = document.getElementById('follow-target-name');

function setPan(x, y, smooth = false) {
    currentPanX = x;
    currentPanY = y;
    if (smooth) {
        solarPanEl.classList.add('smooth-pan');
        setTimeout(() => solarPanEl.classList.remove('smooth-pan'), 620);
    }
    document.documentElement.style.setProperty('--pan-x', `${x.toFixed(1)}px`);
    document.documentElement.style.setProperty('--pan-y', `${y.toFixed(1)}px`);
}

function updateFollowLoop() {
    if (!followedBodyId) {
        followRafId = null;
        return;
    }

    if (!document.hidden && !isModalOpen()) {
        const anchor = document.querySelector(`[data-body="${followedBodyId}"]`);
        if (anchor) {
            const rect = anchor.getBoundingClientRect();
            const errX = (window.innerWidth / 2) - (rect.left + rect.width / 2);
            const errY = (window.innerHeight / 2) - (rect.top + rect.height / 2);
            setPan(currentPanX + errX * 0.14, currentPanY + errY * 0.14, false);
        }
    }

    followRafId = requestAnimationFrame(updateFollowLoop);
}

function followObject(id, targetZoom = 1.75) {
    const data = universeData[id];
    if (!data || !data.orbitable) return;

    followedBodyId = id;
    currentZoom = targetZoom;
    applyCamera(true);

    followTargetNameEl.textContent = data.title;
    followBannerEl.classList.add('active');

    if (!followRafId) {
        followRafId = requestAnimationFrame(updateFollowLoop);
    }
}

function followFromModal() {
    if (!activeObjId) return;
    const idToFollow = activeObjId;
    closeZoom();
    followObject(idToFollow, 1.75);
}

function inspectFollowed() {
    if (followedBodyId) selectObject(followedBodyId);
}

function stopFollow(resetPan = true) {
    followedBodyId = null;
    if (followRafId) {
        cancelAnimationFrame(followRafId);
        followRafId = null;
    }
    followBannerEl.classList.remove('active');
    if (resetPan) setPan(0, 0, true);
}

// =====================================================================
// CAPAS VISUALES Y DESTINO ALEATORIO
// =====================================================================
let meteorsEnabled = true;
let parallaxEnabled = true;

function toggleLayerBtn(layer, btn) {
    const enabled = btn.classList.toggle('active');
    if (layer === 'orbits') {
        document.body.classList.toggle('hide-orbits', !enabled);
    } else if (layer === 'labels') {
        document.body.classList.toggle('hide-labels', !enabled);
    } else if (layer === 'meteors') {
        meteorsEnabled = enabled;
        if (!enabled) meteors = [];
    } else if (layer === 'parallax') {
        parallaxEnabled = enabled;
        if (!enabled) {
            currentTiltX = 0;
            currentTiltY = 0;
            starParallaxX = 0;
            starParallaxY = 0;
            document.documentElement.style.setProperty('--mouse-x', '0deg');
            document.documentElement.style.setProperty('--mouse-y', '0deg');
        }
    }
}

function selectRandomObject() {
    const keys = Object.keys(universeData);
    let randomKey = keys[Math.floor(Math.random() * keys.length)];
    if (randomKey === activeObjId && keys.length > 1) {
        randomKey = keys[(keys.indexOf(randomKey) + 1) % keys.length];
    }
    selectObject(randomKey);
}

// =====================================================================
// MODAL DE INSPECCIÓN Y PESTAÑAS
// =====================================================================
function switchTab(tabId, btn) {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));

    if (btn) btn.classList.add('active');
    const target = document.getElementById(`tab-${tabId}`);
    if (target) target.classList.add('active');
}

function applyModalImage(imageEntry, title) {
    const imgEl = document.getElementById('current-cosmic-img');
    const viewerEl = document.getElementById('image-viewer-3d');
    const src = typeof imageEntry === 'string' ? imageEntry : imageEntry.src;
    const isWide = typeof imageEntry === 'object' && Boolean(imageEntry.wide);

    if (viewerEl) viewerEl.classList.toggle('wide-frame', isWide);

    imgEl.alt = title;
    imgEl.onerror = () => {
        imgEl.onerror = null;
        imgEl.src = 'favicon.svg';
    };
    imgEl.src = src;
}

function selectObject(id) {
    if (hasDragged) return;

    const data = universeData[id];
    if (!data) return;
    activeObjId = id;
    currentImgIndex = 0;
    imgRotationAngle = 0;

    hideTooltip();

    if (window.innerWidth <= 900) {
        document.getElementById('sidebar').classList.remove('open');
    }

    document.getElementById('info-title').innerText = data.title;
    document.getElementById('info-type').innerText = data.type;
    document.getElementById('info-text').innerText = data.text;
    document.getElementById('data-dist').innerText = data.dist;
    document.getElementById('data-temp').innerText = data.temp;
    document.getElementById('data-mass').innerText = data.mass || 'N/A';
    document.getElementById('data-diameter').innerText = data.diameter || 'N/A';
    document.getElementById('data-gravity').innerText = data.gravity || 'N/A';
    document.getElementById('data-period').innerText = data.period || 'N/A';
    document.getElementById('info-curiosity').innerText = data.curiosity || '';

    const followBtn = document.getElementById('btn-follow-modal');
    if (followBtn) followBtn.style.display = data.orbitable ? 'flex' : 'none';

    switchTab('general', document.querySelector('.tab-btn'));

    const imgEl = document.getElementById('current-cosmic-img');
    const viewerEl = document.getElementById('image-viewer-3d');
    const hintEl = document.getElementById('rotation-hint');
    const counterEl = document.getElementById('img-counter');
    const hasMultiple = Array.isArray(data.images) && data.images.length > 1;

    if (hintEl) hintEl.style.display = hasMultiple ? 'flex' : 'none';
    if (counterEl && hasMultiple) counterEl.textContent = `1 / ${data.images.length}`;
    if (viewerEl) viewerEl.classList.toggle('single-image', !hasMultiple);

    applyModalImage(data.images[0], data.title);
    imgEl.style.transform = "rotate(0deg) scale(1)";
    imgEl.style.opacity = "1";

    document.getElementById('zoom-overlay').classList.add('active');
    document.getElementById('space-stage').classList.add('zoomed');
}

function rotateImage() {
    const data = universeData[activeObjId];
    if (!data || !data.images || data.images.length <= 1) return;

    currentImgIndex = (currentImgIndex + 1) % data.images.length;
    const imgEl = document.getElementById('current-cosmic-img');
    const nextEntry = data.images[currentImgIndex];
    const counterEl = document.getElementById('img-counter');
    if (counterEl) counterEl.textContent = `${currentImgIndex + 1} / ${data.images.length}`;

    if (nextEntry.wide) {
        imgEl.style.opacity = "0.25";
        imgEl.style.transform = "scale(0.94)";
        setTimeout(() => {
            applyModalImage(nextEntry, data.title);
            imgEl.style.transform = "scale(1)";
            imgEl.style.opacity = "1";
        }, 180);
    } else {
        const midAngle = imgRotationAngle + 180;
        imgRotationAngle += 360;
        imgEl.style.transform = `rotate(${midAngle}deg) scale(0.9)`;
        imgEl.style.opacity = "0.4";
        setTimeout(() => {
            applyModalImage(nextEntry, data.title);
            imgEl.style.transform = `rotate(${imgRotationAngle}deg) scale(1)`;
            imgEl.style.opacity = "1";
        }, 200);
    }
}

function closeZoom() {
    document.getElementById('zoom-overlay').classList.remove('active');
    document.getElementById('space-stage').classList.remove('zoomed');
    resumeCanvasIfNeeded();
}

// =====================================================================
// BUSCADOR EN TIEMPO REAL
// =====================================================================
function filterSearch() {
    const searchInput = document.getElementById('search-bar');
    const clearBtn = document.getElementById('search-clear-btn');
    const query = normalizeText(searchInput.value);
    const sidebar = document.getElementById('sidebar');
    const menuSections = document.querySelectorAll('#menu-list .menu-section');
    const menuItems = document.querySelectorAll('#menu-list li[data-name]');
    const emptyState = document.getElementById('search-empty');

    if (clearBtn) clearBtn.classList.toggle('visible', query.length > 0);
    if (query) sidebar.classList.add('open');

    let visibleCount = 0;
    menuItems.forEach(item => {
        const name = normalizeText(item.getAttribute('data-name'));
        const label = normalizeText(item.textContent);
        if (!query || name.includes(query) || label.includes(query)) {
            item.style.display = "block";
            visibleCount++;
        } else {
            item.style.display = "none";
        }
    });

    menuSections.forEach(section => {
        if (!query) {
            section.style.display = "block";
            return;
        }
        let next = section.nextElementSibling;
        let hasVisibleChild = false;
        while (next && !next.classList.contains('menu-section')) {
            if (next.hasAttribute('data-name') && next.style.display !== "none") {
                hasVisibleChild = true;
                break;
            }
            next = next.nextElementSibling;
        }
        section.style.display = hasVisibleChild ? "block" : "none";
    });

    if (emptyState) {
        emptyState.style.display = query && visibleCount === 0 ? "block" : "none";
    }
}

function clearSearch() {
    const input = document.getElementById('search-bar');
    input.value = '';
    filterSearch();
    input.focus();
}

document.getElementById('search-bar').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        const firstVisibleBtn = Array.from(document.querySelectorAll('#menu-list li[data-name]'))
            .find(item => item.style.display !== 'none')
            ?.querySelector('button');
        if (firstVisibleBtn) firstVisibleBtn.click();
    }
});

// Atajos de teclado
window.addEventListener('keydown', (e) => {
    const activeTag = document.activeElement?.tagName;
    if (e.key === 'Escape') {
        if (isModalOpen()) {
            closeZoom();
        } else if (followedBodyId) {
            stopFollow();
        } else {
            document.getElementById('sidebar').classList.remove('open');
            document.getElementById('layers-popover').classList.remove('open');
            document.getElementById('btn-layers').classList.remove('active');
        }
    } else if (e.code === 'Space' && activeTag !== 'INPUT' && activeTag !== 'TEXTAREA' && activeTag !== 'BUTTON') {
        if (!isModalOpen()) {
            e.preventDefault();
            togglePause();
        }
    }
});

// =====================================================================
// PARALLAX 3D BAJO DEMANDA
// =====================================================================
let targetTiltX = 0, targetTiltY = 0;
let currentTiltX = 0, currentTiltY = 0;
let starParallaxX = 0, starParallaxY = 0;
let parallaxRafId = null;

function stepParallax() {
    if (!parallaxEnabled || isDragging || document.hidden || isModalOpen()) {
        parallaxRafId = null;
        return;
    }

    const diffX = targetTiltX - currentTiltX;
    const diffY = targetTiltY - currentTiltY;

    if (Math.abs(diffX) > 0.02 || Math.abs(diffY) > 0.02) {
        currentTiltX += diffX * 0.08;
        currentTiltY += diffY * 0.08;
        starParallaxX = currentTiltX * 3.2;
        starParallaxY = -currentTiltY * 3.2;
        document.documentElement.style.setProperty('--mouse-x', `${currentTiltX.toFixed(2)}deg`);
        document.documentElement.style.setProperty('--mouse-y', `${currentTiltY.toFixed(2)}deg`);
        parallaxRafId = requestAnimationFrame(stepParallax);
    } else {
        parallaxRafId = null;
    }
}

window.addEventListener('mousemove', (e) => {
    if (!parallaxEnabled || isDragging || isModalOpen()) return;
    
    const normX = (e.clientX / window.innerWidth) - 0.5;
    const normY = (e.clientY / window.innerHeight) - 0.5;
    
    targetTiltX = normX * 7;
    targetTiltY = -normY * 5;

    if (!parallaxRafId) {
        parallaxRafId = requestAnimationFrame(stepParallax);
    }
}, { passive: true });

// =====================================================================
// TOOLTIP HOLOGRÁFICO
// =====================================================================
const tooltip = document.getElementById('planet-tooltip');
const tooltipName = document.getElementById('tooltip-name');
const tooltipType = document.getElementById('tooltip-type');

function showTooltip(e, name, type) {
    if (isDragging || isModalOpen()) return;
    tooltipName.innerText = name;
    tooltipType.innerText = type;
    tooltip.style.left = `${e.clientX}px`;
    tooltip.style.top = `${e.clientY}px`;
    tooltip.classList.add('visible');
}

function hideTooltip() {
    tooltip.classList.remove('visible');
}

document.querySelectorAll('[data-tooltip-name]').forEach(el => {
    el.addEventListener('mouseenter', (e) => {
        showTooltip(e, el.getAttribute('data-tooltip-name'), el.getAttribute('data-tooltip-type'));
    });
    el.addEventListener('mousemove', (e) => {
        tooltip.style.left = `${e.clientX}px`;
        tooltip.style.top = `${e.clientY}px`;
    }, { passive: true });
    el.addEventListener('mouseleave', hideTooltip);
});

// =====================================================================
// MOTOR ESTELAR REALISTA: 3 CAPAS, RESPLANDOR, DESTELLOS Y DERIVA SUAVE
// =====================================================================
const canvas = document.getElementById('space-canvas');
const ctx = canvas.getContext('2d');
let width = window.innerWidth;
let height = window.innerHeight;
let dpr = Math.min(window.devicePixelRatio || 1, 2);
let cosmosRafId = null;

function resizeCanvas() {
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    initStarField();
}

window.addEventListener('resize', resizeCanvas, { passive: true });

const spectralPalette = [
    { core: '#ffffff', glow: '185, 222, 255' }, // Blanco-azulado (A/B)
    { core: '#dbeeff', glow: '125, 195, 255' }, // Azul estelar (O/B)
    { core: '#ffffff', glow: '220, 232, 255' }, // Blanco puro (F)
    { core: '#fff5df', glow: '255, 224, 165' }, // Dorado suave (G)
    { core: '#ffe2bd', glow: '255, 190, 125' }  // Ámbar cálido (K)
];

let stars = [];
function initStarField() {
    stars = [];
    const area = width * height;
    const total = Math.max(170, Math.min(320, Math.floor(area / 4200)));

    for (let i = 0; i < total; i++) {
        const roll = Math.random();
        let layer, radius, depth, baseAlpha, hasGlow, hasCross;

        if (roll < 0.62) {
            // Capa lejana: polvo estelar nítido
            layer = 0;
            radius = Math.random() * 0.55 + 0.35;
            depth = 0.25;
            baseAlpha = Math.random() * 0.38 + 0.2;
            hasGlow = false;
            hasCross = false;
        } else if (roll < 0.91) {
            // Capa media: estrellas con centelleo orgánico y suave halo
            layer = 1;
            radius = Math.random() * 0.65 + 0.75;
            depth = 0.6;
            baseAlpha = Math.random() * 0.35 + 0.45;
            hasGlow = true;
            hasCross = false;
        } else {
            // Capa cercana: estrellas brillantes con resplandor y destello de 4 puntas
            layer = 2;
            radius = Math.random() * 0.8 + 1.25;
            depth = 1.0;
            baseAlpha = Math.random() * 0.25 + 0.72;
            hasGlow = true;
            hasCross = Math.random() > 0.35;
        }

        const palette = spectralPalette[Math.floor(Math.random() * spectralPalette.length)];
        const driftBase = 0.018 + depth * 0.045;

        stars.push({
            x: Math.random() * width,
            y: Math.random() * height,
            vx: (Math.random() * 0.4 + 0.6) * driftBase,
            vy: (Math.random() * 0.35 - 0.12) * driftBase,
            radius,
            depth,
            baseAlpha,
            phase: Math.random() * Math.PI * 2,
            twinkleSpeed: Math.random() * 0.0022 + 0.0008,
            core: palette.core,
            glow: palette.glow,
            hasGlow,
            hasCross,
            layer
        });
    }
}

resizeCanvas();

// Estrellas fugaces con estela degradada realista
let meteors = [];
function spawnMeteor() {
    if (!meteorsEnabled || document.hidden || isModalOpen()) return;

    const fromLeft = Math.random() > 0.3;
    const startX = fromLeft ? Math.random() * width * 0.85 : width * (0.25 + Math.random() * 0.75);
    const startY = Math.random() * (height * 0.4);
    const angle = fromLeft
        ? (Math.PI / 5) + (Math.random() * 0.25)
        : (Math.PI - Math.PI / 5) - (Math.random() * 0.25);
    const speed = Math.random() * 7 + 12;
    const length = Math.random() * 90 + 100;

    meteors.push({
        x: startX,
        y: startY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        length,
        opacity: 1,
        decay: Math.random() * 0.014 + 0.012
    });
}

function scheduleNextMeteor() {
    const nextTime = Math.random() * 3400 + 2400;
    setTimeout(() => {
        spawnMeteor();
        scheduleNextMeteor();
    }, nextTime);
}
scheduleNextMeteor();

function drawHeroCross(x, y, size, alpha, glowRgb) {
    ctx.save();
    ctx.strokeStyle = `rgba(${glowRgb}, ${alpha * 0.55})`;
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.moveTo(x - size, y);
    ctx.lineTo(x + size, y);
    ctx.moveTo(x, y - size);
    ctx.lineTo(x, y + size);
    ctx.stroke();
    ctx.restore();
}

function renderCosmos(now) {
    if (document.hidden || isModalOpen()) {
        cosmosRafId = null;
        return;
    }

    ctx.clearRect(0, 0, width, height);

    const t = now || performance.now();

    for (let i = 0; i < stars.length; i++) {
        const s = stars[i];

        // Deriva celeste continua y suave
        s.x += s.vx;
        s.y += s.vy;
        if (s.x > width + 20) s.x = -20;
        if (s.x < -20) s.x = width + 20;
        if (s.y > height + 20) s.y = -20;
        if (s.y < -20) s.y = height + 20;

        // Parallax por capa de profundidad
        const px = s.x - starParallaxX * s.depth;
        const py = s.y - starParallaxY * s.depth;

        // Centelleo sinusoidal orgánico
        const twinkle = 0.65 + 0.35 * Math.sin(t * s.twinkleSpeed + s.phase);
        const alpha = Math.max(0.12, Math.min(1, s.baseAlpha * twinkle));

        // Resplandor radial luminoso
        if (s.hasGlow) {
            const glowRadius = s.radius * (s.layer === 2 ? 7.5 : 4.2);
            const grad = ctx.createRadialGradient(px, py, 0, px, py, glowRadius);
            grad.addColorStop(0, `rgba(${s.glow}, ${alpha * 0.65})`);
            grad.addColorStop(0.35, `rgba(${s.glow}, ${alpha * 0.2})`);
            grad.addColorStop(1, `rgba(${s.glow}, 0)`);
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(px, py, glowRadius, 0, Math.PI * 2);
            ctx.fill();
        }

        // Destello sutil en cruz para estrellas brillantes
        if (s.hasCross) {
            drawHeroCross(px, py, s.radius * (4.2 + twinkle * 2.2), alpha, s.glow);
        }

        // Núcleo nítido de la estrella
        ctx.fillStyle = s.core;
        ctx.globalAlpha = alpha;
        ctx.beginPath();
        ctx.arc(px, py, s.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
    }

    // Estrellas fugaces con estela degradada
    if (meteorsEnabled && meteors.length > 0) {
        for (let i = meteors.length - 1; i >= 0; i--) {
            const m = meteors[i];
            m.x += m.vx;
            m.y += m.vy;
            m.opacity -= m.decay;

            if (m.opacity <= 0) {
                meteors.splice(i, 1);
                continue;
            }

            const mag = Math.hypot(m.vx, m.vy);
            const tailX = m.x - (m.vx / mag) * m.length;
            const tailY = m.y - (m.vy / mag) * m.length;

            const tailGrad = ctx.createLinearGradient(m.x, m.y, tailX, tailY);
            tailGrad.addColorStop(0, `rgba(255, 255, 255, ${m.opacity})`);
            tailGrad.addColorStop(0.3, `rgba(120, 230, 255, ${m.opacity * 0.7})`);
            tailGrad.addColorStop(1, 'rgba(0, 180, 255, 0)');

            ctx.strokeStyle = tailGrad;
            ctx.lineWidth = 1.6;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(m.x, m.y);
            ctx.lineTo(tailX, tailY);
            ctx.stroke();

            // Cabeza incandescente con halo
            const headGrad = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, 6);
            headGrad.addColorStop(0, `rgba(255, 255, 255, ${m.opacity})`);
            headGrad.addColorStop(1, 'rgba(120, 230, 255, 0)');
            ctx.fillStyle = headGrad;
            ctx.beginPath();
            ctx.arc(m.x, m.y, 6, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    cosmosRafId = requestAnimationFrame(renderCosmos);
}

function resumeCanvasIfNeeded() {
    if (!cosmosRafId && !document.hidden && !isModalOpen()) {
        cosmosRafId = requestAnimationFrame(renderCosmos);
    }
}

document.addEventListener('visibilitychange', () => {
    lastClockTick = performance.now();
    if (!document.hidden) resumeCanvasIfNeeded();
});

resumeCanvasIfNeeded();
