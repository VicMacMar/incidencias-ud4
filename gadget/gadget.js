
'use strict';

const raiz = document.documentElement;

const INICIAL = {
    texto: '0',
    fuente: 'defecto',
    color: 'normal',
    interlineado: false,
    espaciado: false,
    enlaces: false,
    foco: false,
    animaciones: false,
    guia: false
};

let texto = INICIAL.texto;
let fuente = INICIAL.fuente;
let color = INICIAL.color;

let interlineado = false;
let espaciado = false;
let enlaces = false;
let foco = false;
let animaciones = false;
let guiaActiva = false;

const CLAVE = 'gadget-accesibilidad';

function cargarFuente() {
    if (document.getElementById('fuente-atkinson')) {
        return;
    }

    const enlace = document.createElement('link');
    enlace.id = 'fuente-atkinson';
    enlace.rel = 'stylesheet';
    enlace.href = 'https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&display=swap';

    document.head.append(enlace);
}

const contenedor = document.createElement('div');
contenedor.className = 'gad';

contenedor.innerHTML = `
    <button class="gad-boton" id="gad-boton" type="button"
        aria-label="Abrir opciones de accesibilidad"
        aria-expanded="false" aria-controls="gad-panel">

        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <circle cx="12" cy="4.5" r="2"></circle>
            <path d="M5 8.5h14M12 8.5v6.5M12 15l-3.5 5.5M12 15l3.5 5.5"></path>
        </svg>

        <span class="gad-punto" id="gad-punto" hidden></span>
    </button>

    <div class="gad-panel" id="gad-panel" role="dialog"
        aria-labelledby="gad-titulo" tabindex="-1" hidden>

        <div class="gad-cabecera">
            <h2 id="gad-titulo">Ajustes de accesibilidad</h2>

            <button class="gad-cerrar" id="gad-cerrar"
                type="button" aria-label="Cerrar ajustes de accesibilidad">
                ×
            </button>
        </div>

        <div class="gad-cuerpo">

            <fieldset class="gad-grupo">
                <legend>Tamaño del texto</legend>

                <div class="gad-segmentos gad-seg-4">
                    <label class="gad-opcion">
                        <input type="radio" name="gad-texto" value="0">
                        <span>A</span>
                    </label>

                    <label class="gad-opcion">
                        <input type="radio" name="gad-texto" value="1">
                        <span>A+</span>
                    </label>

                    <label class="gad-opcion">
                        <input type="radio" name="gad-texto" value="2">
                        <span>A++</span>
                    </label>

                    <label class="gad-opcion">
                        <input type="radio" name="gad-texto" value="3">
                        <span>A+++</span>
                    </label>
                </div>
            </fieldset>

            <div class="gad-grupo gad-interruptores">
                <button class="gad-interruptor" data-clave="interlineado"
                    type="button" role="switch" aria-checked="false">
                    <span>Interlineado amplio</span>
                    <span class="gad-pista"></span>
                </button>

                <button class="gad-interruptor" data-clave="espaciado"
                    type="button" role="switch" aria-checked="false">
                    <span>Espaciado entre letras amplio</span>
                    <span class="gad-pista"></span>
                </button>
            </div>

            <fieldset class="gad-grupo">
                <legend>Tipografía</legend>

                <div class="gad-segmentos gad-seg-3">
                    <label class="gad-opcion">
                        <input type="radio" name="gad-fuente" value="defecto">
                        <span><b class="gad-aa">Aa</b><small>Predeterminada</small></span>
                    </label>

                    <label class="gad-opcion">
                        <input type="radio" name="gad-fuente" value="atkinson">
                        <span><b class="gad-aa gad-f-atkinson">Aa</b><small>Atkinson</small></span>
                    </label>

                    <label class="gad-opcion">
                        <input type="radio" name="gad-fuente" value="opendyslexic">
                        <span><b class="gad-aa gad-f-opendyslexic">Aa</b><small>OpenDyslexic</small></span>
                    </label>
                </div>
            </fieldset>

            <fieldset class="gad-grupo">
                <legend>Color y contraste</legend>

                <div class="gad-segmentos gad-seg-4">
                    <label class="gad-opcion">
                        <input type="radio" name="gad-color" value="normal">
                        <span>Normal</span>
                    </label>

                    <label class="gad-opcion">
                        <input type="radio" name="gad-color" value="contraste">
                        <span>Contraste</span>
                    </label>

                    <label class="gad-opcion">
                        <input type="radio" name="gad-color" value="oscuro">
                        <span>Oscuro</span>
                    </label>

                    <label class="gad-opcion">
                        <input type="radio" name="gad-color" value="grises">
                        <span>Grises</span>
                    </label>
                </div>
            </fieldset>

            <div class="gad-grupo gad-interruptores">
                <h3 class="gad-subtitulo">Navegación</h3>

                <button class="gad-interruptor" data-clave="enlaces"
                    type="button" role="switch" aria-checked="false">
                    <span>Resaltar enlaces</span>
                    <span class="gad-pista"></span>
                </button>

                <button class="gad-interruptor" data-clave="foco"
                    type="button" role="switch" aria-checked="false">
                    <span>Foco reforzado</span>
                    <span class="gad-pista"></span>
                </button>

                <button class="gad-interruptor" data-clave="animaciones"
                    type="button" role="switch" aria-checked="false">
                    <span>Detener animaciones</span>
                    <span class="gad-pista"></span>
                </button>

                <button class="gad-interruptor" data-clave="guia"
                    type="button" role="switch" aria-checked="false">
                    <span>Guía de lectura</span>
                    <span class="gad-pista"></span>
                </button>
            </div>

        </div>

        <div class="gad-pie">
            <button class="gad-restablecer" id="gad-restablecer">
                Restablecer todo
            </button>

            <p class="gad-nota">
                Tus ajustes se guardan en este navegador.
            </p>
        </div>
    </div>
`;

document.body.append(contenedor);

const boton = document.getElementById('gad-boton');
const panel = document.getElementById('gad-panel');
const cerrar = document.getElementById('gad-cerrar');
const punto = document.getElementById('gad-punto');
const restablecer = document.getElementById('gad-restablecer');

const guia = document.createElement('div');
guia.className = 'gad-guia';
guia.setAttribute('aria-hidden', 'true');
guia.hidden = true;

contenedor.append(guia);

function abrirPanel() {
    panel.hidden = false;
    contenedor.classList.add('gad-abierto');

    boton.setAttribute('aria-expanded', 'true');
    panel.focus();
}

function cerrarPanel() {
    panel.hidden = true;
    contenedor.classList.remove('gad-abierto');

    boton.setAttribute('aria-expanded', 'false');
    boton.focus();
}

boton.addEventListener('click', abrirPanel);
cerrar.addEventListener('click', cerrarPanel);

document.addEventListener('keydown', function (evento) {
    if (evento.key === 'Escape' && !panel.hidden) {
        cerrarPanel();
    }
});

function aplicarCambios() {

    raiz.dataset.gadTexto = texto;
    raiz.dataset.gadFuente = fuente;
    raiz.dataset.gadColor = color;

    raiz.toggleAttribute('data-gad-interlineado', interlineado);
    raiz.toggleAttribute('data-gad-espaciado', espaciado);
    raiz.toggleAttribute('data-gad-enlaces', enlaces);
    raiz.toggleAttribute('data-gad-foco', foco);
    raiz.toggleAttribute('data-gad-animaciones', animaciones);

    guia.hidden = !guiaActiva;

    if (fuente === 'atkinson') {
        cargarFuente();
    }
}

function actualizarPanel() {

    const radios = panel.querySelectorAll('input[type="radio"]');

    radios.forEach(function (campo) {

        if (campo.name === 'gad-texto' && campo.value === texto) {
            campo.checked = true;
        }

        if (campo.name === 'gad-fuente' && campo.value === fuente) {
            campo.checked = true;
        }

        if (campo.name === 'gad-color' && campo.value === color) {
            campo.checked = true;
        }
    });

    const interruptores = panel.querySelectorAll('[data-clave]');

    interruptores.forEach(function (control) {

        const nombre = control.dataset.clave;
        let activo = false;

        if (nombre === 'interlineado') activo = interlineado;
        if (nombre === 'espaciado') activo = espaciado;
        if (nombre === 'enlaces') activo = enlaces;
        if (nombre === 'foco') activo = foco;
        if (nombre === 'animaciones') activo = animaciones;
        if (nombre === 'guia') activo = guiaActiva;

        control.setAttribute('aria-checked', activo);
    });

    if (
        texto !== '0' ||
        fuente !== 'defecto' ||
        color !== 'normal' ||
        interlineado ||
        espaciado ||
        enlaces ||
        foco ||
        animaciones ||
        guiaActiva
    ) {
        punto.hidden = false;
    } else {
        punto.hidden = true;
    }
}

function guardarAjustes() {

    const ajustes = {
        texto: texto,
        fuente: fuente,
        color: color,
        interlineado: interlineado,
        espaciado: espaciado,
        enlaces: enlaces,
        foco: foco,
        animaciones: animaciones,
        guia: guiaActiva
    };

    try {
        localStorage.setItem(CLAVE, JSON.stringify(ajustes));
    } catch (error) {
    }
}

function actualizar() {
    aplicarCambios();
    actualizarPanel();
    guardarAjustes();
}

panel.addEventListener('change', function (evento) {

    const campo = evento.target;

    if (campo.name === 'gad-texto') {
        texto = campo.value;
    }

    if (campo.name === 'gad-fuente') {
        fuente = campo.value;
    }

    if (campo.name === 'gad-color') {
        color = campo.value;
    }

    actualizar();
});

panel.addEventListener('click', function (evento) {

    const control = evento.target.closest('[data-clave]');

    if (!control) {
        return;
    }

    const nombre = control.dataset.clave;

    if (nombre === 'interlineado') interlineado = !interlineado;
    if (nombre === 'espaciado') espaciado = !espaciado;
    if (nombre === 'enlaces') enlaces = !enlaces;
    if (nombre === 'foco') foco = !foco;
    if (nombre === 'animaciones') animaciones = !animaciones;
    if (nombre === 'guia') guiaActiva = !guiaActiva;

    actualizar();
});

restablecer.addEventListener('click', function () {

    texto = '0';
    fuente = 'defecto';
    color = 'normal';

    interlineado = false;
    espaciado = false;
    enlaces = false;
    foco = false;
    animaciones = false;
    guiaActiva = false;

    actualizar();
});

function cargarAjustes() {

    try {

        const guardado = localStorage.getItem(CLAVE);

        if (guardado !== null) {

            const ajustes = JSON.parse(guardado);

            if (['0', '1', '2', '3'].includes(ajustes.texto)) {
                texto = ajustes.texto;
            }

            if (['defecto', 'atkinson', 'opendyslexic'].includes(ajustes.fuente)) {
                fuente = ajustes.fuente;
            }

            if (['normal', 'contraste', 'oscuro', 'grises'].includes(ajustes.color)) {
                color = ajustes.color;
            }

            if (typeof ajustes.interlineado === 'boolean') {
                interlineado = ajustes.interlineado;
            }

            if (typeof ajustes.espaciado === 'boolean') {
                espaciado = ajustes.espaciado;
            }

            if (typeof ajustes.enlaces === 'boolean') {
                enlaces = ajustes.enlaces;
            }

            if (typeof ajustes.foco === 'boolean') {
                foco = ajustes.foco;
            }

            if (typeof ajustes.animaciones === 'boolean') {
                animaciones = ajustes.animaciones;
            }

            if (typeof ajustes.guia === 'boolean') {
                guiaActiva = ajustes.guia;
            }
        }

    } catch (error) {
    }
}

document.addEventListener('pointermove', function (evento) {

    if (guiaActiva) {
        guia.style.transform = 'translateY(' + evento.clientY + 'px)';
    }
});

document.addEventListener('focusin', function (evento) {

    if (guiaActiva && !contenedor.contains(evento.target)) {

        const posicion = evento.target.getBoundingClientRect();

        guia.style.transform = 'translateY(' +
            (posicion.top + posicion.height / 2) + 'px)';
    }
});

cargarAjustes();
aplicarCambios();
actualizarPanel();
