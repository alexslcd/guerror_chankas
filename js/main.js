/* Transporte Guerreros Cargo - interacciones */
const WHATSAPP = '51933093774';
const reducirMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const abrirWhatsApp = texto =>
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`, '_blank', 'noopener');

/* ===================== Datos ===================== */
// Ruta principal (en orden de recorrido)
const RUTA = [
    { name: 'Lima',         coords: [-12.0464, -77.0428], mayor: true, sub: 'Punto de partida' },
    { name: 'Lurín',        coords: [-12.2745, -76.8700], sub: 'Lima Sur' },
    { name: 'Cañete',       coords: [-13.0770, -76.3880], sub: 'Lima Provincias' },
    { name: 'San Clemente', coords: [-13.6720, -76.1560], sub: 'Pisco, Ica' },
    { name: 'Huaytará',     coords: [-13.6050, -75.3530], sub: 'Huancavelica' },
    { name: 'Cangallo',     coords: [-13.6280, -74.1440], mayor: true, sub: 'Ayacucho' },
    { name: 'Andahuaylas',  coords: [-13.6556, -73.3872], mayor: true, sub: 'Apurímac · destino final' }
];
// Puntos de atención en Lima
const LIMA = [
    { name: 'Terminal Atocongo',      coords: [-12.1495, -76.9805] },
    { name: 'San Juan de Miraflores', coords: [-12.1560, -76.9700] },
    { name: 'Luna Pizarro',           coords: [-12.0720, -77.0230] },
    { name: 'San Luis',               coords: [-12.0760, -76.9950] },
    { name: 'Ate Santa Anita',        coords: [-12.0430, -76.9700] },
    { name: 'San Juan de Lurigancho', coords: [-11.9770, -77.0000] },
    { name: 'Manchay',                coords: [-12.1050, -76.8600] },
    { name: 'Huaycán',                coords: [-12.0180, -76.8160] },
    { name: 'Callao',                 coords: [-12.0560, -77.1180] }
];
const TODOS = [...RUTA, ...LIMA];

// Galería: cat = camiones | agencias | ruta | video
const GALERIA = [
    { n: 12, cat: 'camiones', c: 'ancho', t: 'Nuestro camión furgón listo para salir' },
    { tipo: 'video', src: 'img/video_1.mp4', poster: 'img/galeria/thumbs/13.jpg', cat: 'video', c: 'alto', t: 'Mira cómo trabajamos' },
    { n: 8,  cat: 'camiones', c: '',      t: 'Nuestro camión en la sierra' },
    { n: 1,  cat: 'agencias', c: 'alto',  t: 'Agencia y equipo de atención' },
    { n: 13, cat: 'ruta',     c: 'ancho', t: 'Flota en parada de ruta' },
    { n: 9,  cat: 'camiones', c: 'alto',  t: 'Furgón cerrado para tus envíos' },
    { n: 11, cat: 'camiones', c: '',      t: 'Dos unidades en carretera' },
    { n: 6,  cat: 'ruta',     c: 'ancho',      t: 'Carretera hacia Andahuaylas' },
    { n: 4,  cat: 'agencias', c: 'alto',  t: 'Agencia en provincia' },
    { n: 10, cat: 'camiones', c: 'ancho', t: 'Con el guerrero a bordo' },
    { n: 14, cat: 'ruta',     c: '',      t: 'Camión en la ruta de sierra' },
    { n: 7,  cat: 'ruta',     c: '',      t: 'Paisaje de nuestra ruta' },
    { n: 5,  cat: 'agencias', c: '',      t: 'Equipo Transporte Guerreros Cargo' },
    { n: 2,  cat: 'agencias', c: 'ancho',      t: 'Atención en agencia' },
    { n: 3,  cat: 'agencias', c: '',      t: 'Atención a clientes' }
];
const CAT_NOMBRE = { camiones: 'Camiones', agencias: 'Agencias', ruta: 'En ruta', video: 'Video' };

/* ===================== General ===================== */
document.getElementById('anio').textContent = new Date().getFullYear();

const navbar = document.getElementById('navbar');
const toTop = document.getElementById('toTop');
const links = [...document.querySelectorAll('.navbar-gc .nav-link')];
const secciones = links.map(l => document.querySelector(l.getAttribute('href'))).filter(Boolean);
function onScroll() {
    const y = window.scrollY;
    navbar.classList.toggle('scrolled', y > 20);
    toTop.classList.toggle('visible', y > 600);
    let actual = secciones[0];
    secciones.forEach(s => { if (s.getBoundingClientRect().top - 140 <= 0) actual = s; });
    links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + actual.id));
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();
toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

const menu = document.getElementById('menu');
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    if (menu.classList.contains('show')) bootstrap.Collapse.getOrCreateInstance(menu).hide();
}));

// Aparición al hacer scroll + contadores
const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
        if (!e.isIntersecting) return;
        e.target.classList.add('in');
        e.target.querySelectorAll('[data-count]').forEach(contar);
        io.unobserve(e.target);
    });
}, { threshold: .12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));
function contar(el) {
    const fin = +el.dataset.count, t0 = performance.now(), dur = 1400;
    (function paso(t) {
        const p = Math.min((t - t0) / dur, 1);
        el.textContent = Math.round(fin * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(paso);
    })(t0);
}

/* ===================== Hero: fotos rotativas ===================== */
(function heroSlider() {
    const slides = [...document.querySelectorAll('.hero-slide')];
    const dots = document.getElementById('heroDots');
    let i = 0, timer;
    slides.forEach((_, k) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.tabIndex = -1;
        b.addEventListener('click', () => { ir(k); reiniciar(); });
        dots.appendChild(b);
    });
    function ir(k) {
        slides[i].classList.remove('active'); dots.children[i].classList.remove('active');
        i = k;
        slides[i].classList.add('active'); dots.children[i].classList.add('active');
    }
    function reiniciar() {
        clearInterval(timer);
        if (!reducirMovimiento) timer = setInterval(() => ir((i + 1) % slides.length), 6000);
    }
    dots.children[0].classList.add('active');
    reiniciar();
})();

/* ===================== Cotizador ===================== */
const selOrigen = document.getElementById('origen');
const selDestino = document.getElementById('destino');
function llenarSelect(sel, valor) {
    const grupoRuta = document.createElement('optgroup'); grupoRuta.label = 'Ruta principal';
    RUTA.forEach(l => grupoRuta.appendChild(new Option(l.name, l.name)));
    const grupoLima = document.createElement('optgroup'); grupoLima.label = 'Puntos en Lima';
    LIMA.forEach(l => grupoLima.appendChild(new Option(l.name, l.name)));
    sel.append(grupoRuta, grupoLima);
    sel.value = valor;
}
llenarSelect(selOrigen, 'Lima');
llenarSelect(selDestino, 'Andahuaylas');

document.getElementById('formCotizar').addEventListener('submit', function (e) {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(this));
    abrirWhatsApp(
        `Hola Transporte Guerreros Cargo, quiero cotizar un envío.\n` +
        `Tipo: ${d.tipo}\nOrigen: ${d.origen}\nDestino: ${d.destino}` +
        (d.detalle ? `\nDetalle: ${d.detalle}` : '')
    );
});

// Botones de servicios: preseleccionan el tipo de envío
document.querySelectorAll('[data-tipo]').forEach(a => a.addEventListener('click', () => {
    document.getElementById(a.dataset.tipo).checked = true;
}));

/* ===================== Mapa de cobertura ===================== */
const map = L.map('map', { scrollWheelZoom: false, zoomControl: false });
L.control.zoom({ position: 'bottomright' }).addTo(map);
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);
map.on('click', () => map.scrollWheelZoom.enable());
map.on('mouseout', () => map.scrollWheelZoom.disable());

const pinIcon = mayor => L.divIcon({
    className: '', html: `<div class="pin${mayor ? ' mayor' : ''}"></div>`,
    iconSize: mayor ? [26, 26] : [16, 16], iconAnchor: mayor ? [13, 13] : [8, 8]
});
const popupHTML = l => `
    <span class="popup-titulo">${l.name}</span>
    <span class="popup-sub">${l.sub || 'Punto de atención en Lima'}</span>
    <a class="popup-btn" target="_blank" rel="noopener"
       href="https://wa.me/${WHATSAPP}?text=${encodeURIComponent('Hola, quiero enviar una encomienda a/desde ' + l.name)}">
       <i class="fab fa-whatsapp"></i> Cotizar envío</a>`;

const marcadores = {};
TODOS.forEach(l => {
    const m = L.marker(l.coords, { icon: pinIcon(l.mayor), riseOnHover: true }).addTo(map).bindPopup(popupHTML(l));
    if (l.mayor) m.bindTooltip(l.name, { permanent: true, direction: 'top', offset: [0, -14], className: 'pin-label' });
    marcadores[l.name] = m;
});

// Línea de la ruta principal (recorrido referencial)
const coordsRuta = RUTA.map(l => l.coords);
L.polyline(coordsRuta, { color: '#0f1114', weight: 9, opacity: .15 }).addTo(map);
const lineaRuta = L.polyline(coordsRuta, { color: '#b3121f', weight: 4, opacity: .9, dashArray: '10 8' }).addTo(map);

const boundsTodo = L.latLngBounds(coordsRuta);
const vistaInicial = () => map.fitBounds(boundsTodo, { padding: [40, 40] });
vistaInicial();
new ResizeObserver(() => map.invalidateSize()).observe(document.getElementById('map'));

function limpiarActivos() {
    document.querySelectorAll('.chip.active, .ruta-timeline button.active').forEach(x => x.classList.remove('active'));
}
function enfocar(l, boton, zoom) {
    limpiarActivos();
    if (boton) boton.classList.add('active');
    map.flyTo(l.coords, zoom, { duration: reducirMovimiento ? 0 : .9 });
    map.once('moveend', () => marcadores[l.name].openPopup());
    if (window.innerWidth < 992) document.getElementById('map').scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// Línea de tiempo de la ruta
const timeline = document.getElementById('rutaTimeline');
RUTA.forEach(l => {
    const li = document.createElement('li');
    if (l.mayor) li.className = 'mayor';
    const b = document.createElement('button');
    b.type = 'button';
    b.innerHTML = `${l.name}<span>${l.sub}</span>`;
    b.addEventListener('click', () => enfocar(l, b, 11));
    li.appendChild(b);
    timeline.appendChild(li);
});

// Chips de Lima
const chips = document.getElementById('chips');
LIMA.forEach(l => {
    const c = document.createElement('button');
    c.type = 'button';
    c.className = 'chip';
    c.innerHTML = `<i class="fas fa-location-dot"></i>${l.name}`;
    c.addEventListener('click', () => enfocar(l, c, 13));
    chips.appendChild(c);
});

// Animación del camión por la ruta
let camion = null, animando = false;
const iconCamion = L.divIcon({ className: '', html: '<div class="camion-pin"><i class="fas fa-truck"></i></div>', iconSize: [42, 42], iconAnchor: [21, 21] });
function recorrido() {
    if (animando) return;
    limpiarActivos();
    map.closePopup();
    map.fitBounds(lineaRuta.getBounds(), { padding: [50, 50] });
    if (camion) map.removeLayer(camion);
    camion = L.marker(coordsRuta[0], { icon: iconCamion, zIndexOffset: 1000 }).addTo(map);
    if (reducirMovimiento) { camion.setLatLng(coordsRuta.at(-1)); return; }

    // longitudes acumuladas para velocidad constante
    const tramos = [];
    let total = 0;
    for (let k = 1; k < coordsRuta.length; k++) {
        const d = map.distance(coordsRuta[k - 1], coordsRuta[k]);
        tramos.push(d); total += d;
    }
    const dur = 7000, t0 = performance.now();
    animando = true;
    (function paso(t) {
        const p = Math.min((t - t0) / dur, 1);
        let rec = p * total, k = 0;
        while (k < tramos.length - 1 && rec > tramos[k]) { rec -= tramos[k]; k++; }
        const f = tramos[k] ? Math.min(rec / tramos[k], 1) : 1;
        const a = coordsRuta[k], b = coordsRuta[k + 1];
        camion.setLatLng([a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]);
        if (p < 1) requestAnimationFrame(paso);
        else { animando = false; marcadores['Andahuaylas'].openPopup(); }
    })(t0);
}
document.getElementById('btnRuta').addEventListener('click', recorrido);
document.getElementById('btnLima').addEventListener('click', () => {
    limpiarActivos(); map.closePopup();
    map.flyToBounds(L.latLngBounds(LIMA.map(l => l.coords).concat([RUTA[0].coords, RUTA[1].coords])), { padding: [40, 40], duration: .9 });
});
document.getElementById('btnReset').addEventListener('click', () => {
    limpiarActivos(); map.closePopup();
    if (camion && !animando) { map.removeLayer(camion); camion = null; }
    vistaInicial();
});

// El camión recorre la ruta automáticamente la primera vez que se ve el mapa
new IntersectionObserver((entries, obs) => {
    if (entries[0].isIntersecting) { setTimeout(recorrido, 600); obs.disconnect(); }
}, { threshold: .5 }).observe(document.getElementById('map'));

/* ===================== Galería ===================== */
const grid = document.getElementById('galeriaGrid');
let visibles = GALERIA;

function pintarGaleria(filtro) {
    visibles = filtro === 'todos' ? GALERIA : GALERIA.filter(g => g.cat === filtro);
    grid.innerHTML = '';
    visibles.forEach((g, i) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = `g-item ${filtro === 'todos' ? g.c : ''} ${g.tipo === 'video' ? 'video' : ''}`;
        b.style.animationDelay = `${i * 40}ms`;
        b.setAttribute('aria-label', `Ver: ${g.t}`);
        const media = g.tipo === 'video'
            ? `<img src="${g.poster}" alt="" loading="lazy"><span class="g-play"><i class="fas fa-play"></i></span>`
            : `<img src="img/galeria/thumbs/${g.n}.jpg" alt="${g.t}" loading="lazy">`;
        b.innerHTML = `${media}<span class="g-cap"><small>${CAT_NOMBRE[g.cat]}</small><strong>${g.t}</strong></span>`;
        b.addEventListener('click', () => abrirLB(i));
        grid.appendChild(b);
    });
}
document.querySelectorAll('.filtro').forEach(f => f.addEventListener('click', () => {
    document.querySelectorAll('.filtro').forEach(x => { x.classList.remove('active'); x.setAttribute('aria-selected', 'false'); });
    f.classList.add('active'); f.setAttribute('aria-selected', 'true');
    pintarGaleria(f.dataset.filtro);
}));
pintarGaleria('todos');

/* Lightbox */
const lb = document.getElementById('lightbox');
const lbImg = document.getElementById('lbImg');
const lbVideo = document.getElementById('lbVideo');
const lbCaption = document.getElementById('lbCaption');
const lbThumbs = document.getElementById('lbThumbs');
let idx = 0, ultimoFoco = null;

function mostrarLB(i) {
    idx = (i + visibles.length) % visibles.length;
    const g = visibles[idx];
    lbVideo.pause();
    if (g.tipo === 'video') {
        lbImg.hidden = true; lbVideo.hidden = false;
        if (!lbVideo.src.endsWith(g.src)) { lbVideo.src = g.src; lbVideo.poster = 'img/galeria/13.jpg'; }
    } else {
        lbVideo.hidden = true; lbImg.hidden = false;
        lbImg.style.animation = 'none'; void lbImg.offsetWidth; lbImg.style.animation = '';
        lbImg.src = `img/galeria/${g.n}.jpg`;
        lbImg.alt = g.t;
    }
    lbCaption.innerHTML = `<b>${idx + 1} / ${visibles.length}</b>${g.t}`;
    [...lbThumbs.children].forEach((t, k) => t.classList.toggle('active', k === idx));
    lbThumbs.children[idx]?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
    // precargar la siguiente
    const sig = visibles[(idx + 1) % visibles.length];
    if (sig.n) new Image().src = `img/galeria/${sig.n}.jpg`;
}
function abrirLB(i) {
    ultimoFoco = document.activeElement;
    lbThumbs.innerHTML = '';
    visibles.forEach((g, k) => {
        const t = document.createElement('button');
        t.type = 'button';
        t.setAttribute('aria-label', g.t);
        t.innerHTML = `<img src="${g.tipo === 'video' ? g.poster : `img/galeria/thumbs/${g.n}.jpg`}" alt="">`;
        t.addEventListener('click', () => mostrarLB(k));
        lbThumbs.appendChild(t);
    });
    lb.hidden = false;
    document.body.classList.add('lb-open');
    mostrarLB(i);
    document.getElementById('lbClose').focus();
}
function cerrarLB() {
    lbVideo.pause();
    lb.hidden = true;
    document.body.classList.remove('lb-open');
    ultimoFoco?.focus();
}
document.getElementById('lbPrev').addEventListener('click', () => mostrarLB(idx - 1));
document.getElementById('lbNext').addEventListener('click', () => mostrarLB(idx + 1));
document.getElementById('lbClose').addEventListener('click', cerrarLB);
lb.addEventListener('click', e => { if (e.target === lb || e.target.id === 'lbStage') cerrarLB(); });
document.addEventListener('keydown', e => {
    if (lb.hidden) return;
    if (e.key === 'Escape') cerrarLB();
    if (e.key === 'ArrowLeft') mostrarLB(idx - 1);
    if (e.key === 'ArrowRight') mostrarLB(idx + 1);
});
// Deslizar con el dedo en móvil
let xInicio = null;
const stage = document.getElementById('lbStage');
stage.addEventListener('touchstart', e => { xInicio = e.touches[0].clientX; }, { passive: true });
stage.addEventListener('touchend', e => {
    if (xInicio === null) return;
    const dx = e.changedTouches[0].clientX - xInicio;
    if (Math.abs(dx) > 50) mostrarLB(idx + (dx < 0 ? 1 : -1));
    xInicio = null;
});

/* ===================== Formulario de contacto ===================== */
document.getElementById('formContacto').addEventListener('submit', function (e) {
    e.preventDefault();
    if (!this.checkValidity()) { this.classList.add('was-validated'); return; }
    const d = Object.fromEntries(new FormData(this));
    abrirWhatsApp(
        `Hola Transporte Guerreros Cargo, soy ${d.nombre}.\nServicio: ${d.servicio}` +
        (d.email ? `\nCorreo: ${d.email}` : '') +
        (d.telefono ? `\nTeléfono: ${d.telefono}` : '') +
        `\n\n${d.mensaje}`
    );
    this.reset();
    this.classList.remove('was-validated');
});
