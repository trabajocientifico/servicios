// Capa V1.4 del sistema de diseño CriterIA (12-11-2026): núcleo común a los shells de F2 y de Investigación.
// Barra superior, tooltips, botones bloqueados, navegación sin duplicados, Panel de Accesibilidad,
// pausa, pantalla de sugerencia y portada. Cada shell entrega un adaptador `A` con sus funciones propias.
window.CriteriaV14=function(A){
'use strict';
const $=s=>document.querySelector(s),byId=id=>document.getElementById(id),S=A.S,main=byId('main');
const ms=(name,cls='ms')=>`<span class="${cls}" aria-hidden="true">${name}</span>`;
// Recurso suelto de una unidad de Open edX (?recurso=rXX o #rXX): la plataforma ya decide cómo mostrarlo.
const recursoSuelto=/[?&]recurso=r\d\d/.test(location.search)||/^#r\d\d/.test(location.hash);
// En ventana propia cuenta el ancho de la ventana; dentro de un iframe (p. ej. el SCORM XBlock) cuenta el dispositivo,
// para no sugerir el computador a quien ya usa uno solo porque el bloque es angosto.
const pantallaPequena=()=>window.top===window.self?matchMedia('(max-width: 1023px)').matches:screen.width<1024;

// 1. Íconos de interfaz: Material Symbols Rounded (§4.1). Los nombres sin equivalente conservan su SVG.
const MS={access:'accessibility_new',arrow:'arrow_forward',back:'arrow_back',book:'menu_book',check:'check',close:'close',download:'download',fullscreen:'fullscreen',home:'home',info:'info',map:'map',next:'chevron_right',prev:'chevron_left',play:'play_arrow',plus:'add',refresh:'refresh',partial:'incomplete_circle',pause:'pause',help:'help',lock:'lock'};
const svgIcon=icon;
icon=function(n){const g=MS[n];if(!g)return svgIcon(n);return `<svg class="icon ms-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><text x="0" y="24"${n==='partial'?' class="ms-fill"':''}>${g}</text></svg>`};

// 2. Barra superior: Inicio · Instrucciones · Pantalla completa · Accesibilidad (§5.9); pausa en el pie.
const setIcon=(id,n)=>{const b=byId(id);if(b)b.innerHTML=icon(n)};
[['home','home'],['instructions','help'],['fullscreen','fullscreen'],['access','access'],['map','map'],['previous','prev'],['next','next'],['cinema-home','home'],['cinema-instructions','help'],['cinema-fullscreen','fullscreen'],['cinema-access','access']].forEach(([id,n])=>setIcon(id,n));
const cinemaBack=byId('cinema-back');if(cinemaBack)cinemaBack.innerHTML=`${icon('back')}Volver al subtema`;
const pause=document.createElement('button');pause.className='circle';pause.id='v14-pause';pause.type='button';
$('#app>footer .footer-actions')?.prepend(pause);
function paintPause(){pause.setAttribute('aria-pressed',String(Boolean(S.paused)));pause.setAttribute('aria-label',S.paused?'Reanudar animaciones':'Pausar animaciones');pause.innerHTML=icon(S.paused?'play':'pause')}
pause.addEventListener('click',()=>{S.paused=!S.paused;A.prefs();paintPause();A.announce(S.paused?'Animaciones en pausa.':'Animaciones reanudadas.')});
paintPause();
document.addEventListener('fullscreenchange',()=>{for(const id of ['fullscreen','cinema-fullscreen']){const b=byId(id);if(b){b.setAttribute('aria-label',document.fullscreenElement?'Salir de pantalla completa':'Pantalla completa');b.innerHTML=icon('fullscreen')}}});
const noTitles=()=>document.querySelectorAll('#app .circle[title],.cinema-bar .circle[title]').forEach(b=>b.removeAttribute('title'));
for(const id of ['instructions','cinema-instructions'])byId(id)?.addEventListener('click',()=>A.instructions());

// 3. Panel de Accesibilidad (§7.3): mismos textos, orden y medidas en todo interactivo.
const acc=document.createElement('dialog');acc.className='v14-acc';acc.setAttribute('aria-labelledby','acc-t');
acc.innerHTML=`<div class="popup panel-acc"><span class="pestana" aria-hidden="true">${ms('accessibility_new')}</span>
<button class="circle cerrar" type="button" aria-label="Cerrar">${icon('close')}</button>
<h2 id="acc-t">Accesibilidad</h2>
<div class="grupo"><p class="etq" id="acc-hc">Contraste</p><div class="fila"><button class="v14-pill sec" type="button" data-acc="contrast" aria-pressed="false" aria-describedby="acc-hc">${ms('contrast')}<span>Activar alto contraste</span></button></div></div>
<div class="grupo"><p class="etq" id="acc-zt">Tamaño del texto</p><div class="fila" role="group" aria-labelledby="acc-zt"><button class="v14-pill sec" type="button" data-zt="1" aria-pressed="true">${ms('format_size')}Normal</button><button class="v14-pill sec" type="button" data-zt="1.15" aria-pressed="false">Grande</button><button class="v14-pill sec" type="button" data-zt="1.3" aria-pressed="false">Muy grande</button></div></div>
<div class="grupo"><div class="fila"><button class="v14-pill pri" type="button" data-acc="text">${ms('article')}Ver todo como texto</button></div></div>
<div class="grupo"><p class="ayuda"><kbd>Tab</kbd> recorre · <kbd>Enter</kbd>/<kbd>Espacio</kbd> activa · <kbd>←</kbd> <kbd>→</kbd> cambia de pantalla · <kbd>Esc</kbd> cierra</p></div></div>`;
document.body.append(acc);
let accOpener=null;
function paintAcc(){
 const c=acc.querySelector('[data-acc=contrast]');c.setAttribute('aria-pressed',String(Boolean(S.hc)));c.querySelector('span:last-child').textContent=S.hc?'Desactivar alto contraste':'Activar alto contraste';
 acc.querySelectorAll('[data-zt]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.zt)===S.zoom)));
}
function applyAcc(){A.prefs();paintAcc()}
function openAcc(e){accOpener=e?.currentTarget||document.activeElement;if(A.modalOpen())A.closeModal();paintAcc();acc.showModal();acc.querySelector('.cerrar').focus();A.prefs()}
function closeAcc(){if(acc.open)acc.close()}
acc.addEventListener('close',()=>{hideTip(true);A.prefs();if(accOpener?.isConnected)accOpener.focus()});
acc.addEventListener('click',e=>{
 if(e.target===acc){closeAcc();return}
 const b=e.target.closest('button');if(!b)return;
 if(b.classList.contains('cerrar')){closeAcc();return}
 if(b.dataset.acc==='contrast'){S.hc=!S.hc;applyAcc();A.announce(S.hc?'Alto contraste activado':'Alto contraste desactivado');return}
 if(b.dataset.zt){S.zoom=Number(b.dataset.zt);applyAcc();A.announce(`Tamaño del texto: ${b.textContent.trim()}`);return}
 if(b.dataset.acc==='text'){const back=accOpener;closeAcc();A.readAll();A.setOpener(back);
  byId('modal-body')?.insertAdjacentHTML('beforeend',`<div class="actions v14-volver"><button class="pill" type="button" data-v14="cerrar-lectura">Volver al interactivo ${icon('arrow')}</button></div>`);
  const t=byId('modal-title');if(t){t.tabIndex=-1;t.focus()}}
});
acc.addEventListener('keydown',e=>{if(e.key!=='Escape')e.stopPropagation()});
document.addEventListener('click',e=>{if(e.target.closest('[data-v14="cerrar-lectura"]')){e.stopImmediatePropagation();A.closeModal()}},true);
for(const id of ['access','cinema-access']){const b=byId(id);if(!b)continue;b.removeEventListener('click',A.oldAccess);b.addEventListener('click',openAcc);b.setAttribute('aria-label','Accesibilidad')}

// 4. Tooltip (§5.19): oscuro para botones de solo ícono; bloqueado para botones que aún no se pueden usar.
const tip=document.createElement('div');tip.className='v14-tt';tip.setAttribute('role','tooltip');tip.hidden=true;document.body.append(tip);
let tipFor=null,showTimer=0,hideTimer=0,blockId=0;
const NAMED='#app>header .circle,#app>footer .circle,.cinema-bar .circle,dialog .close-dialog,.v14-acc .cerrar';
const target=el=>el?.closest?.(`${NAMED},[aria-disabled="true"]`);
function placeTip(el){
 const host=el.closest('dialog[open]')||document.body;if(tip.parentNode!==host)host.append(tip);
 const r=el.getBoundingClientRect(),below=Boolean(el.closest('#app>header,.cinema-bar')),gap=Math.max(12,Math.min(18,innerWidth*18/1920));
 tip.classList.toggle('abajo',below);tip.classList.toggle('arriba',!below);
 const w=tip.offsetWidth,h=tip.offsetHeight;let x=r.left+r.width/2-w/2;x=Math.max(8,Math.min(innerWidth-w-8,x));
 let y=below?r.bottom+gap:r.top-gap-h;if(!below&&y<8)y=r.bottom+gap;
 const base=host===document.body||getComputedStyle(host).transform==='none'?{left:0,top:0}:host.getBoundingClientRect();
 tip.style.left=`${x-base.left}px`;tip.style.top=`${y-base.top}px`;tip.style.setProperty('--tt-arrow',`${r.left+r.width/2-x}px`);
}
function showTip(el){
 clearTimeout(hideTimer);clearTimeout(showTimer);tipFor=el;const blocked=el.getAttribute('aria-disabled')==='true';
 tip.className='v14-tt'+(blocked?' bloqueado':'');
 if(blocked){const [why,what]=blockedText(el);tip.innerHTML=`${ms('lock')}<span><b>${why}</b>${what}</span>`;tip.removeAttribute('aria-hidden')}
 else{tip.textContent=el.getAttribute('aria-label')||el.textContent.trim();tip.setAttribute('aria-hidden','true')}
 tip.hidden=false;placeTip(el);requestAnimationFrame(()=>tip.classList.add('visible'));
}
function hideTip(now=false){clearTimeout(showTimer);clearTimeout(hideTimer);const go=()=>{tip.classList.remove('visible');tip.hidden=true;tipFor=null};if(now)go();else hideTimer=setTimeout(go,120)}
document.addEventListener('pointerover',e=>{if(e.pointerType==='touch')return;const el=target(e.target);if(!el||el.hidden)return;if(el===tipFor){clearTimeout(hideTimer);return}clearTimeout(showTimer);showTimer=setTimeout(()=>showTip(el),300)});
document.addEventListener('pointerout',e=>{const el=target(e.target);if(!el)return;if(e.relatedTarget&&(el.contains(e.relatedTarget)||tip.contains(e.relatedTarget)))return;clearTimeout(showTimer);if(tipFor===el)hideTip()});
tip.addEventListener('pointerenter',()=>clearTimeout(hideTimer));tip.addEventListener('pointerleave',()=>hideTip());
document.addEventListener('focusin',e=>{const el=target(e.target);if(el&&el===e.target&&el.matches(':focus-visible'))showTip(el);else if(tipFor&&!tipFor.contains(e.target))hideTip(true)});
document.addEventListener('focusout',e=>{if(tipFor&&e.target===tipFor)hideTip(true)});
window.addEventListener('keydown',e=>{if(e.key==='Escape'&&tipFor&&!tip.hidden){e.preventDefault();e.stopImmediatePropagation();hideTip(true)}},true);
addEventListener('scroll',()=>{if(tipFor&&!tip.hidden)placeTip(tipFor)},true);addEventListener('resize',()=>hideTip(true));

// 5. Botones bloqueados (§6.2): aria-disabled, clic sin efecto y Tooltip bloqueado con razón + acción.
const BLOCKED={
 verify:['Aún no eliges una respuesta.','Selecciona una opción para verificar.'],
 verifyAssembly:['Aún faltan piezas por ubicar.','Ubica todas las piezas para comprobar el esquema.'],
 nrVennCheck:['Aún faltan afirmaciones por ubicar.','Ubícalas todas para revisar.'],
 walkPrev:['Estás en el primer paso.','Avanza con «Siguiente paso».']
};
function blockedText(b){
 if(BLOCKED[b.dataset.action])return BLOCKED[b.dataset.action];
 if(/^Paso /.test(b.getAttribute('aria-label')||''))return ['Aún no llegas a este paso.','Completa el paso actual para abrirlo.'];
 if(/revisar/i.test(b.textContent))return ['Aún faltan elementos por ubicar.','Ubícalos todos para revisar.'];
 return ['Aún no completas el paso anterior.','Complétalo para continuar.'];
}
const BLOCKABLE='main button.pill:disabled,main button.compact:disabled,main button[aria-label^="Paso "]:disabled';
function convertBlocked(root=document){
 root.querySelectorAll?.(BLOCKABLE).forEach(b=>{
  b.disabled=false;b.setAttribute('aria-disabled','true');
  const [why,what]=blockedText(b),id=`v14-bloqueo-${++blockId}`;
  const d=document.createElement('span');d.id=id;d.className='sr';d.textContent=`${why} ${what}`;b.after(d);
  b.setAttribute('aria-describedby',[b.getAttribute('aria-describedby'),id].filter(Boolean).join(' '));
 });
}
window.addEventListener('click',e=>{const b=e.target.closest?.('[aria-disabled="true"]');if(!b)return;e.preventDefault();e.stopImmediatePropagation();showTip(b);b.focus({preventScroll:true})},true);
window.addEventListener('keydown',e=>{if(!['Enter',' '].includes(e.key))return;const b=e.target.closest?.('[aria-disabled="true"]');if(!b)return;e.preventDefault();e.stopImmediatePropagation();showTip(b)},true);

// 6. Navegación (§6.1): un solo control para avanzar y uno para retroceder; sin atrás en la primera pantalla.
const visible=el=>Boolean(el&&el.getClientRects().length);
function navRules(){
 const prev=byId('previous'),next=byId('next'),map=byId('map'),first=S.scene===0&&!A.inCinema();
 const contentNext=[...main.querySelectorAll(A.contentNext)].some(visible),contentPrev=A.contentPrev?[...main.querySelectorAll(A.contentPrev)].some(visible):false;
 if(prev)prev.hidden=first||prev.disabled||contentPrev;
 if(next)next.hidden=first||next.disabled||contentNext;
 if(map)map.hidden=first;
 if(tipFor&&(tipFor.hidden||!tipFor.isConnected))hideTip(true);
 noTitles();paintPause();coverLabel();
}

// 7. Portada (§7.1): etiqueta vertical «Proyecto 714-10-140», con la «P» alineada con la última línea del título.
const label=document.createElement('p');label.className='v14-proyecto';label.textContent='Proyecto 714-10-140';label.hidden=true;$('#app')?.append(label);
function coverLabel(){
 const h1=S.scene===0&&!A.inCinema()?main.querySelector('.cover h1'):null;label.hidden=!h1;if(!h1)return;
 // Display 2 en títulos cortos; Display 4 cuando el título no cabe en dos líneas (escala V1.4, §3.4).
 h1.classList.toggle('v14-largo',h1.textContent.trim().length>34);
 const app=$('#app').getBoundingClientRect(),t=h1.getBoundingClientRect();
 label.style.top=`${Math.max(8,t.bottom-app.top-label.offsetHeight)}px`;
}
addEventListener('resize',()=>{if(!label.hidden)coverLabel()});

// 8. Pantalla de sugerencia de dispositivo (§7.5): sugerencia, nunca bloqueo. No aplica dentro de la plataforma.
function suggestion(){
 let seen=false;try{seen=sessionStorage.getItem(`criteria-${A.clave}-sugerencia`)==='1'}catch{}
 if(recursoSuelto||seen||!pantallaPequena())return;
 const app=$('#app'),box=document.createElement('div');box.className='v14-sugerencia';box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');box.setAttribute('aria-labelledby','v14-sug-t');
 box.innerHTML=`<div class="caja"><span class="icono">${ms('desktop_windows')}</span><p id="v14-sug-t">Este contenido se visualiza mejor en computador de escritorio.</p><button type="button">Continuar de todos modos<span class="ms-btn" aria-hidden="true">arrow_forward</span></button></div>`;
 document.body.append(box);app.inert=true;
 box.querySelector('button').addEventListener('click',()=>{try{sessionStorage.setItem(`criteria-${A.clave}-sugerencia`,'1')}catch{}box.remove();app.inert=false;main.focus({preventScroll:true})});
 requestAnimationFrame(()=>box.querySelector('button').focus());
}

new MutationObserver(list=>{let changed=false;for(const m of list){if(m.type==='attributes'&&m.target.matches?.(BLOCKABLE))changed=true;if(m.type==='childList'&&m.addedNodes.length)changed=true}if(changed){convertBlocked(main);navRules()}}).observe(main,{subtree:true,childList:true,attributes:true,attributeFilter:['disabled']});
new MutationObserver(()=>navRules()).observe(byId('app'),{attributes:true,attributeFilter:['class']});
document.fonts?.ready.then(()=>{if(!label.hidden)coverLabel()});
return {navRules,convertBlocked,openAcc,start(){suggestion();convertBlocked();navRules()}};
};
