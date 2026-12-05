// =====================================================================
// BASE DE DATOS ENRIQUECIDA DEL COSMOS (ORBIT)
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
        gravity: "274 m/s² (28g)",
        period: "230 millones de años (Órbita Galáctica)",
        curiosity: "Cada segundo, el núcleo del Sol fusiona 600 millones de toneladas de hidrógeno en helio, liberando la energía que sostiene la vida en la Tierra. Su luz tarda 8 minutos y 20 segundos en alcanzarnos.",
        images: [
            "https://assets.science.nasa.gov/content/dam/science/cds/ciencia/sistema-solar/2025/5-2-2024_2000_to_5-3-2024_1034_171-131.2024-05-03_07_24_21.gif",
            "https://upload.wikimedia.org/wikipedia/commons/b/b4/The_Sun_by_the_Atmospheric_Imaging_Assembly_of_NASA%27s_Solar_Dynamics_Observatory_-_20100819.jpg"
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
        gravity: "3.7 m/s² (0.38g)",
        period: "88 días terrestres",
        curiosity: "A pesar de estar pegado al Sol, las sondas MESSENGER y Mariner 10 detectaron depósitos de hielo de agua en el fondo de sus cráteres polares permanentemente en sombra.",
        images: [
            "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExbHdidDM0b3h6ZnBkeDl6Mm92bmt2andlanFhMG43eWJma3BsNTE1OSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/l0HlO4V8iCRME3i0g/giphy.gif",
            "https://upload.wikimedia.org/wikipedia/commons/4/4a/Mercury_in_true_color.jpg"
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
        gravity: "8.87 m/s² (0.90g)",
        period: "225 días terrestres",
        curiosity: "Venus rota en sentido contrario a la mayoría de los planetas (rotación retrógrada) y de forma tan pausada que un día en Venus (243 días terrestres) dura más que todo su año solar.",
        images: [
            "https://upload.wikimedia.org/wikipedia/commons/0/0e/Venus_Rotation_Movie.gif",
            "https://upload.wikimedia.org/wikipedia/commons/e/e5/Venus-real_color.jpg"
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
        gravity: "9.807 m/s² (1g)",
        period: "365.25 días terrestres",
        curiosity: "La Tierra es el planeta más denso del sistema solar y el único con placas tectónicas activas conocidas, las cuales reciclan carbono y estabilizan el clima a lo largo de eones.",
        images: [
            "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/EpicEarth-Globespin%282016May29%29.gif/960px-EpicEarth-Globespin%282016May29%29.gif",
            "https://upload.wikimedia.org/wikipedia/commons/9/97/The_Earth_seen_from_Apollo_17.jpg"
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
        gravity: "3.72 m/s² (0.38g)",
        period: "687 días terrestres",
        curiosity: "Alberga el volcán más imponente conocido, el Monte Olimpo (22 km de altitud, tres veces la altura del Everest), y el gigantesco cañón Valles Marineris.",
        images: [
            "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExZWU0eWswYm5hOWUxdmlucWI1Z2g4OTVrcDU1Ym1zaTU5OTE4eHBsOCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/J2WSNk9IQlxJ0S37wb/giphy.gif",
            "https://upload.wikimedia.org/wikipedia/commons/0/02/OSIRIS_Mars_true_color.jpg"
        ]
    },
    jupiter: {
        title: "Júpiter",
        type: "Gigante Gaseoso Joviano",
        text: "El rey indiscutible de los planetas. Posee más del doble de la masa de todos los demás cuerpos juntos. Su potente gravedad actúa como un aspirador cósmico que desvía cometas peligrosos.",
        dist: "5.20 UA (778.5M km)",
        temp: "-110 °C (Nivel de nubes)",
        mass: "1.898 × 10²⁷ kg (318 Tierras)",
        diameter: "139,820 km",
        gravity: "24.79 m/s² (2.53g)",
        period: "11.86 años terrestres",
        curiosity: "Su famosa 'Gran Mancha Roja' es un anticiclón titánico en el que cabría la Tierra entera. Lleva observándose ininterrumpidamente desde hace más de tres siglos.",
        images: [
            "https://media3.giphy.com/media/v1.Y2lkPTZjMDliOTUyMDVlbGx4NGFiOTd1YTRwY3VrM3hqY3F5NXNyNmlzYWN0bHRyMTY4bSZlcD12MV9zdGlja2Vyc19zZWFyY2gmY3Q9cw/e6l0YRVArTH8I/source.gif",
            "https://images-assets.nasa.gov/image/PIA00069/PIA00069~orig.jpg"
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
        gravity: "10.44 m/s² (1.06g)",
        period: "29.45 años terrestres",
        curiosity: "Saturno es el único planeta del sistema solar cuya densidad media es menor que la del agua (0.687 g/cm³). Si encontráramos una bañera cósmica gigante, ¡Saturno flotaría!",
        images: [
            "https://media.giphy.com/media/mFqPsiBhLZ0wo/giphy.gif",
            "https://images-assets.nasa.gov/image/PIA01486/PIA01486~orig.jpg"
        ]
    },
    urano: {
        title: "Urano",
        type: "Gigante de Hielo",
        text: "Urano es el séptimo planeta del sistema solar, un gigante de hielo situado a una distancia promedio de 2,870 millones de kilómetros (19.2 UA) del Sol, sin superficie sólida. Su interior está compuesto principalmente por un denso fluido de agua, metano y amoníaco sobre un pequeño núcleo rocoso, envuelto en una atmósfera de hidrógeno, helio y metano que le da su tono cian característico.",
        dist: "19.2 UA (2,870M km)",
        temp: "-224 °C (Mínima registrada)",
        mass: "8.681 × 10²⁵ kg (14.5 Tierras)",
        diameter: "50,724 km",
        gravity: "8.69 m/s² (0.89g)",
        period: "84 años terrestres",
        curiosity: "Urano gira prácticamente tumbado sobre su órbita con una inclinación axial de casi 98°, provocando estaciones extremas de 21 años seguidos de luz solar o completa oscuridad en cada polo.",
        images: [
            "https://images-assets.nasa.gov/image/PIA18182/PIA18182~orig.jpg",
            "https://images-assets.nasa.gov/image/PIA01280/PIA01280~orig.jpg"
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
        gravity: "1.62 m/s² (0.166g)",
        period: "27.3 días terrestres",
        curiosity: "Las huellas dejadas por los 12 astronautas del programa Apolo permanecerán intactas durante millones de años gracias a la ausencia de viento, lluvia o erosión atmosférica.",
        images: [
            "https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExaGdpMmxjcXJ3dGtsaXVlanY2MTlxZTFpa2ZndDI3OGF0ZXI5ZHY3ayZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/i1iA5wwEuRQNq/giphy.gif",
            "https://images-assets.nasa.gov/image/PIA00305/PIA00305~orig.jpg"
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
        gravity: "Infinita en la Singularidad",
        period: "Estrellas cercanas orbitan a 8,000 km/s",
        curiosity: "En mayo de 2022, el consorcio Event Horizon Telescope (EHT) publicó la primera fotografía real de la silueta de gas brillante girando alrededor de Sagitario A*.",
        images: [
            "https://images-assets.nasa.gov/image/PIA23122/PIA23122~orig.jpg"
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
        gravity: "0.001 m/s²",
        period: "75 a 76 años",
        curiosity: "Es el único cometa visible a simple vista que una persona puede contemplar dos veces en su vida. Su última visita fue en 1986 y regresará en el año 2061.",
        images: [
            "https://upload.wikimedia.org/wikipedia/commons/2/2a/Lspn_comet_halley.jpg"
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
        gravity: "Muy baja y heterogénea",
        period: "3 a 6 años orbitales",
        curiosity: "Casi la mitad de la masa de todo el cinturón está concentrada en solo cuatro cuerpos: los planetas enanos Ceres, Vesta, Palas e Higía.",
        images: [
            "https://images-assets.nasa.gov/image/PIA00136/PIA00136~orig.jpg"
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
        gravity: "Gradiente nebular difuso",
        period: "Evolución activa en millones de años",
        curiosity: "En su interior se han fotografiado más de 150 discos protoplanetarios ('proplyds'), sistemas solares gemelos al nuestro formándose ahora mismo.",
        images: [
            "https://upload.wikimedia.org/wikipedia/commons/f/f3/Orion_Nebula_-_Hubble_2006_mosaic_18000.jpg"
        ]
    }
};

let currentImgIndex = 0;
let imgRotationAngle = 0;
let activeObjId = '';
let camTransitionTimer = null;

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

// =====================================================================
// GESTIÓN DE SIDEBARS (SOLO CLICK - CERO HOVER MOLESTO)
// =====================================================================
function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    sidebar.classList.toggle('open');
}

function toggleControlPanel() {
    const panel = document.getElementById('control-panel');
    panel.classList.toggle('open');
}

// =====================================================================
// ESTADO ORBITAL Y TIEMPO (HUD DERECHO)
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
    document.documentElement.style.setProperty('--orbit-speed-multiplier', multiplier);
    document.querySelectorAll('.speed-btn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
}

// =====================================================================
// CÁMARA, ORBIT CONTROLS (CLICK & DRAG) Y ZOOM INTERACTIVO
// =====================================================================
let currentCamX = 60;
let currentCamZ = -12;
let currentZoom = 1.0;

const cameraPresets = {
    '3d': { x: 60, z: -12 },
    '2d': { x: 0, z: 0 },
    'iso': { x: 45, z: 45 },
    'front': { x: 82, z: 0 }
};

function applyCamera(smooth = false) {
    const solarSystem = document.getElementById('solar-system');
    if (smooth) {
        solarSystem.classList.add('smooth-transition');
        clearTimeout(camTransitionTimer);
        camTransitionTimer = setTimeout(() => solarSystem.classList.remove('smooth-transition'), 600);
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
    currentZoom = Math.max(0.45, Math.min(2.4, currentZoom + amount));
    applyCamera(false);
}

function resetCameraView() {
    currentZoom = 1.0;
    setCamera('3d', document.querySelector('.cam-btn'));
}

// Manejo de Click & Drag y Táctil (Arrastrar para rotar el espacio 3D libremente)
let isDragging = false;
let startX = 0, startY = 0;
let hasDragged = false;
const stageEl = document.getElementById('space-stage');

function isUiTarget(target) {
    return Boolean(
        target.closest('#sidebar') ||
        target.closest('#control-panel') ||
        target.closest('.search-container') ||
        target.closest('.zoom-overlay')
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
    currentCamX = Math.max(0, Math.min(88, currentCamX - dy * 0.35));

    startX = clientX;
    startY = clientY;

    applyCamera(false);
}

function endDrag() {
    if (!isDragging) return;
    isDragging = false;
    setTimeout(() => { hasDragged = false; }, 50);
}

stageEl.addEventListener('mousedown', (e) => {
    startDrag(e.clientX, e.clientY, e.target);
});

window.addEventListener('mousemove', (e) => {
    moveDrag(e.clientX, e.clientY);
});

window.addEventListener('mouseup', endDrag);

// Soporte táctil para móviles y tablets
stageEl.addEventListener('touchstart', (e) => {
    if (e.touches.length !== 1) return;
    const t = e.touches[0];
    startDrag(t.clientX, t.clientY, e.target);
}, { passive: true });

window.addEventListener('touchmove', (e) => {
    if (!isDragging || e.touches.length !== 1) return;
    const t = e.touches[0];
    moveDrag(t.clientX, t.clientY);
}, { passive: true });

window.addEventListener('touchend', endDrag);
window.addEventListener('touchcancel', endDrag);

// Manejo de Rueda del Ratón (Zoom interactivo fluido)
window.addEventListener('wheel', (e) => {
    // Si el zoom modal de detalle está abierto, permitir scroll normal en su ficha
    if (document.getElementById('zoom-overlay').classList.contains('active')) return;
    if (e.target.closest('#sidebar') || e.target.closest('#control-panel')) return;

    e.preventDefault();
    const zoomDelta = e.deltaY > 0 ? -0.09 : 0.09;
    adjustZoom(zoomDelta);
}, { passive: false });

// Opción 6: Destino Aleatorio
function selectRandomObject() {
    const keys = Object.keys(universeData);
    let randomKey = keys[Math.floor(Math.random() * keys.length)];
    if (randomKey === activeObjId && keys.length > 1) {
        randomKey = keys[(keys.indexOf(randomKey) + 1) % keys.length];
    }
    selectObject(randomKey);
}

// Interruptores de capas
function toggleOrbitLines(show) {
    if (show) {
        document.body.classList.remove('hide-orbits');
    } else {
        document.body.classList.add('hide-orbits');
    }
}

let meteorsEnabled = true;
function toggleMeteors(enabled) {
    meteorsEnabled = enabled;
    if (!enabled) meteors = [];
}

let parallaxEnabled = true;
function toggleParallax(enabled) {
    parallaxEnabled = enabled;
    if (!enabled) {
        stageEl.style.setProperty('--mouse-x', '0deg');
        stageEl.style.setProperty('--mouse-y', '0deg');
    }
}

// =====================================================================
// GESTIÓN DE PESTAÑAS EN EL MODAL DE DETALLES
// =====================================================================
function switchTab(tabId, btn) {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));

    if (btn) btn.classList.add('active');
    const target = document.getElementById(`tab-${tabId}`);
    if (target) target.classList.add('active');
}

// SELECCIONAR OBJETO Y ACTIVAR ZOOM
function selectObject(id) {
    // Si se estaba arrastrando la pantalla, no abrir el modal
    if (hasDragged) return;

    const data = universeData[id];
    if (!data) return;
    activeObjId = id;
    currentImgIndex = 0;
    imgRotationAngle = 0;

    hideTooltip();

    if (window.innerWidth <= 900) {
        document.getElementById('sidebar').classList.remove('open');
        document.getElementById('control-panel').classList.remove('open');
    }

    // Actualizar datos de todas las pestañas
    document.getElementById('info-title').innerText = data.title;
    document.getElementById('info-type').innerText = data.type;
    document.getElementById('info-text').innerText = data.text;
    document.getElementById('data-dist').innerText = data.dist;
    document.getElementById('data-temp').innerText = data.temp;

    document.getElementById('data-mass').innerText = data.mass || 'N/A';
    document.getElementById('data-diameter').innerText = data.diameter || 'N/A';
    document.getElementById('data-gravity').innerText = data.gravity || 'N/A';
    document.getElementById('data-period').innerText = data.period || 'N/A';

    document.getElementById('info-curiosity').innerText = data.curiosity || 'Datos de exploración en procesamiento...';

    // Resetear a pestaña principal
    switchTab('general', document.querySelector('.tab-btn'));

    const imgEl = document.getElementById('current-cosmic-img');
    const viewerEl = document.getElementById('image-viewer-3d');
    const hintEl = document.getElementById('rotation-hint');
    const hasMultipleImages = Array.isArray(data.images) && data.images.length > 1;

    if (hintEl) hintEl.style.display = hasMultipleImages ? 'flex' : 'none';
    if (viewerEl) viewerEl.classList.toggle('single-image', !hasMultipleImages);

    imgEl.alt = data.title;
    imgEl.onerror = () => {
        if (hasMultipleImages && currentImgIndex === 0 && data.images[1]) {
            currentImgIndex = 1;
            imgEl.src = data.images[1];
        } else {
            imgEl.onerror = null;
            imgEl.src = 'favicon.svg';
        }
    };
    imgEl.src = data.images[0];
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
    const midAngle = imgRotationAngle + 180;
    imgRotationAngle += 360;

    imgEl.style.transform = `rotate(${midAngle}deg) scale(0.9)`;
    imgEl.style.opacity = "0.4";
    setTimeout(() => {
        imgEl.src = data.images[currentImgIndex];
        imgEl.style.transform = `rotate(${imgRotationAngle}deg) scale(1)`;
        imgEl.style.opacity = "1";
    }, 220);
}

function closeZoom() {
    document.getElementById('zoom-overlay').classList.remove('active');
    document.getElementById('space-stage').classList.remove('zoomed');
}

// BUSCADOR EN TIEMPO REAL (SIN SENSIBILIDAD A TILDES Y APERTURA AUTOMÁTICA)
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

// Seleccionar primer resultado al pulsar Enter en el buscador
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

// Atajos de teclado globales (Escape cierra modal/paneles, Espacio pausa/reanuda)
window.addEventListener('keydown', (e) => {
    const activeTag = document.activeElement?.tagName;
    if (e.key === 'Escape') {
        const zoomOverlay = document.getElementById('zoom-overlay');
        if (zoomOverlay.classList.contains('active')) {
            closeZoom();
        } else {
            document.getElementById('sidebar').classList.remove('open');
            document.getElementById('control-panel').classList.remove('open');
        }
    } else if (e.code === 'Space' && activeTag !== 'INPUT' && activeTag !== 'TEXTAREA' && activeTag !== 'BUTTON') {
        if (!document.getElementById('zoom-overlay').classList.contains('active')) {
            e.preventDefault();
            togglePause();
        }
    }
});

// =====================================================================
// PARALLAX 3D SUTIL CON EL RATÓN (SOLO EN REPOSO)
// =====================================================================
let targetTiltX = 0, targetTiltY = 0;
let currentTiltX = 0, currentTiltY = 0;
let isParallaxDirty = false;

window.addEventListener('mousemove', (e) => {
    if (!parallaxEnabled || isDragging) return;
    if (document.getElementById('zoom-overlay').classList.contains('active')) return;
    
    const normX = (e.clientX / window.innerWidth) - 0.5;
    const normY = (e.clientY / window.innerHeight) - 0.5;
    
    targetTiltX = normX * 8;
    targetTiltY = -normY * 6;
    isParallaxDirty = true;
}, { passive: true });

function animateParallax() {
    if (parallaxEnabled && !isDragging && isParallaxDirty) {
        const diffX = targetTiltX - currentTiltX;
        const diffY = targetTiltY - currentTiltY;

        if (Math.abs(diffX) > 0.02 || Math.abs(diffY) > 0.02) {
            currentTiltX += diffX * 0.08;
            currentTiltY += diffY * 0.08;

            stageEl.style.setProperty('--mouse-x', `${currentTiltX.toFixed(2)}deg`);
            stageEl.style.setProperty('--mouse-y', `${currentTiltY.toFixed(2)}deg`);
        } else {
            isParallaxDirty = false;
        }
    }
    requestAnimationFrame(animateParallax);
}
animateParallax();

// =====================================================================
// TOOLTIP HOLOGRÁFICO HOVER HUD
// =====================================================================
const tooltip = document.getElementById('planet-tooltip');
const tooltipName = document.getElementById('tooltip-name');
const tooltipType = document.getElementById('tooltip-type');

function showTooltip(e, name, type) {
    if (isDragging) return;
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
        if (document.getElementById('zoom-overlay').classList.contains('active')) return;
        showTooltip(e, el.getAttribute('data-tooltip-name'), el.getAttribute('data-tooltip-type'));
    });
    el.addEventListener('mousemove', (e) => {
        tooltip.style.left = `${e.clientX}px`;
        tooltip.style.top = `${e.clientY}px`;
    }, { passive: true });
    el.addEventListener('mouseleave', hideTooltip);
});

// =====================================================================
// MOTOR DE ESTRELLAS FUGACES & CANVAS ULTRA EFICIENTE (60FPS)
// =====================================================================
const canvas = document.getElementById('space-canvas');
const ctx = canvas.getContext('2d');
let width = canvas.width = window.innerWidth;
let height = canvas.height = window.innerHeight;

window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    initStarClusters();
}, { passive: true });

// Estrellas Centelleantes
let stars = [];
function initStarClusters() {
    stars = [];
    const count = Math.min(100, Math.floor((width * height) / 12000));
    for (let i = 0; i < count; i++) {
        stars.push({
            x: Math.random() * width,
            y: Math.random() * height,
            radius: Math.random() * 1.3 + 0.3,
            alpha: Math.random() * 0.8 + 0.2,
            speed: Math.random() * 0.015 + 0.005,
            color: Math.random() > 0.3 ? '#ffffff' : (Math.random() > 0.5 ? '#73d2ff' : '#ffd580')
        });
    }
}
initStarClusters();

// Meteoros / Estrellas Fugaces
let meteors = [];
function spawnMeteor() {
    if (!meteorsEnabled) return;
    if (document.getElementById('zoom-overlay').classList.contains('active')) return;
    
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
    const nextTime = Math.random() * 3000 + 2000;
    setTimeout(() => {
        spawnMeteor();
        scheduleNextMeteor();
    }, nextTime);
}
scheduleNextMeteor();

function renderCosmos() {
    if (document.getElementById('zoom-overlay').classList.contains('active')) {
        requestAnimationFrame(renderCosmos);
        return;
    }

    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        s.alpha += s.speed;
        if (s.alpha > 0.95 || s.alpha < 0.2) s.speed = -s.speed;
        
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

            const tailX = m.x - (m.vx / Math.hypot(m.vx, m.vy)) * m.length;
            const tailY = m.y - (m.vy / Math.hypot(m.vx, m.vy)) * m.length;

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

    requestAnimationFrame(renderCosmos);
}
renderCosmos();
