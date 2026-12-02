// Convierte el HTML privado del nodo en un «visor» que abre UN recurso por dirección:
//   visor-f2.html?recurso=r04   (F2 acepta también visor-f2.html#r04)
// Sin ?recurso= funciona como el curso completo. Se quitan los medios que en Open edX van como archivos
// propios (PDF, bienvenida animada, tutoriales con voz).
import { bloqueBase64 } from './extraer.mjs';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

// Capa del sistema de diseño CriterIA V1.4 (12-11-2026): ver v14/. Se aplica al construir; los privados no cambian.
const V14 = join(dirname(fileURLToPath(import.meta.url)), 'v14');
const v14 = f => readFileSync(join(V14, f), 'utf8');
const fuente = f => readFileSync(join(V14, 'fuentes', f)).toString('base64');

// Sustituye exactamente `n` apariciones; si el original cambió, la construcción se detiene en vez de publicar a medias.
function cambiar(html, viejo, nuevo, n = 1) {
  const partes = html.split(viejo);
  if (partes.length - 1 !== n) throw Error(`V1.4: esperaba ${n} aparición(es) de «${viejo.slice(0, 90)}» y hay ${partes.length - 1}.`);
  return partes.join(nuevo);
}

const BARRA_VIEJA = '<button class="circle" id="fullscreen" aria-label="Pantalla completa" title="Pantalla completa"></button>'
  + '<button class="circle" id="home" aria-label="Volver a la portada" title="Volver a la portada"></button>'
  + '<button class="circle access" id="access" aria-label="Accesibilidad y ayuda" title="Accesibilidad y ayuda"></button>';
// Orden V1.4 (§5.9): Inicio · Instrucciones · Pantalla completa · Accesibilidad.
const BARRA_V14 = '<button class="circle" id="home" type="button" aria-label="Inicio"></button>'
  + '<button class="circle" id="instructions" type="button" aria-label="Instrucciones"></button>'
  + '<button class="circle" id="fullscreen" type="button" aria-label="Pantalla completa"></button>'
  + '<button class="circle access" id="access" type="button" aria-label="Accesibilidad"></button>';
const CINE_HOME = '<button class="circle cinema-home" id="cinema-home" aria-label="Volver a la portada" title="Volver a la portada"></button>';
const CINE_V14 = '<button class="circle cinema-home" id="cinema-home" type="button" aria-label="Inicio"></button>'
  + '<button class="circle" id="cinema-instructions" type="button" aria-label="Instrucciones"></button>'
  + '<button class="circle" id="cinema-fullscreen" type="button" aria-label="Pantalla completa"></button>'
  + '<button class="circle access" id="cinema-access" type="button" aria-label="Accesibilidad"></button>';

export function aplicarV14(html, nodo) {
  let h = cambiar(html, BARRA_VIEJA, BARRA_V14);
  // Barra de los recursos: Inicio pasa junto a los demás círculos, en el mismo orden de la barra superior.
  h = cambiar(h, CINE_HOME, '');
  const f2 = nodo.clave === 'f2';
  h = f2
    ? h.replace(/<button class="circle" id="cinema-fullscreen" aria-label="Pantalla completa"><\/button>\s*<button class="circle access" id="cinema-access" aria-label="Accesibilidad y ayuda"><\/button>/, () => CINE_V14)
    : h.replace(/<button class="circle" id="cinema-fullscreen" aria-label="Pantalla completa" title="Pantalla completa"><\/button>\s*<button class="circle access" id="cinema-access" aria-label="Accesibilidad y ayuda" title="Accesibilidad y ayuda"><\/button>/, () => CINE_V14);
  if (!h.includes('id="cinema-instructions"')) throw Error('V1.4: no encontré la barra de los recursos (#cinema).');
  let estilo = v14('v14.css');
  if (f2) {
    // Categoría Fundamentación (verde) en lugar de la paleta rosa de Comprensión.
    h = cambiar(h, '--category:#B64F8C;--category-light:#E28DC1', '--category:#94B43B;--category-light:#C0D881');
    h = cambiar(h, "node === 'f2' ? '#B64F8C' : '#FF796F'", "node === 'f2' ? '#94B43B' : '#FF796F'", 2);
    const antes = h;
    h = h.replace(/(class="intro-blob a" d="[^"]*" fill=")#E28DC1"/, '$1var(--category-light)"');
    if (h === antes) throw Error('V1.4: no encontré la mancha de la bienvenida de F2.');
    estilo += v14('f2-verde.css');
  }
  const cabeza = `<style id="v14-fuentes">
@font-face{font-family:'Ancizar Sans';font-style:normal;font-weight:100 1000;font-display:block;src:url(data:font/woff;base64,${fuente('AncizarSans-VariableFont_wght.latin.woff')}) format('woff')}
@font-face{font-family:'Material Symbols Rounded';font-style:normal;font-weight:500;font-display:block;src:url(data:font/woff2;base64,${fuente('MaterialSymbolsRounded-subset.woff2')}) format('woff2')}
</style>
<style id="v14-style">
${estilo}</style>
`;
  const adaptador = v14(f2 ? 'adaptador-f2.js' : 'adaptador-inv.js').replaceAll('__CLAVE__', nodo.clave);
  const cuerpo = `<script id="v14-script">
${v14('nucleo.js')}
${adaptador}</script>
`;
  const ih = h.indexOf('</head>');
  h = h.slice(0, ih) + cabeza + h.slice(ih);
  const ib = h.lastIndexOf('</body>');
  return h.slice(0, ib) + cuerpo + h.slice(ib);
}

const ESTILO = (extra = '') => `
<style id="ox-embebido-estilo">
html.ox-embebido #home,html.ox-embebido #map,html.ox-embebido #cinema-home,html.ox-embebido #cinema-back,html.ox-embebido .credit,
html.ox-embebido .resource-location,html.ox-embebido .bv-portada,html.ox-embebido .bv-card${extra}{display:none!important}
html.ox-embebido.ox-una-escena #previous,html.ox-embebido.ox-una-escena #next{display:none!important}
.ox-aviso{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:9999;max-width:min(560px,92vw);padding:14px 22px;border-radius:999px;
 background:#02475B;color:#FFFCEA;font:600 16px/1.4 'Ancizar Sans',system-ui,sans-serif;box-shadow:0 10px 30px #00222D40;text-align:center}
</style>`;
const AVISO = `let aviso=null;
 function avisar(){if(aviso)return;aviso=document.createElement('div');aviso.className='ox-aviso';aviso.setAttribute('role','status');
  aviso.textContent='Recurso terminado. Continúa con la siguiente unidad del nodo.';document.body.append(aviso);setTimeout(()=>{aviso.remove();aviso=null},4500)}`;
const ABRIR = `const abrir=()=>{try{openResource(id)}catch(e){console.error('[ox-embebido]',e)}};
 if(document.readyState==='complete')setTimeout(abrir,60);else addEventListener('load',()=>setTimeout(abrir,60));`;

// F2: los recursos son escenas del curso o películas en un iframe propio.
const PARCHE_F2 = `
<!-- ox-embebido: un recurso por unidad de Open edX -->${ESTILO(',html.ox-embebido #f2-indice-abrir')}
<script id="ox-embebido">
(()=>{
 const m=(location.hash||'').match(/^#(r\\d\\d)\\b/)||(location.search||'').match(/[?&]recurso=(r\\d\\d)/);
 if(!m)return;
 const id=m[1],r=RESOURCES.find(x=>x.id===id);if(!r)return;
 const raiz=document.documentElement;raiz.classList.add('ox-embebido');
 if(r.scene>=0&&r.scene===r.end)raiz.classList.add('ox-una-escena');
 ${AVISO}
 const irOriginal=go;
 go=function(i){if(r.scene<0||i<r.scene||i>r.end){avisar();return}return irOriginal(i)};
 const cerrarOriginal=closeCinema;
 closeCinema=function(volver=true){if(volver){avisar();return}return cerrarOriginal(false)};
 const abrirOriginal=openResource;let abierto=false;
 openResource=function(otro){if(abierto&&otro!==id){avisar();return}abierto=true;return abrirOriginal(otro)};
 addEventListener('hashchange',()=>location.reload());
 ${ABRIR}
})();
</script>
`;

// I2 e I3: los recursos viven en un iframe compartido (#cinema). «Volver» y «Portada» quedan anulados.
const PARCHE_INV = `
<!-- ox-embebido: un recurso por unidad de Open edX -->${ESTILO(',html.ox-embebido #indice-abrir,html.ox-embebido [id$="-indice-abrir"]')}
<script id="ox-embebido">
(()=>{
 const m=(location.search||'').match(/[?&]recurso=(r\\d\\d)/);
 if(!m)return;
 const id=m[1];if(!RESOURCES.find(x=>x.id===id))return;
 document.documentElement.classList.add('ox-embebido');
 ${AVISO}
 const abrirOriginal=openResource;let abierto=false;
 openResource=function(otro){if(abierto&&otro!==id){avisar();return}abierto=true;return abrirOriginal(otro)};
 const previoOriginal=previous;previous=function(){if(abierto){avisar();return}return previoOriginal()};
 const portadaOriginal=home;home=function(){if(abierto){avisar();return}return portadaOriginal()};
 ${ABRIR}
})();
</script>
`;

export function construirVisor(html, nodo) {
  let salida = aplicarV14(html, nodo);
  const quitar = new Set(nodo.quitar);
  for (const m of html.matchAll(/<script type="application\/octet-stream" id="(tutorial-r\d\d)">/g)) quitar.add(m[1]);
  for (const id of quitar) {
    const b = bloqueBase64(salida, id);
    if (!b) continue;
    salida = salida.slice(0, b.ini) + `<script type="application/octet-stream" id="${id}"></script>` + salida.slice(b.fin);
  }
  const fin = salida.lastIndexOf('</body>');
  return salida.slice(0, fin) + (nodo.clave === 'f2' ? PARCHE_F2 : PARCHE_INV) + salida.slice(fin);
}
