// Adaptador V1.4 para el shell de F2 (Sistemas que aprenden).
(()=>{
'use strict';
const instrucciones=()=>{
 if(S.cinema&&typeof showInstructions==='function'){showInstructions(S.cinema);return}
 openModal('Instrucciones',`<div class="settings"><div><h3>Cómo se recorre</h3><p>Empieza en la portada y elige un tema, luego un subtema y después uno de sus recursos. Las flechas de abajo a la derecha avanzan y retroceden; el mapa vuelve a los cuatro temas e Inicio, a la portada.</p></div><div><h3>Navegar con teclado</h3><p class="small">Tab recorre los controles. Enter o Espacio los activa. Las flechas ← → recorren los pasos; dentro de un selector cambian su pestaña. Esc cierra una ventana y devuelve el foco.</p></div><p class="small">Las actividades no se responden automáticamente. El mapa permite salir de ellas.</p><div class="actions">${compact('Fuentes y alcance','sources')}</div></div>`,'instrucciones')};
const v14=CriteriaV14({
 clave:'f2',S,announce,
 prefs(){motion();if(typeof sendCinemaPrefs==='function')sendCinemaPrefs()},
 modalOpen:()=>modal.open,closeModal,setOpener(el){opener=el},
 readAll,instructions:instrucciones,oldAccess:accessibility,
 inCinema:()=>Boolean(S.cinema),
 contentNext:'[data-action="advance"],[data-action="walkNext"],[data-structure="intro-value"],[data-structure="intro-topics"]',
 contentPrev:'[data-action="walkPrev"]'
});
accessibility=v14.openAcc;
setNavButton=function(id,text,disabled=false){const b=document.getElementById(id);b.disabled=disabled;b.removeAttribute('title');b.setAttribute('aria-label',text)};
const baseRender=render;render=function(k){baseRender(k);v14.convertBlocked();v14.navRules()};
const baseProgress=progressForResource;progressForResource=function(){baseProgress();v14.navRules()};
render();v14.start();
})();
