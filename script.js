// =====================================================================
// BASE DE DATOS ENRIQUECIDA DEL COSMOS (ORBIT) - ASSETS LOCALES WEBP
// =====================================================================
const universeData = {
    sol: {
        title: "El Sol",
        type: "Estrella de Tipo Espectral G2V",
        text: "Nuestra estrella es una esfera colosal de plasma a alta temperatura, tejida por intensos campos magnéticos. Concentra el 99.86% de la masa total del sistema solar y sostiene mecánicamente todo el vecindario planetario.",
        dist: "0 UA (Centro del Sistema)",
        temp: "5,500 °C (Superficie) / 15M °C (Núcleo)",
        mass: "1.989 × 10³⁰ kg (333,000 Tierras)",
        diameter: "1,392,700 km",
        diameterKm: 1392700,
        gravity: "274 m/s² (28g)",
        gravityMs2: 274,
        period: "230 millones de años (Órbita Galáctica)",
        curiosity: "Cada segundo, el núcleo del Sol fusiona 600 millones de toneladas de hidrógeno en helio, liberando la energía que sostiene la vida en la Tierra. Su luz tarda 8 minutos y 20 segundos en alcanzarnos.",
        orbitable: true,
        thumb: "assets/orbit/sol.webp",
        images: [
            { src: "assets/modal/sol-anim.webp", wide: false },
            { src: "assets/modal/sol-photo.webp", wide: false }
        ]
    },
    mercurio: {
        title: "Mercurio",
        type: "Planeta Rocoso Telúrico",
        text: "El planeta más cercano al Sol y el más pequeño del sistema solar. Carece de atmósfera densa que retenga el calor, sufriendo los contrastes de temperatura más brutales del sistema planetario.",
        dist: "0.39 UA (57.9M km)",
        temp: "-180 °C a 430 °C",
        mass: "3.285 × 10²³ kg (0.055 Tierras)",
        diameter: "4,879 km",
        diameterKm: 4879,
        gravity: "3.7 m/s² (0.38g)",
        gravityMs2: 3.7,
        period: "88 días terrestres",
        curiosity: "A pesar de estar pegado al Sol, las sondas MESSENGER y Mariner 10 detectaron depósitos de hielo de agua en el fondo de sus cráteres polares permanentemente en sombra.",
        orbitable: true,
        thumb: "assets/orbit/mercurio.webp",
        images: [
            { src: "assets/modal/mercurio-anim.webp", wide: false },
            { src: "assets/modal/mercurio-photo.webp", wide: false }
        ]
    },
    venus: {
        title: "Venus",
        type: "Planeta Rocoso con Efecto Invernadero Extremo",
        text: "Gemelo en tamaño de la Tierra pero convertido en un infierno de presión y ácido. Su densa atmósfera de dióxido de carbono genera un efecto invernadero desbocado que supera al calor de Mercurio.",
        dist: "0.72 UA (108.2M km)",
        temp: "465 °C constante",
        mass: "4.867 × 10²⁴ kg (0.815 Tierras)",
        diameter: "12,104 km",
        diameterKm: 12104,
        gravity: "8.87 m/s² (0.90g)",
        gravityMs2: 8.87,
        period: "225 días terrestres",
        curiosity: "Venus rota en sentido contrario a la mayoría de los planetas (rotación retrógrada) y de forma tan pausada que un día en Venus (243 días terrestres) dura más que todo su año solar.",
        orbitable: true,
        thumb: "assets/orbit/venus.webp",
        images: [
            { src: "assets/modal/venus-anim.webp", wide: false },
            { src: "assets/modal/venus-photo.webp", wide: false }
        ]
    },
    tierra: {
        title: "La Tierra",
        type: "Planeta Rocoso Habitado",
        text: "El único oasis con vida confirmada en el universo. Posee una magnetosfera activa, agua líquida en abundancia y una atmósfera compuesta de nitrógeno y oxígeno en perfecto balance térmico.",
        dist: "1.00 UA (149.6M km)",
        temp: "15 °C promedio (-89 °C a 57 °C)",
        mass: "5.972 × 10²⁴ kg",
        diameter: "12,742 km",
        diameterKm: 12742,
        gravity: "9.807 m/s² (1g)",
        gravityMs2: 9.807,
        period: "365.25 días terrestres",
        curiosity: "La Tierra es el planeta más denso del sistema solar y el único con placas tectónicas activas conocidas, las cuales reciclan carbono y estabilizan el clima a lo largo de eones.",
        orbitable: true,
        thumb: "assets/orbit/tierra.webp",
        images: [
            { src: "assets/modal/tierra-anim.webp", wide: false },
            { src: "assets/modal/tierra-photo.webp", wide: false }
        ]
    },
    luna: {
        title: "La Luna",
        type: "Satélite Natural Terrestre",
        text: "El único satélite de la Tierra. Mantiene bloqueada su rotación por marea gravitacional, mostrando siempre la misma cara hacia nuestro planeta mientras estabiliza el eje terrestre.",
        dist: "384,400 km de la Tierra",
        temp: "-130 °C a 120 °C",
        mass: "7.342 × 10²² kg (0.012 Tierras)",
        diameter: "3,474 km",
        diameterKm: 3474,
        gravity: "1.62 m/s² (0.166g)",
        gravityMs2: 1.62,
        period: "27.3 días terrestres",
        curiosity: "Las huellas dejadas por los 12 astronautas del programa Apolo permanecerán intactas durante millones de años gracias a la ausencia de viento, lluvia o erosión atmosférica.",
        orbitable: true,
        thumb: "assets/orbit/luna.webp",
        images: [
            { src: "assets/modal/luna-anim.webp", wide: false },
            { src: "assets/modal/luna-photo.webp", wide: false }
        ]
    },
    marte: {
        title: "Marte",
        type: "Planeta Rocoso Desértico",
        text: "El 'Planeta Rojo', teñido por óxidos férricos. Sus antiguos lechos fluviales y minerales hidratados demuestran que hace 3,500 millones de años albergó ríos, lagos y un océano boreal.",
        dist: "1.52 UA (227.9M km)",
        temp: "-62 °C promedio",
        mass: "6.39 × 10²³ kg (0.107 Tierras)",
        diameter: "6,779 km",
        diameterKm: 6779,
        gravity: "3.72 m/s² (0.38g)",
        gravityMs2: 3.72,
        period: "687 días terrestres",
        curiosity: "Alberga el volcán más imponente conocido, el Monte Olimpo (22 km de altitud, tres veces la altura del Everest), y el gigantesco cañón Valles Marineris.",
        orbitable: true,
        thumb: "assets/orbit/marte.webp",
        images: [
            { src: "assets/modal/marte-anim.webp", wide: false },
            { src: "assets/modal/marte-photo.webp", wide: false }
        ]
    },
    jupiter: {
        title: "Júpiter",
        type: "Gigante Gaseoso Joviano",
        text: "El rey indiscutible de los planetas. Posee más del doble de la masa de todos los demás cuerpos juntos. Su potente gravedad actúa como un escudo cósmico que desvía cometas peligrosos.",
        dist: "5.20 UA (778.5M km)",
        temp: "-110 °C (Nivel de nubes)",
        mass: "1.898 × 10²⁷ kg (318 Tierras)",
        diameter: "139,820 km",
        diameterKm: 139820,
        gravity: "24.79 m/s² (2.53g)",
        gravityMs2: 24.79,
        period: "11.86 años terrestres",
        curiosity: "Su famosa 'Gran Mancha Roja' es un anticiclón titánico en el que cabría la Tierra entera. Lleva observándose ininterrumpidamente desde hace más de tres siglos.",
        orbitable: true,
        thumb: "assets/orbit/jupiter.webp",
        images: [
            { src: "assets/modal/jupiter-anim.webp", wide: false },
            { src: "assets/modal/jupiter-photo.webp", wide: false },
            { src: "assets/modal/jupiter-juno.webp", wide: false }
        ]
    },
    saturno: {
        title: "Saturno",
        type: "Gigante Gaseoso Anillado",
        text: "La joya del cosmos. Su complejo sistema de anillos está formado por miles de millones de fragmentos de hielo de agua pura, polvo y rocas que se extienden hasta 282,000 km.",
        dist: "9.58 UA (1,434M km)",
        temp: "-140 °C promedio",
        mass: "5.683 × 10²⁶ kg (95 Tierras)",
        diameter: "116,460 km",
        diameterKm: 116460,
        gravity: "10.44 m/s² (1.06g)",
        gravityMs2: 10.44,
        period: "29.45 años terrestres",
        curiosity: "Saturno es el único planeta del sistema solar cuya densidad media es menor que la del agua (0.687 g/cm³). Si encontráramos un océano cósmico gigante, ¡Saturno flotaría!",
        orbitable: true,
        thumb: "assets/orbit/saturno.webp",
        images: [
            { src: "assets/modal/saturno-photo.webp", wide: true },
            { src: "assets/modal/saturno-anim.webp", wide: true }
        ]
    },
    urano: {
        title: "Urano",
        type: "Gigante de Hielo",
        text: "Séptimo planeta del sistema solar, un gigante de hielo situado a 2,870 millones de kilómetros del Sol, sin superficie sólida. Su interior está compuesto por un denso fluido de agua, metano y amoníaco sobre un núcleo rocoso, con una atmósfera de hidrógeno, helio y metano que le da su tono cian.",
        dist: "19.2 UA (2,870M km)",
        temp: "-224 °C (Mínima registrada)",
        mass: "8.681 × 10²⁵ kg (14.5 Tierras)",
        diameter: "50,724 km",
        diameterKm: 50724,
        gravity: "8.69 m/s² (0.89g)",
        gravityMs2: 8.69,
        period: "84 años terrestres",
        curiosity: "Urano gira prácticamente tumbado sobre su órbita con una inclinación axial de casi 98°, provocando estaciones extremas de 21 años seguidos de luz solar o completa oscuridad en cada polo.",
        orbitable: true,
        thumb: "assets/orbit/urano.webp",
        images: [
            { src: "assets/modal/urano-photo.webp", wide: false },
            { src: "assets/modal/urano-rings.webp", wide: true }
        ]
    },
    neptuno: {
        title: "Neptuno",
        type: "Gigante de Hielo Exterior",
        text: "El octavo y más lejano planeta del sistema solar. Es un mundo oscuro, helado y azotado por vientos supersónicos que alcanzan los 2,100 km/h, los más rápidos registrados en cualquier planeta.",
        dist: "30.1 UA (4,495M km)",
        temp: "-200 °C (Nivel de nubes)",
        mass: "1.024 × 10²⁶ kg (17.1 Tierras)",
        diameter: "49,244 km",
        diameterKm: 49244,
        gravity: "11.15 m/s² (1.14g)",
        gravityMs2: 11.15,
        period: "164.8 años terrestres",
        curiosity: "Neptuno fue el primer planeta descubierto mediante cálculo matemático antes de ser observado por un telescopio, al detectar perturbaciones gravitatorias inexplicables en la órbita de Urano.",
        orbitable: true,
        thumb: "assets/orbit/neptuno.webp",
        images: [
            { src: "assets/modal/neptuno-photo.webp", wide: false },
            { src: "assets/modal/neptuno-clouds.webp", wide: false }
        ]
    },
    agujero: {
        title: "Sagitario A*",
        type: "Agujero Negro Supermasivo",
        text: "El titán gravitatorio en el corazón de la Vía Láctea. Posee la masa de 4.1 millones de soles confinada en una singularidad donde las leyes conocidas de la física colapsan.",
        dist: "26,000 Años Luz de la Tierra",
        temp: "Cercano al Cero Absoluto",
        mass: "8.2 × 10³⁶ kg (4.15M Soles)",
        diameter: "44 millones de km (Horizonte)",
        diameterKm: 44000000,
        gravity: "Infinita en la Singularidad",
        gravityMs2: null,
        gravityNote: "Singularidad (∞)",
        period: "Estrellas cercanas orbitan a 8,000 km/s",
        curiosity: "En mayo de 2022, el consorcio Event Horizon Telescope (EHT) publicó la primera fotografía real de la silueta de gas brillante girando alrededor de Sagitario A*.",
        orbitable: false,
        thumb: "assets/modal/agujero-photo.webp",
        images: [
            { src: "assets/modal/agujero-photo.webp", wide: true }
        ]
    },
    cometa: {
        title: "Cometa 1P/Halley",
        type: "Cometa Periódico Primitivo",
        text: "Una 'bola de nieve sucia' compuesta de hielos volátiles de agua, metano y amoníaco. Al aproximarse al perihelio, la radiación solar sublima sus hielos generando colosales colas de iones.",
        dist: "Órbita Elíptica (0.58 UA a 35 UA)",
        temp: "-200 °C a 77 °C",
        mass: "2.2 × 10¹⁴ kg",
        diameter: "11 km de núcleo",
        diameterKm: 11,
        gravity: "0.001 m/s²",
        gravityMs2: 0.001,
        period: "75 a 76 años",
        curiosity: "Es el único cometa visible a simple vista que una persona puede contemplar dos veces en su vida. Su última visita fue en 1986 y regresará en el año 2061.",
        orbitable: false,
        thumb: "assets/modal/cometa-photo.webp",
        images: [
            { src: "assets/modal/cometa-photo.webp", wide: true }
        ]
    },
    asteroides: {
        title: "Cinturón de Asteroides",
        type: "Escombros Protoplanetarios",
        text: "Un anillo con millones de rocas y protoplanetas entre Marte y Júpiter. Representan restos primigenios de la nebulosa solar que no llegaron a cohesionarse como planeta.",
        dist: "2.2 a 3.2 UA del Sol",
        temp: "-73 °C promedio",
        mass: "2.4 × 10²¹ kg (4% de la Luna)",
        diameter: "Vía de 150 millones de km",
        diameterKm: null,
        gravity: "Muy baja y heterogénea",
        gravityMs2: null,
        gravityNote: "Microgravedad",
        period: "3 a 6 años orbitales",
        curiosity: "Casi la mitad de la masa de todo el cinturón está concentrada en solo cuatro cuerpos: los planetas enanos Ceres, Vesta, Palas e Higía.",
        orbitable: false,
        thumb: "assets/modal/asteroides-photo.webp",
        images: [
            { src: "assets/modal/asteroides-photo.webp", wide: true }
        ]
    },
    nebulosa: {
        title: "Nebulosa de Orión (M42)",
        type: "Guardería Estelar / Nube H II",
        text: "Una de las fábricas de mundos más prolíficas y cercanas a nuestro sistema. Compuesta por inmensas nubes de hidrógeno molecular que colapsan por gravedad alumbrando embriones estelares.",
        dist: "1,344 Años Luz",
        temp: "10,000 °C (Gas ionizado)",
        mass: "2,000 masas solares",
        diameter: "24 años luz de extensión",
        diameterKm: null,
        gravity: "Gradiente nebular difuso",
        gravityMs2: null,
        gravityNote: "Campo nebular difuso",
        period: "Evolución activa en millones de años",
        curiosity: "En su interior se han fotografiado más de 150 discos protoplanetarios ('proplyds'), sistemas solares gemelos al nuestro formándose ahora mismo.",
        orbitable: false,
        thumb: "assets/modal/nebulosa-photo.webp",
        images: [
            { src: "assets/modal/nebulosa-photo.webp", wide: true }
        ]
    }
};

// =====================================================================
// ESTADO GLOBAL Y UTILIDADES
// =====================================================================
const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let currentImgIndex = 0;
let imgRotationAngle = 0;
let activeObjId = '';
let camTransitionTimer = null;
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

function isAnyModalOpen() {
    return (
        document.getElementById('zoom-overlay').classList.contains('active') ||
        document.getElementById('compare-overlay').classList.contains('active')
    );
}

// =====================================================================
// GESTIÓN DE SIDEBARS
// =====================================================================
function toggleSidebar() {
    document.getElementById('sidebar').classList.toggle('open');
}

function toggleControlPanel() {
    document.getElementById('control-panel').classList.toggle('open');
}

// =====================================================================
// ESTADO ORBITAL, VELOCIDAD Y RELOJ DE SIMULACIÓN
// =====================================================================
let isPaused = false;
function togglePause() {
    isPaused = !isPaused;
    const btn = document.getElementById('btn-pause');
    const icon = document.getElementById('pause-icon');
    const text = document.getElementById('pause-text');

    if (isPaused) {
        document.body.classList.add('orbits-paused');
        btn.classList.add('paused');
        icon.innerHTML = '<polygon points="5 3 19 12 5 21 5 3"></polygon>';
        text.innerText = 'Reanudar Órbitas';
    } else {
        document.body.classList.remove('orbits-paused');
        btn.classList.remove('paused');
        icon.innerHTML = '<rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect>';
        text.innerText = 'Pausar Órbitas';
    }
}

function setSpeed(multiplier, btn) {
    currentSpeedMultiplier = multiplier;
    document.documentElement.style.setProperty('--orbit-speed-multiplier', multiplier);
    document.querySelectorAll('.speed-btn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
}

// Reloj orbital calibrado a la órbita terrestre (22 s reales a 1x = 365.25 días)
let simEarthDays = 0;
let lastClockTick = performance.now();
const clockTextEl = document.getElementById('sim-clock-text');

setInterval(() => {
    const now = performance.now();
    const dtSec = Math.min(0.5, (now - lastClockTick) / 1000);
    lastClockTick = now;

    if (isPaused || document.hidden || prefersReducedMotion) return;

    simEarthDays += dtSec * (365.25 / 22) * currentSpeedMultiplier;
    const years = Math.floor(simEarthDays / 365.25);
    const days = Math.floor(simEarthDays % 365.25);
    if (clockTextEl) {
        clockTextEl.textContent = `Año ${years} · Día ${days}`;
    }
}, 120);

// =====================================================================
// CÁMARA, ORBIT CONTROLS (MOUSE & TÁCTIL) Y ZOOM INTERACTIVO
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
    setCamera('3d', document.querySelector('.cam-btn'));
}

// Click & Drag + Táctil
let isDragging = false;
let startX = 0, startY = 0;
let hasDragged = false;
const stageEl = document.getElementById('space-stage');

function isUiTarget(target) {
    return Boolean(
        target.closest('#sidebar') ||
        target.closest('#control-panel') ||
        target.closest('.search-container') ||
        target.closest('.zoom-overlay') ||
        target.closest('.compare-overlay') ||
        target.closest('.tour-card') ||
        target.closest('.hud-bottom-left') ||
        target.closest('.follow-banner')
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

// Zoom con rueda del ratón
window.addEventListener('wheel', (e) => {
    if (isAnyModalOpen()) return;
    if (e.target.closest('#sidebar') || e.target.closest('#control-panel') || e.target.closest('.tour-card')) return;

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

    if (!document.hidden && !isAnyModalOpen()) {
        const anchor = document.querySelector(`[data-body="${followedBodyId}"]`);
        if (anchor) {
            const rect = anchor.getBoundingClientRect();
            const targetScreenX = rect.left + rect.width / 2;
            const targetScreenY = rect.top + rect.height / 2;
            const desiredX = window.innerWidth / 2;
            // Si el tour guiado está abierto, centra el planeta ligeramente arriba de la tarjeta
            const desiredY = tourActive ? window.innerHeight * 0.39 : window.innerHeight * 0.5;

            const errX = desiredX - targetScreenX;
            const errY = desiredY - targetScreenY;

            const factor = 0.14;
            setPan(currentPanX + errX * factor, currentPanY + errY * factor, false);
        }
    }

    followRafId = requestAnimationFrame(updateFollowLoop);
}

function followObject(id, targetZoom = 1.65, showBanner = true) {
    const data = universeData[id];
    if (!data || !data.orbitable) return;

    followedBodyId = id;
    currentZoom = targetZoom;
    applyCamera(true);

    if (showBanner && !tourActive) {
        followTargetNameEl.textContent = data.title;
        followBannerEl.classList.add('active');
    } else {
        followBannerEl.classList.remove('active');
    }

    if (!followRafId) {
        followRafId = requestAnimationFrame(updateFollowLoop);
    }
}

function followFromModal() {
    if (!activeObjId) return;
    const idToFollow = activeObjId;
    closeZoom();
    followObject(idToFollow, 1.75, true);
}

function inspectFollowed() {
    if (!followedBodyId) return;
    selectObject(followedBodyId);
}

function stopFollow(resetPan = true) {
    followedBodyId = null;
    if (followRafId) {
        cancelAnimationFrame(followRafId);
        followRafId = null;
    }
    followBannerEl.classList.remove('active');
    if (resetPan) {
        setPan(0, 0, true);
    }
}

// =====================================================================
// INTERRUPTORES DE CAPAS Y DESTINO ALEATORIO
// =====================================================================
function selectRandomObject() {
    const keys = Object.keys(universeData);
    let randomKey = keys[Math.floor(Math.random() * keys.length)];
    if (randomKey === activeObjId && keys.length > 1) {
        randomKey = keys[(keys.indexOf(randomKey) + 1) % keys.length];
    }
    selectObject(randomKey);
}

function toggleOrbitLines(show) {
    document.body.classList.toggle('hide-orbits', !show);
}

function togglePlanetLabels(show) {
    document.body.classList.toggle('hide-labels', !show);
}

let meteorsEnabled = !prefersReducedMotion;
function toggleMeteors(enabled) {
    meteorsEnabled = enabled;
    if (!enabled) meteors = [];
}

let parallaxEnabled = !prefersReducedMotion;
function toggleParallax(enabled) {
    parallaxEnabled = enabled;
    if (!enabled) {
        currentTiltX = 0;
        currentTiltY = 0;
        document.documentElement.style.setProperty('--mouse-x', '0deg');
        document.documentElement.style.setProperty('--mouse-y', '0deg');
    }
}

// Sincronizar checkboxes si el sistema prefiere movimiento reducido
if (prefersReducedMotion) {
    const mToggle = document.getElementById('toggle-meteors');
    const pToggle = document.getElementById('toggle-parallax');
    if (mToggle) mToggle.checked = false;
    if (pToggle) pToggle.checked = false;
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

    if (viewerEl) {
        viewerEl.classList.toggle('wide-frame', isWide);
    }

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
    closeCompareModal();

    if (window.innerWidth <= 900) {
        document.getElementById('sidebar').classList.remove('open');
        document.getElementById('control-panel').classList.remove('open');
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
    if (followBtn) {
        followBtn.style.display = data.orbitable ? 'flex' : 'none';
    }

    switchTab('general', document.querySelector('.tab-btn'));

    const imgEl = document.getElementById('current-cosmic-img');
    const viewerEl = document.getElementById('image-viewer-3d');
    const hintEl = document.getElementById('rotation-hint');
    const hasMultipleImages = Array.isArray(data.images) && data.images.length > 1;

    if (hintEl) hintEl.style.display = hasMultipleImages ? 'flex' : 'none';
    if (viewerEl) viewerEl.classList.toggle('single-image', !hasMultipleImages);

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
// COMPARADOR PLANETARIO + CALCULADORA DE PESO
// =====================================================================
function initCompareSelectors() {
    const selA = document.getElementById('compare-select-a');
    const selB = document.getElementById('compare-select-b');
    if (!selA || !selB) return;

    const keys = Object.keys(universeData);
    [selA, selB].forEach(sel => {
        sel.innerHTML = '';
        keys.forEach(k => {
            const opt = document.createElement('option');
            opt.value = k;
            opt.textContent = universeData[k].title;
            sel.appendChild(opt);
        });
    });

    selA.value = 'tierra';
    selB.value = 'jupiter';
}

function openCompareModal(preselectId) {
    if (document.getElementById('zoom-overlay').classList.contains('active')) {
        closeZoom();
    }
    if (tourActive) stopGuidedTour();

    const selA = document.getElementById('compare-select-a');
    const selB = document.getElementById('compare-select-b');
    if (preselectId && universeData[preselectId]) {
        selA.value = 'tierra';
        selB.value = preselectId === 'tierra' ? 'jupiter' : preselectId;
    }

    updateComparison();
    document.getElementById('compare-overlay').classList.add('active');
}

document.getElementById('compare-overlay').addEventListener('click', (e) => {
    if (e.target.id === 'compare-overlay') closeCompareModal();
});

function closeCompareModal() {
    const overlay = document.getElementById('compare-overlay');
    if (overlay) overlay.classList.remove('active');
    resumeCanvasIfNeeded();
}

function formatWeight(earthKg, body) {
    if (typeof body.gravityMs2 === 'number') {
        const val = earthKg * (body.gravityMs2 / 9.807);
        if (val < 0.1) return `${val.toFixed(3)} kg`;
        if (val >= 1000) return `${Math.round(val).toLocaleString('es-ES')} kg`;
        return `${val.toFixed(1)} kg`;
    }
    return body.gravityNote || 'No aplica';
}

function updateComparison() {
    const keyA = document.getElementById('compare-select-a').value;
    const keyB = document.getElementById('compare-select-b').value;
    const bodyA = universeData[keyA];
    const bodyB = universeData[keyB];
    if (!bodyA || !bodyB) return;

    const imgA = document.getElementById('compare-img-a');
    const imgB = document.getElementById('compare-img-b');
    imgA.src = bodyA.thumb;
    imgA.alt = bodyA.title;
    imgB.src = bodyB.thumb;
    imgB.alt = bodyB.title;

    document.getElementById('compare-name-a').textContent = bodyA.title;
    document.getElementById('compare-name-b').textContent = bodyB.title;
    document.getElementById('compare-diam-a').textContent = bodyA.diameter;
    document.getElementById('compare-diam-b').textContent = bodyB.diameter;

    // Escala visual proporcional (suavizada con raíz para que diferencias de 100x sigan siendo visibles)
    const ratioBadge = document.getElementById('compare-ratio-badge');
    if (bodyA.diameterKm && bodyB.diameterKm) {
        const maxD = Math.max(bodyA.diameterKm, bodyB.diameterKm);
        const minD = Math.min(bodyA.diameterKm, bodyB.diameterKm);
        const realRatio = maxD / minD;

        const sizeA = Math.max(24, Math.round(112 * Math.pow(bodyA.diameterKm / maxD, 0.45)));
        const sizeB = Math.max(24, Math.round(112 * Math.pow(bodyB.diameterKm / maxD, 0.45)));
        imgA.style.width = `${sizeA}px`;
        imgA.style.height = `${sizeA}px`;
        imgB.style.width = `${sizeB}px`;
        imgB.style.height = `${sizeB}px`;

        if (keyA === keyB || realRatio < 1.03) {
            ratioBadge.textContent = 'Tamaño equivalente (1.0×)';
        } else {
            const bigger = bodyA.diameterKm > bodyB.diameterKm ? bodyA.title : bodyB.title;
            const formatted = realRatio >= 100 ? Math.round(realRatio).toLocaleString('es-ES') : realRatio.toFixed(1);
            ratioBadge.textContent = `${bigger} es ${formatted}× más grande`;
        }
    } else {
        imgA.style.width = '82px';
        imgA.style.height = '82px';
        imgB.style.width = '82px';
        imgB.style.height = '82px';
        ratioBadge.textContent = 'Escala interestelar / difusa';
    }

    // Calculadora de peso
    const rawWeight = parseFloat(document.getElementById('weight-input').value);
    const earthKg = Number.isFinite(rawWeight) && rawWeight > 0 ? Math.min(10000, rawWeight) : 70;
    document.getElementById('weight-label-a').textContent = `En ${bodyA.title}`;
    document.getElementById('weight-label-b').textContent = `En ${bodyB.title}`;
    document.getElementById('weight-val-a').textContent = formatWeight(earthKg, bodyA);
    document.getElementById('weight-val-b').textContent = formatWeight(earthKg, bodyB);

    // Tabla comparativa segura (DOM API)
    const table = document.getElementById('compare-table');
    table.innerHTML = '';
    const metrics = [
        ['Tipo', bodyA.type, bodyB.type],
        ['Distancia', bodyA.dist, bodyB.dist],
        ['Temperatura', bodyA.temp, bodyB.temp],
        ['Diámetro', bodyA.diameter, bodyB.diameter],
        ['Masa', bodyA.mass, bodyB.mass],
        ['Gravedad', bodyA.gravity, bodyB.gravity],
        ['Período Orbital', bodyA.period, bodyB.period]
    ];

    metrics.forEach(([label, valA, valB]) => {
        const row = document.createElement('div');
        row.className = 'compare-row';

        const cLabel = document.createElement('div');
        cLabel.className = 'compare-row-label';
        cLabel.textContent = label;

        const cA = document.createElement('div');
        cA.className = 'compare-row-val';
        cA.textContent = valA;

        const cB = document.createElement('div');
        cB.className = 'compare-row-val';
        cB.textContent = valB;

        row.append(cLabel, cA, cB);
        table.appendChild(row);
    });
}

// =====================================================================
// MODO TOUR GUIADO POR EL SISTEMA SOLAR
// =====================================================================
const tourStops = [
    { id: 'sol', zoom: 1.55, camX: 52, camZ: -10, note: 'Iniciamos en el corazón del sistema: el Sol concentra el 99.86% de toda la masa del vecindario planetario.' },
    { id: 'mercurio', zoom: 1.85, camX: 56, camZ: -15, note: 'El mundo más cercano al Sol completa una vuelta entera cada 88 días, con cambios térmicos de más de 600 °C.' },
    { id: 'venus', zoom: 1.75, camX: 58, camZ: -18, note: 'Bajo nubes densas de ácido sulfúrico, Venus sufre un efecto invernadero extremo que alcanza los 465 °C.' },
    { id: 'tierra', zoom: 1.8, camX: 55, camZ: -12, note: 'Nuestro hogar: un oasis azul a 1 UA del Sol con agua líquida, campo magnético protector y placas tectónicas.' },
    { id: 'luna', zoom: 2.15, camX: 50, camZ: -8, note: 'Orbitando a 384,400 km de la Tierra, la Luna modera nuestras mareas y estabiliza la inclinación del planeta.' },
    { id: 'marte', zoom: 1.75, camX: 58, camZ: -20, note: 'El Planeta Rojo guarda cauces secos de antiguos ríos y el volcán más alto del sistema solar: el Monte Olimpo.' },
    { id: 'asteroides', zoom: 1.15, camX: 46, camZ: -10, note: 'Entre Marte y Júpiter orbitan millones de fragmentos rocosos que nunca lograron formar un planeta completo.' },
    { id: 'jupiter', zoom: 1.55, camX: 58, camZ: -14, note: 'El gigante gaseoso más masivo del sistema, famoso por su Gran Mancha Roja más grande que toda la Tierra.' },
    { id: 'saturno', zoom: 1.5, camX: 62, camZ: -22, note: 'Rodeado por espectaculares anillos de hielo de agua, Saturno es menos denso que el agua líquida.' },
    { id: 'urano', zoom: 1.35, camX: 56, camZ: -15, note: 'Un gigante de hielo que rueda de costado con una inclinación de 98° y estaciones de 21 años terrestres.' },
    { id: 'neptuno', zoom: 1.3, camX: 54, camZ: -10, note: 'El confín planetario: un mundo azul profundo azotado por vientos supersónicos de más de 2,100 km/h.' }
];

let tourActive = false;
let tourIndex = 0;
let tourAutoplay = true;
let tourTimer = null;

function renderTourStep() {
    const stop = tourStops[tourIndex];
    const data = universeData[stop.id];
    if (!data) return;

    document.getElementById('tour-step-badge').textContent = `Paso ${tourIndex + 1} / ${tourStops.length}`;
    document.getElementById('tour-title').textContent = data.title;
    document.getElementById('tour-desc').textContent = stop.note;

    const metaEl = document.getElementById('tour-meta');
    metaEl.innerHTML = '';
    [data.dist, data.temp, `Órbita: ${data.period}`].forEach(txt => {
        const span = document.createElement('span');
        span.textContent = txt;
        metaEl.appendChild(span);
    });

    const pct = ((tourIndex + 1) / tourStops.length) * 100;
    document.getElementById('tour-progress-fill').style.width = `${pct.toFixed(1)}%`;

    currentCamX = stop.camX;
    currentCamZ = stop.camZ;
    currentZoom = stop.zoom;

    if (data.orbitable) {
        followObject(stop.id, stop.zoom, false);
    } else {
        stopFollow(true);
        applyCamera(true);
    }

    scheduleTourAutoAdvance();
}

function scheduleTourAutoAdvance() {
    clearTimeout(tourTimer);
    if (!tourActive || !tourAutoplay) return;
    tourTimer = setTimeout(() => {
        if (!tourActive || !tourAutoplay || isAnyModalOpen()) return;
        nextTourStep();
    }, 8500);
}

function startGuidedTour() {
    closeZoom();
    closeCompareModal();
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('control-panel').classList.remove('open');

    tourActive = true;
    tourIndex = 0;
    tourAutoplay = true;
    document.getElementById('tour-play-btn').textContent = 'Pausar Tour';
    document.getElementById('tour-card').classList.add('active');
    renderTourStep();
}

function nextTourStep() {
    if (!tourActive) return;
    tourIndex = (tourIndex + 1) % tourStops.length;
    renderTourStep();
}

function prevTourStep() {
    if (!tourActive) return;
    tourIndex = (tourIndex - 1 + tourStops.length) % tourStops.length;
    renderTourStep();
}

function toggleTourAutoplay() {
    tourAutoplay = !tourAutoplay;
    document.getElementById('tour-play-btn').textContent = tourAutoplay ? 'Pausar Tour' : 'Reanudar Tour';
    if (tourAutoplay) {
        scheduleTourAutoAdvance();
    } else {
        clearTimeout(tourTimer);
    }
}

function inspectTourStep() {
    const stop = tourStops[tourIndex];
    if (stop) selectObject(stop.id);
}

function stopGuidedTour() {
    tourActive = false;
    clearTimeout(tourTimer);
    document.getElementById('tour-card').classList.remove('active');
    stopFollow(true);
    currentZoom = 1.0;
    setCamera('3d', document.querySelector('.cam-btn'));
}

// =====================================================================
// BUSCADOR EN TIEMPO REAL (SIN TILDES + APERTURA AUTOMÁTICA)
// =====================================================================
function filterSearch() {
    const searchInput = document.getElementById('search-bar');
    const query = normalizeText(searchInput.value);
    const sidebar = document.getElementById('sidebar');
    const menuSections = document.querySelectorAll('#menu-list .menu-section');
    const menuItems = document.querySelectorAll('#menu-list li[data-name]');
    const emptyState = document.getElementById('search-empty');

    if (query) {
        sidebar.classList.add('open');
    }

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

document.getElementById('search-bar').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        const firstVisibleBtn = Array.from(document.querySelectorAll('#menu-list li[data-name]'))
            .find(item => item.style.display !== 'none')
            ?.querySelector('button');
        if (firstVisibleBtn) {
            firstVisibleBtn.click();
        }
    }
});

// Atajos de teclado globales
window.addEventListener('keydown', (e) => {
    const activeTag = document.activeElement?.tagName;
    if (e.key === 'Escape') {
        if (document.getElementById('compare-overlay').classList.contains('active')) {
            closeCompareModal();
        } else if (document.getElementById('zoom-overlay').classList.contains('active')) {
            closeZoom();
        } else if (tourActive) {
            stopGuidedTour();
        } else if (followedBodyId) {
            stopFollow();
        } else {
            document.getElementById('sidebar').classList.remove('open');
            document.getElementById('control-panel').classList.remove('open');
        }
    } else if (e.code === 'Space' && activeTag !== 'INPUT' && activeTag !== 'TEXTAREA' && activeTag !== 'BUTTON' && activeTag !== 'SELECT') {
        if (!isAnyModalOpen()) {
            e.preventDefault();
            togglePause();
        }
    } else if (tourActive && !isAnyModalOpen()) {
        if (e.key === 'ArrowRight') nextTourStep();
        if (e.key === 'ArrowLeft') prevTourStep();
    }
});

// =====================================================================
// PARALLAX 3D BAJO DEMANDA (0 % CPU EN REPOSO)
// =====================================================================
let targetTiltX = 0, targetTiltY = 0;
let currentTiltX = 0, currentTiltY = 0;
let parallaxRafId = null;

function stepParallax() {
    if (!parallaxEnabled || isDragging || document.hidden || isAnyModalOpen()) {
        parallaxRafId = null;
        return;
    }

    const diffX = targetTiltX - currentTiltX;
    const diffY = targetTiltY - currentTiltY;

    if (Math.abs(diffX) > 0.02 || Math.abs(diffY) > 0.02) {
        currentTiltX += diffX * 0.08;
        currentTiltY += diffY * 0.08;
        document.documentElement.style.setProperty('--mouse-x', `${currentTiltX.toFixed(2)}deg`);
        document.documentElement.style.setProperty('--mouse-y', `${currentTiltY.toFixed(2)}deg`);
        parallaxRafId = requestAnimationFrame(stepParallax);
    } else {
        parallaxRafId = null;
    }
}

window.addEventListener('mousemove', (e) => {
    if (!parallaxEnabled || isDragging || isAnyModalOpen()) return;
    
    const normX = (e.clientX / window.innerWidth) - 0.5;
    const normY = (e.clientY / window.innerHeight) - 0.5;
    
    targetTiltX = normX * 7;
    targetTiltY = -normY * 5;

    if (!parallaxRafId) {
        parallaxRafId = requestAnimationFrame(stepParallax);
    }
}, { passive: true });

// =====================================================================
// TOOLTIP HOLOGRÁFICO HOVER HUD
// =====================================================================
const tooltip = document.getElementById('planet-tooltip');
const tooltipName = document.getElementById('tooltip-name');
const tooltipType = document.getElementById('tooltip-type');

function showTooltip(e, name, type) {
    if (isDragging || isAnyModalOpen()) return;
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
// MOTOR DE ESTRELLAS FUGACES & CANVAS (PAUSA AUTOMÁTICA EN SEGUNDO PLANO)
// =====================================================================
const canvas = document.getElementById('space-canvas');
const ctx = canvas.getContext('2d');
let width = canvas.width = window.innerWidth;
let height = canvas.height = window.innerHeight;
let cosmosRafId = null;

window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    initStarClusters();
}, { passive: true });

let stars = [];
function initStarClusters() {
    stars = [];
    const count = Math.min(95, Math.floor((width * height) / 13000));
    for (let i = 0; i < count; i++) {
        stars.push({
            x: Math.random() * width,
            y: Math.random() * height,
            radius: Math.random() * 1.3 + 0.3,
            alpha: Math.random() * 0.8 + 0.2,
            speed: Math.random() * 0.014 + 0.004,
            color: Math.random() > 0.3 ? '#ffffff' : (Math.random() > 0.5 ? '#73d2ff' : '#ffd580')
        });
    }
}
initStarClusters();

let meteors = [];
function spawnMeteor() {
    if (!meteorsEnabled || document.hidden || isAnyModalOpen()) return;
    
    const startX = Math.random() * width * 1.2 - (width * 0.1);
    const startY = Math.random() * (height * 0.35);
    const angle = (Math.PI / 4) + (Math.random() * 0.2 - 0.1);
    const speed = Math.random() * 7 + 11;
    const length = Math.random() * 70 + 80;
    
    meteors.push({
        x: startX,
        y: startY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        length: length,
        opacity: 1,
        decay: Math.random() * 0.018 + 0.012
    });
}

function scheduleNextMeteor() {
    const nextTime = Math.random() * 3200 + 2200;
    setTimeout(() => {
        spawnMeteor();
        scheduleNextMeteor();
    }, nextTime);
}
scheduleNextMeteor();

function renderCosmos() {
    if (document.hidden || isAnyModalOpen()) {
        cosmosRafId = null;
        return;
    }

    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        if (!prefersReducedMotion) {
            s.alpha += s.speed;
            if (s.alpha > 0.95 || s.alpha < 0.2) s.speed = -s.speed;
        }
        
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        ctx.fillStyle = s.color;
        ctx.globalAlpha = Math.max(0.15, Math.min(1, s.alpha));
        ctx.fill();
    }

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

            const speedMag = Math.hypot(m.vx, m.vy);
            const tailX = m.x - (m.vx / speedMag) * m.length;
            const tailY = m.y - (m.vy / speedMag) * m.length;

            ctx.beginPath();
            ctx.moveTo(m.x, m.y);
            ctx.lineTo(tailX, tailY);
            ctx.strokeStyle = `rgba(0, 225, 255, ${m.opacity * 0.75})`;
            ctx.lineWidth = 1.8;
            ctx.globalAlpha = m.opacity;
            ctx.stroke();

            ctx.beginPath();
            ctx.arc(m.x, m.y, 1.8, 0, Math.PI * 2);
            ctx.fillStyle = '#ffffff';
            ctx.globalAlpha = m.opacity;
            ctx.fill();
        }
    }

    cosmosRafId = requestAnimationFrame(renderCosmos);
}

function resumeCanvasIfNeeded() {
    if (!cosmosRafId && !document.hidden && !isAnyModalOpen()) {
        cosmosRafId = requestAnimationFrame(renderCosmos);
    }
}

document.addEventListener('visibilitychange', () => {
    lastClockTick = performance.now();
    if (!document.hidden) {
        resumeCanvasIfNeeded();
    }
});

// Inicialización
initCompareSelectors();
resumeCanvasIfNeeded();
