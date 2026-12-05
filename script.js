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
    pluton: {
        title: "Plutón",
        type: "Planeta Enano (Kuiper)",
        text: "Un mundo helado en el Cinturón de Kuiper con una órbita excéntrica e inclinada 17°. La sonda New Horizons reveló glaciares de nitrógeno, montañas de hielo de agua y una tenue atmósfera azulada.",
        dist: "39.5 UA (5,906M km)",
        temp: "-229 °C promedio",
        mass: "1.303 × 10²² kg",
        diameter: "2,377 km",
        gravity: "0.62 m/s² (0.06g)",
        period: "248 años",
        curiosity: "Su rasgo más famoso es la región Tombaugh, una gigantesca llanura helada de nitrógeno con forma de corazón de más de 1,500 km de ancho.",
        orbitable: true,
        images: [
            { src: "assets/modal/pluton-photo.webp", wide: false }
        ]
    },
    iss: {
        title: "Estación Espacial (ISS)",
        type: "Laboratorio Orbital (LEO)",
        text: "El mayor laboratorio espacial jamás construido por la humanidad. Orbita la Tierra a 408 km de altitud completando 16 amaneceres y atardeceres cada día a 27,600 km/h.",
        dist: "408 km de la Tierra",
        temp: "-157 °C a 121 °C (Exterior)",
        mass: "420 toneladas",
        diameter: "109 m de envergadura",
        gravity: "Microgravedad (~0.89g en caída libre)",
        period: "92.9 minutos",
        curiosity: "Ha estado habitada de forma continua desde noviembre del año 2000 por astronautas de más de 20 países realizando experimentos en microgravedad.",
        orbitable: true,
        images: [
            { src: "assets/modal/iss-photo.webp", wide: true }
        ]
    },
    voyager: {
        title: "Voyager 1",
        type: "Sonda Interestelar (NASA)",
        text: "El objeto fabricado por el ser humano más lejano de la Tierra. Lanzada en 1977, cruzó la heliopausa en 2012 y hoy navega por el espacio interestelar enviando señales de radio que tardan más de 22 horas en llegar.",
        dist: "~169 UA (25,300M km)",
        temp: "-270 °C (Espacio interestelar)",
        mass: "722 kg",
        diameter: "3.7 m (Antena parabólica)",
        gravity: "Sin gravedad propia",
        period: "Trayectoria de escape (17 km/s)",
        curiosity: "Lleva a bordo el Disco de Oro con sonidos, música y saludos en 55 idiomas de la Tierra, y en 1990 tomó la célebre fotografía 'Un Punto Azul Pálido'.",
        orbitable: true,
        images: [
            { src: "assets/modal/voyager-photo.webp", wide: true },
            { src: "assets/modal/voyager-dot.webp", wide: true }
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
        text: "Un núcleo helado de agua, metano y amoníaco. Al acercarse al Sol, la radiación sublima sus hielos formando enormes colas luminosas que siempre apuntan en sentido contrario al Sol.",
        dist: "0.58 a 35 UA",
        temp: "-200 °C a 77 °C",
        mass: "2.2 × 10¹⁴ kg",
        diameter: "11 km",
        gravity: "0.001 m/s²",
        period: "75 - 76 años",
        curiosity: "Es el único cometa visible a simple vista que una persona puede ver dos veces en su vida. Regresará al perihelio en el año 2061.",
        orbitable: true,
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

// Cerrar popovers al hacer clic fuera
document.addEventListener('click', (e) => {
    const popover = document.getElementById('layers-popover');
    if (popover.classList.contains('open') && !e.target.closest('#dock-wrapper')) {
        popover.classList.remove('open');
        document.getElementById('btn-layers').classList.remove('active');
    }
    const datePopover = document.getElementById('date-popover');
    if (datePopover && datePopover.classList.contains('open') && !e.target.closest('#clock-wrapper')) {
        datePopover.classList.remove('open');
        document.getElementById('sim-clock').classList.remove('active');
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

// =====================================================================
// EFEMÉRIDES J2000 (POSICIONES REALES + VIAJE EN EL TIEMPO)
// =====================================================================
const ephemerisJ2000 = {
    mercurio: { dur: 7,   au: 0.387,  L0: 252.25, n: 4.09233445 },
    venus:    { dur: 14,  au: 0.723,  L0: 181.98, n: 1.60213034 },
    tierra:   { dur: 22,  au: 1.000,  L0: 100.46, n: 0.98560912 },
    marte:    { dur: 32,  au: 1.524,  L0: 355.45, n: 0.52403295 },
    jupiter:  { dur: 58,  au: 5.204,  L0: 34.40,  n: 0.08309121 },
    saturno:  { dur: 84,  au: 9.582,  L0: 49.94,  n: 0.03345965 },
    urano:    { dur: 118, au: 19.201, L0: 313.23, n: 0.01173129 },
    neptuno:  { dur: 155, au: 30.047, L0: 304.88, n: 0.00598106 },
    pluton:   { dur: 220, au: 39.482, L0: 238.93, n: 0.00397526 }
};

const monthNames = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
const J2000_MS = Date.UTC(2000, 0, 1, 12, 0, 0);
const HALLEY_PERIHELION_1986 = Date.UTC(1986, 1, 9);
const HALLEY_PERIOD_DAYS = 75.32 * 365.25;
let simDateMs = Date.now();
let lastClockTick = performance.now();
const clockTextEl = document.getElementById('sim-clock-text');

function formatSimDate(ms) {
    const d = new Date(ms);
    return `${d.getDate()} ${monthNames[d.getMonth()]} ${d.getFullYear()}`;
}

function toIsoDate(ms) {
    const d = new Date(ms);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
}

function applyOrbitPhasesForDate(dateMs) {
    const daysSinceJ2000 = (dateMs - J2000_MS) / 86400000;
    Object.entries(ephemerisJ2000).forEach(([key, cfg]) => {
        const orbitEl = document.querySelector(`.orbit[data-orbit="${key}"]`);
        if (!orbitEl) return;
        const anchorEl = orbitEl.querySelector(':scope > .planet-anchor');
        const shadeEl = orbitEl.querySelector('.planet-shade');

        const lonDeg = ((cfg.L0 + cfg.n * daysSinceJ2000) % 360 + 360) % 360;
        const phase = lonDeg / 360;
        const delaySec = -(cfg.dur * phase) / currentSpeedMultiplier;
        const delayStr = `${delaySec.toFixed(3)}s`;

        orbitEl.style.animationDelay = delayStr;
        if (anchorEl) anchorEl.style.animationDelay = delayStr;
        if (shadeEl) shadeEl.style.animationDelay = delayStr;
    });
}

function syncHalleyForDate(dateMs) {
    const daysSince1986 = (dateMs - HALLEY_PERIHELION_1986) / 86400000;
    const frac = ((daysSince1986 / HALLEY_PERIOD_DAYS) % 1 + 1) % 1;
    // En nuestra elipse, theta = Math.PI corresponde al perihelio más cercano al Sol
    halleyTheta = (Math.PI + frac * Math.PI * 2) % (Math.PI * 2);
    if (typeof updateHalley === 'function') updateHalley(0);
}

function syncRealPositions(resetDate = true) {
    if (resetDate) simDateMs = Date.now();
    applyOrbitPhasesForDate(simDateMs);
    if (clockTextEl) clockTextEl.textContent = formatSimDate(simDateMs);
    const picker = document.getElementById('date-picker');
    if (picker) picker.value = toIsoDate(simDateMs);
    const dp = document.getElementById('date-popover');
    if (dp && resetDate) {
        dp.classList.remove('open');
        document.getElementById('sim-clock').classList.remove('active');
    }
}

function toggleDatePopover() {
    const dp = document.getElementById('date-popover');
    const btn = document.getElementById('sim-clock');
    const isOpen = dp.classList.toggle('open');
    btn.classList.toggle('active', isOpen);
    if (isOpen) {
        const picker = document.getElementById('date-picker');
        if (picker) picker.value = toIsoDate(simDateMs);
    }
}

function jumpToDate(isoStr) {
    if (!isoStr) return;
    const parts = isoStr.split('-').map(Number);
    if (parts.length !== 3 || parts.some(isNaN)) return;
    simDateMs = Date.UTC(parts[0], parts[1] - 1, parts[2], 12, 0, 0);
    applyOrbitPhasesForDate(simDateMs);
    syncHalleyForDate(simDateMs);
    if (clockTextEl) clockTextEl.textContent = formatSimDate(simDateMs);
    if (measureMode && measureBodyA && measureBodyB) updateMeasureReadout();
    const dp = document.getElementById('date-popover');
    if (dp) dp.classList.remove('open');
    document.getElementById('sim-clock').classList.remove('active');
}

function cycleSpeed() {
    speedIndex = (speedIndex + 1) % speedSteps.length;
    currentSpeedMultiplier = speedSteps[speedIndex];
    document.documentElement.style.setProperty('--orbit-speed-multiplier', currentSpeedMultiplier);
    document.getElementById('speed-label').textContent = `${currentSpeedMultiplier}x`;
    applyOrbitPhasesForDate(simDateMs);
}

let clockIntervalId = null;

function startClock() {
    if (clockIntervalId !== null) return;
    lastClockTick = performance.now();
    clockIntervalId = setInterval(() => {
        const now = performance.now();
        const dtSec = Math.min(0.5, (now - lastClockTick) / 1000);
        lastClockTick = now;

        if (isPaused || document.hidden) return;

        const deltaDays = dtSec * (365.25 / 22) * currentSpeedMultiplier;
        simDateMs += deltaDays * 86400000;
        if (clockTextEl) {
            clockTextEl.textContent = formatSimDate(simDateMs);
        }
    }, 120);
}

function stopClock() {
    if (clockIntervalId !== null) {
        clearInterval(clockIntervalId);
        clockIntervalId = null;
    }
}

syncRealPositions(true);
startClock();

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
        target.closest('#clock-wrapper') ||
        target.closest('.search-container') ||
        target.closest('.zoom-overlay') ||
        target.closest('.follow-banner') ||
        target.closest('.measure-banner')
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

// Soporte táctil: 1 dedo para rotar 3D, 2 dedos para pinch-to-zoom
let pinchStartDist = 0;
let pinchStartZoom = 1;

function getTouchDist(t1, t2) {
    return Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);
}

stageEl.addEventListener('touchstart', (e) => {
    if (e.touches.length === 2) {
        isDragging = false;
        pinchStartDist = getTouchDist(e.touches[0], e.touches[1]);
        pinchStartZoom = currentZoom;
        return;
    }
    if (e.touches.length !== 1) return;
    startDrag(e.touches[0].clientX, e.touches[0].clientY, e.target);
}, { passive: true });

window.addEventListener('touchmove', (e) => {
    if (e.touches.length === 2 && pinchStartDist > 0 && !isModalOpen()) {
        const dist = getTouchDist(e.touches[0], e.touches[1]);
        const scaleRatio = dist / pinchStartDist;
        currentZoom = Math.max(0.45, Math.min(2.6, pinchStartZoom * scaleRatio));
        applyCamera(false);
        return;
    }
    if (!isDragging || e.touches.length !== 1) return;
    moveDrag(e.touches[0].clientX, e.touches[0].clientY);
}, { passive: true });

window.addEventListener('touchend', (e) => {
    if (e.touches.length < 2) pinchStartDist = 0;
    endDrag();
});
window.addEventListener('touchcancel', () => {
    pinchStartDist = 0;
    endDrag();
});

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
    } else if (layer === 'trails') {
        document.body.classList.toggle('hide-trails', !enabled);
    } else if (layer === 'labels') {
        document.body.classList.toggle('hide-labels', !enabled);
    } else if (layer === 'meteors') {
        meteorsEnabled = enabled;
        if (!enabled) {
            meteors = [];
            stopMeteorsTimer();
        } else {
            scheduleNextMeteor();
        }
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

// Modo Solo Cosmos (ocultar / mostrar HUD)
function toggleZenMode() {
    const active = document.body.classList.toggle('zen-mode');
    if (active) {
        document.getElementById('sidebar').classList.remove('open');
        document.getElementById('layers-popover').classList.remove('open');
        document.getElementById('btn-layers').classList.remove('active');
    }
}

// Pantalla Completa
function toggleFullscreen() {
    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
        document.exitFullscreen?.().catch(() => {});
    }
}

document.addEventListener('fullscreenchange', () => {
    const icon = document.getElementById('fullscreen-icon');
    const btn = document.getElementById('btn-fullscreen');
    const isFs = Boolean(document.fullscreenElement);
    if (btn) btn.classList.toggle('active', isFs);
    if (icon) {
        icon.innerHTML = isFs
            ? '<polyline points="4 14 10 14 10 20"></polyline><polyline points="20 10 14 10 14 4"></polyline><line x1="14" y1="10" x2="21" y2="3"></line><line x1="3" y1="21" x2="10" y2="14"></line>'
            : '<polyline points="15 3 21 3 21 9"></polyline><polyline points="9 21 3 21 3 15"></polyline><line x1="21" y1="3" x2="14" y2="10"></line><line x1="3" y1="21" x2="10" y2="14"></line>';
    }
});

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

    // Si el medidor de distancias está activo, seleccionar cuerpo para medir
    if (measureMode && data.orbitable) {
        pickMeasureBody(id);
        return;
    }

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

// Atajos de teclado (Esc, Espacio, H Solo Cosmos, F Pantalla Completa, M Medidor)
window.addEventListener('keydown', (e) => {
    const activeTag = document.activeElement?.tagName;
    if (e.key === 'Escape') {
        if (isModalOpen()) {
            closeZoom();
        } else if (measureMode) {
            toggleMeasureMode(false);
        } else if (document.body.classList.contains('zen-mode')) {
            toggleZenMode();
        } else if (followedBodyId) {
            stopFollow();
        } else {
            document.getElementById('sidebar').classList.remove('open');
            document.getElementById('layers-popover').classList.remove('open');
            document.getElementById('btn-layers').classList.remove('active');
            document.getElementById('date-popover').classList.remove('open');
            document.getElementById('sim-clock').classList.remove('active');
        }
    } else if (activeTag !== 'INPUT' && activeTag !== 'TEXTAREA' && !isModalOpen()) {
        if (e.code === 'Space' && activeTag !== 'BUTTON') {
            e.preventDefault();
            togglePause();
        } else if (e.key === 'h' || e.key === 'H') {
            toggleZenMode();
        } else if (e.key === 'f' || e.key === 'F') {
            toggleFullscreen();
        } else if (e.key === 'm' || e.key === 'M') {
            toggleMeasureMode();
        }
    }
});

// =====================================================================
// MEDIDOR HOLOGRÁFICO DE DISTANCIA REAL Y TIEMPO-LUZ
// =====================================================================
const measureCanvas = document.getElementById('measure-canvas');
const mCtx = measureCanvas.getContext('2d');
const measureBannerEl = document.getElementById('measure-banner');
const measureReadoutEl = document.getElementById('measure-readout');

let measureMode = false;
let measureBodyA = null;
let measureBodyB = null;
const AU_KM = 149597870.7;
const LIGHT_KM_PER_SEC = 299792.458;

function toggleMeasureMode(forceState) {
    measureMode = typeof forceState === 'boolean' ? forceState : !measureMode;
    document.body.classList.toggle('measure-mode', measureMode);
    document.getElementById('btn-measure').classList.toggle('active', measureMode);
    measureBannerEl.classList.toggle('active', measureMode);

    if (measureMode) {
        stopFollow(false);
        measureBodyA = null;
        measureBodyB = null;
        measureReadoutEl.textContent = 'Toca 2 cuerpos en el mapa';
        clearMeasureCanvas();
    } else {
        measureBodyA = null;
        measureBodyB = null;
        clearMeasureCanvas();
    }
}

function pickMeasureBody(id) {
    if (!measureBodyA || (measureBodyA && measureBodyB)) {
        measureBodyA = id;
        measureBodyB = null;
        measureReadoutEl.textContent = `${universeData[id].title} → toca el segundo cuerpo`;
        clearMeasureCanvas();
    } else if (id !== measureBodyA) {
        measureBodyB = id;
        updateMeasureReadout();
    }
}

function getHelioPositionAU(id, dateMs) {
    if (id === 'sol') return { x: 0, y: 0 };
    if (ephemerisJ2000[id]) {
        const cfg = ephemerisJ2000[id];
        const days = (dateMs - J2000_MS) / 86400000;
        const rad = ((cfg.L0 + cfg.n * days) % 360) * Math.PI / 180;
        return { x: cfg.au * Math.cos(rad), y: cfg.au * Math.sin(rad) };
    }
    if (id === 'luna') {
        const e = getHelioPositionAU('tierra', dateMs);
        return { x: e.x + 0.00257, y: e.y };
    }
    if (id === 'iss') {
        const e = getHelioPositionAU('tierra', dateMs);
        return { x: e.x + 0.00000273, y: e.y };
    }
    if (id === 'cometa') {
        // Aproximación kepleriana de Halley (a=17.83 UA, e=0.967)
        const a = 17.83;
        const e = 0.967;
        const r = (a * (1 - e * e)) / (1 - e * Math.cos(halleyTheta));
        return { x: r * Math.cos(halleyTheta), y: r * Math.sin(halleyTheta) };
    }
    if (id === 'voyager') {
        const year = new Date(dateMs).getUTCFullYear() + new Date(dateMs).getUTCMonth() / 12;
        const distAU = Math.max(1, 162.5 + (year - 2024) * 3.57);
        const rad = -36 * Math.PI / 180;
        return { x: distAU * Math.cos(rad), y: distAU * Math.sin(rad) };
    }
    return { x: 0, y: 0 };
}

function formatLightTime(km) {
    const sec = km / LIGHT_KM_PER_SEC;
    if (sec < 1) return `${(sec * 1000).toFixed(1)} ms luz`;
    if (sec < 60) return `${sec.toFixed(1)} s luz`;
    const mins = Math.floor(sec / 60);
    const remSec = Math.round(sec % 60);
    if (mins < 60) return `${mins}m ${remSec}s luz`;
    const hrs = Math.floor(mins / 60);
    const remMin = mins % 60;
    return `${hrs}h ${remMin}m luz`;
}

function formatDistanceKm(km) {
    if (km < 10000) return `${Math.round(km).toLocaleString('es-ES')} km`;
    if (km < 1000000) return `${(km / 1000).toFixed(1)} mil km`;
    return `${(km / 1000000).toFixed(1)}M km`;
}

function updateMeasureReadout() {
    if (!measureBodyA || !measureBodyB) return;
    const pA = getHelioPositionAU(measureBodyA, simDateMs);
    const pB = getHelioPositionAU(measureBodyB, simDateMs);
    const distAU = Math.hypot(pA.x - pB.x, pA.y - pB.y);
    const distKm = distAU * AU_KM;

    const nameA = universeData[measureBodyA].title;
    const nameB = universeData[measureBodyB].title;
    const auText = distAU >= 0.05 ? ` (${distAU.toFixed(2)} UA)` : '';

    measureReadoutEl.textContent = '';
    const strongNames = document.createElement('strong');
    strongNames.textContent = `${nameA} ↔ ${nameB}`;
    const sep1 = document.createElement('span');
    sep1.className = 'measure-sep';
    sep1.textContent = '·';
    const distNode = document.createTextNode(`${formatDistanceKm(distKm)}${auText}`);
    const sep2 = document.createElement('span');
    sep2.className = 'measure-sep';
    sep2.textContent = '·';
    const lightStrong = document.createElement('strong');
    lightStrong.textContent = formatLightTime(distKm);

    measureReadoutEl.append(strongNames, sep1, distNode, sep2, lightStrong);
}

function clearMeasureCanvas() {
    mCtx.clearRect(0, 0, width, height);
}

function drawMeasureOverlay(t) {
    if (!measureMode || !measureBodyA) return;
    clearMeasureCanvas();

    const elA = document.querySelector(`[data-body="${measureBodyA}"]`);
    if (!elA) return;
    const rA = elA.getBoundingClientRect();
    const x1 = rA.left + rA.width / 2;
    const y1 = rA.top + rA.height / 2;

    const drawReticle = (x, y) => {
        const pulse = 14 + Math.sin(t * 0.005) * 2.5;
        mCtx.save();
        mCtx.strokeStyle = 'rgba(0, 255, 204, 0.85)';
        mCtx.lineWidth = 1.4;
        mCtx.beginPath();
        mCtx.arc(x, y, pulse, 0, Math.PI * 2);
        mCtx.stroke();
        mCtx.restore();
    };

    drawReticle(x1, y1);

    if (!measureBodyB) return;
    const elB = document.querySelector(`[data-body="${measureBodyB}"]`);
    if (!elB) return;
    const rB = elB.getBoundingClientRect();
    const x2 = rB.left + rB.width / 2;
    const y2 = rB.top + rB.height / 2;

    drawReticle(x2, y2);

    // Línea láser holográfica animada entre ambos cuerpos
    mCtx.save();
    const grad = mCtx.createLinearGradient(x1, y1, x2, y2);
    grad.addColorStop(0, 'rgba(0, 255, 204, 0.9)');
    grad.addColorStop(0.5, 'rgba(0, 195, 255, 0.95)');
    grad.addColorStop(1, 'rgba(0, 255, 204, 0.9)');

    // Resplandor exterior
    mCtx.strokeStyle = 'rgba(0, 225, 255, 0.22)';
    mCtx.lineWidth = 6;
    mCtx.beginPath();
    mCtx.moveTo(x1, y1);
    mCtx.lineTo(x2, y2);
    mCtx.stroke();

    // Núcleo discontinuo animado
    mCtx.strokeStyle = grad;
    mCtx.lineWidth = 1.6;
    mCtx.setLineDash([7, 5]);
    mCtx.lineDashOffset = -(t * 0.03);
    mCtx.beginPath();
    mCtx.moveTo(x1, y1);
    mCtx.lineTo(x2, y2);
    mCtx.stroke();
    mCtx.restore();
}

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
// MOTOR ESTELAR REALISTA + BANDA VÍA LÁCTEA + COMETA HALLEY EN VIVO
// =====================================================================
const canvas = document.getElementById('space-canvas');
const ctx = canvas.getContext('2d');
const milkyWayCanvas = document.createElement('canvas');
const mwCtx = milkyWayCanvas.getContext('2d');

let width = window.innerWidth;
let height = window.innerHeight;
let dpr = Math.min(window.devicePixelRatio || 1, 2);
let cosmosRafId = null;
let lastFrameTime = performance.now();

// Cometa Halley: órbita elíptica real (a=365, b=175, foco desplazado 250px, inclinación -24°)
const halleyAnchorEl = document.getElementById('halley-anchor');
const halleyTailEl = document.getElementById('halley-tail');
let halleyTheta = 1.85; // Inicia en cuadrante despejado luciendo su cola antisolar

function updateHalley(dtSec) {
    if (!halleyAnchorEl || !halleyTailEl) return;

    const a = 365;
    const b = 175;
    const focusOffset = 250;
    const tilt = -24 * Math.PI / 180;
    const cosT = Math.cos(tilt);
    const sinT = Math.sin(tilt);

    // Coordenadas locales con el Sol en (0, 0)
    const lx = focusOffset + a * Math.cos(halleyTheta);
    const ly = b * Math.sin(halleyTheta);

    // Rotar la elipse -24°
    const rx = lx * cosT - ly * sinT;
    const ry = lx * sinT + ly * cosT;
    const distFromSun = Math.max(95, Math.hypot(rx, ry));

    // 2ª ley de Kepler aproximada: acelera al acercarse al perihelio
    if (!isPaused) {
        const angularVel = (26 / Math.pow(distFromSun, 1.28)) * currentSpeedMultiplier;
        halleyTheta = (halleyTheta + angularVel * dtSec) % (Math.PI * 2);
    }

    const px = 480 + rx;
    const py = 480 + ry;
    halleyAnchorEl.style.transform = `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0)`;

    // Cola luminosa apuntando estrictamente en dirección opuesta al Sol
    const antiSolarDeg = Math.atan2(ry, rx) * (180 / Math.PI);
    const proximity = Math.max(0, Math.min(1, 1 - (distFromSun - 115) / 500));
    const tailLen = 46 + proximity * 96;
    const tailOpacity = 0.35 + proximity * 0.65;

    halleyTailEl.style.width = `${tailLen.toFixed(0)}px`;
    halleyTailEl.style.opacity = tailOpacity.toFixed(2);
    halleyTailEl.style.transform = `rotateZ(${antiSolarDeg.toFixed(1)}deg)`;
}

function buildMilkyWayBuffer() {
    milkyWayCanvas.width = width;
    milkyWayCanvas.height = height;
    mwCtx.clearRect(0, 0, width, height);

    mwCtx.save();
    mwCtx.translate(width * 0.5, height * 0.48);
    mwCtx.rotate(-0.42);

    const bandLen = Math.hypot(width, height) * 1.15;
    const bandWidth = Math.max(220, Math.min(width, height) * 0.44);

    // Banda principal tenue azul-índigo
    const mainGrad = mwCtx.createLinearGradient(0, -bandWidth, 0, bandWidth);
    mainGrad.addColorStop(0, 'rgba(10, 20, 48, 0)');
    mainGrad.addColorStop(0.32, 'rgba(18, 34, 72, 0.085)');
    mainGrad.addColorStop(0.5, 'rgba(34, 44, 92, 0.145)');
    mainGrad.addColorStop(0.68, 'rgba(26, 22, 68, 0.075)');
    mainGrad.addColorStop(1, 'rgba(10, 20, 48, 0)');
    mwCtx.fillStyle = mainGrad;
    mwCtx.fillRect(-bandLen / 2, -bandWidth, bandLen, bandWidth * 2);

    // Nubes difusas de polvo galáctico muy sutiles
    for (let i = 0; i < 16; i++) {
        const nx = (Math.random() - 0.5) * bandLen * 0.82;
        const ny = (Math.random() - 0.5) * bandWidth * 0.55;
        const nr = Math.random() * 140 + 90;
        const g = mwCtx.createRadialGradient(nx, ny, 0, nx, ny, nr);
        const hue = i % 3 === 0 ? '42, 32, 92' : '22, 52, 96';
        g.addColorStop(0, `rgba(${hue}, 0.065)`);
        g.addColorStop(1, `rgba(${hue}, 0)`);
        mwCtx.fillStyle = g;
        mwCtx.beginPath();
        mwCtx.arc(nx, ny, nr, 0, Math.PI * 2);
        mwCtx.fill();
    }

    // Concentración de microestrellas a lo largo del plano galáctico
    for (let i = 0; i < 380; i++) {
        const sx = (Math.random() - 0.5) * bandLen;
        const spread = (Math.random() + Math.random() + Math.random() - 1.5) / 1.5;
        const sy = spread * bandWidth * 0.72;
        const sr = Math.random() * 0.65 + 0.2;
        const sa = (1 - Math.min(1, Math.abs(spread))) * (Math.random() * 0.34 + 0.06);
        mwCtx.fillStyle = i % 5 === 0 ? `rgba(180, 215, 255, ${sa})` : `rgba(255, 248, 238, ${sa})`;
        mwCtx.beginPath();
        mwCtx.arc(sx, sy, sr, 0, Math.PI * 2);
        mwCtx.fill();
    }

    mwCtx.restore();
}

function resizeCanvas() {
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    measureCanvas.width = Math.floor(width * dpr);
    measureCanvas.height = Math.floor(height * dpr);
    mCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    buildMilkyWayBuffer();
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

let meteorTimerId = null;

function stopMeteorsTimer() {
    if (meteorTimerId !== null) {
        clearTimeout(meteorTimerId);
        meteorTimerId = null;
    }
}

function scheduleNextMeteor() {
    stopMeteorsTimer();
    if (document.hidden || !meteorsEnabled) return;
    const nextTime = Math.random() * 3400 + 2400;
    meteorTimerId = setTimeout(() => {
        meteorTimerId = null;
        if (document.hidden) return;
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

    const t = now || performance.now();
    const dtSec = Math.min(0.1, (t - lastFrameTime) / 1000);
    lastFrameTime = t;

    updateHalley(dtSec);
    if (measureMode) {
        drawMeasureOverlay(t);
        if (measureBodyA && measureBodyB && Math.floor(t / 350) !== Math.floor((t - dtSec * 1000) / 350)) {
            updateMeasureReadout();
        }
    }

    ctx.clearRect(0, 0, width, height);

    // Banda tenue de la Vía Láctea con ligero parallax
    ctx.drawImage(milkyWayCanvas, -starParallaxX * 0.12, -starParallaxY * 0.12, width, height);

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

// =====================================================================
// SUSPENSIÓN TOTAL EN SEGUNDO PLANO (0 % CONSUMO AL SALIR DE LA PESTAÑA)
// =====================================================================
let hiddenAtMs = null;

function suspendSimulation() {
    if (hiddenAtMs === null) hiddenAtMs = Date.now();
    document.body.classList.add('tab-hidden');

    // Detener todos los temporizadores JS
    stopClock();
    stopMeteorsTimer();

    // Cancelar todos los bucles requestAnimationFrame activos
    if (cosmosRafId !== null) {
        cancelAnimationFrame(cosmosRafId);
        cosmosRafId = null;
    }
    if (parallaxRafId !== null) {
        cancelAnimationFrame(parallaxRafId);
        parallaxRafId = null;
    }
    if (followRafId !== null) {
        cancelAnimationFrame(followRafId);
        followRafId = null;
    }

    // Limpiar meteoros a medio recorrido para no congelarlos en pantalla
    meteors = [];
}

function resumeSimulation() {
    document.body.classList.remove('tab-hidden');

    // Actualizar fecha, posiciones orbitales y Halley con el tiempo transcurrido
    if (hiddenAtMs !== null) {
        const elapsedSec = Math.max(0, (Date.now() - hiddenAtMs) / 1000);
        hiddenAtMs = null;

        if (!isPaused && elapsedSec > 0.1) {
            const deltaDays = elapsedSec * (365.25 / 22) * currentSpeedMultiplier;
            simDateMs += deltaDays * 86400000;
            applyOrbitPhasesForDate(simDateMs);
            if (clockTextEl) clockTextEl.textContent = formatSimDate(simDateMs);

            // Avanzar Halley de forma suave (acotado para evitar ciclos excesivos)
            const simSteps = Math.min(200, Math.ceil(elapsedSec * 4));
            const stepDt = Math.min(elapsedSec, 60) / simSteps;
            for (let i = 0; i < simSteps; i++) {
                updateHalley(stepDt);
            }
        }
    }

    lastClockTick = performance.now();
    lastFrameTime = performance.now();

    startClock();
    scheduleNextMeteor();
    resumeCanvasIfNeeded();

    if (followedBodyId && !followRafId) {
        followRafId = requestAnimationFrame(updateFollowLoop);
    }
}

document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        suspendSimulation();
    } else {
        resumeSimulation();
    }
});

window.addEventListener('pagehide', suspendSimulation);
window.addEventListener('pageshow', (e) => {
    if (e.persisted || !document.hidden) resumeSimulation();
});

updateHalley(0);
if (document.hidden) {
    suspendSimulation();
} else {
    resumeCanvasIfNeeded();
}
