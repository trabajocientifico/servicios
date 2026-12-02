// Adaptador V1.4 para el shell de Investigación (I2 e I3).
(()=>{
'use strict';
const plano=x=>Array.isArray(x)?x.map(plano).join(' '):typeof x==='string'?x:'';
const parrafos=x=>(Array.isArray(x)?x:[x]).map(plano).filter(Boolean).map(t=>`<p>${t}</p>`).join('');
// «Ver todo como texto» (§7.3): todas las pantallas en orden, sin escalar.
function lecturaCompleta(){
 const bloques=[];
 if(typeof WELCOME!=='undefined')bloques.push(`<section><h3>${WELCOME.titulo||'Bienvenida'}</h3>${parrafos(WELCOME.texto)}</section>`);
 if(typeof VALUE!=='undefined'){const v=VALUE;bloques.push(`<section><h3>Lo que te ofrece este curso</h3>${v.porque?.base?`<h4>¿Por qué este nodo?</h4><p>${v.porque.base}</p>`:''}${v.objetivo?.base?`<h4>Lo que lograrás</h4><p>${v.objetivo.base}</p>`:''}${v.especificos?.length?`<ol>${v.especificos.map(o=>`<li>${o.base??plano(o)}</li>`).join('')}</ol>`:''}${v.duracion?.horas?`<p>Duración: ${v.duracion.horas}${v.duracion.nota?` (${v.duracion.nota.toLowerCase()})`:''}.</p>`:''}</section>`)}
 TOPICS.forEach((t,ti)=>{
  const l=typeof LECTURA!=='undefined'?LECTURA[ti]:null;let h=`<section><h3>Tema ${t.number}. ${t.title}</h3>`;
  if(l){
   if(l.intro)h+=parrafos(l.intro);
   (l.terms||[]).forEach(x=>{h+=`<h4>${x.t||''}</h4>${parrafos(x.d)}`});
   if(l.acomp)h+=`<h4>Para acompañar a tus estudiantes</h4>${parrafos(l.acomp)}`;
  }
  h+=`<h4>Subtemas y recursos</h4><ul>${t.subtopics.map(s=>`<li><strong>${t.number}.${s.number} ${s.title}</strong>${s.note?`. ${s.note}`:''}<ul>${s.resources.map((id,slot)=>{const r=id&&RESOURCES.find(x=>x.id===id);return `<li>${SLOTS[slot]}: ${r?`${r.title}${r.description?`. ${r.description}`:''}`:'Recurso por incorporar'}</li>`}).join('')}</ul></li>`).join('')}</ul></section>`;
  bloques.push(h);
 });
 openModal(`${(typeof VALUE!=='undefined'&&VALUE.nombre?.base)||'Nodo'} · lectura completa`,`<div class="text-reading">${bloques.join('')}</div>`);
}
const instrucciones=()=>{
 const enRecurso=S.resource&&!document.getElementById('cinema').hidden;
 if(enRecurso&&typeof showInstructions==='function'){showInstructions(S.resource);return}
 openModal('Instrucciones',`<div class="settings"><p>Empieza en la portada y elige un tema, luego un subtema y después uno de sus recursos. Las flechas de abajo a la derecha avanzan y retroceden; el mapa vuelve a los cuatro temas e Inicio, a la portada.</p><p class="hint">Usa Tab para recorrer los controles y Enter para abrirlos. En los temas puedes usar las flechas. “Volver al subtema” conserva tu trabajo mientras esta página siga abierta.</p><p class="hint">El recorrido animado incluye un selector de escenas y una transcripción. Con el movimiento reducido o en pausa, avanza cada escena con sus controles.</p></div>`)};
const v14=CriteriaV14({
 clave:'__CLAVE__',S,announce,
 prefs(){S.reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;applyPrefs()},
 modalOpen:()=>modal.open,closeModal:()=>modal.close(),setOpener(el){modalOpener=el},
 readAll:lecturaCompleta,instructions:instrucciones,oldAccess:settings,
 inCinema:()=>Boolean(S.resource)&&!document.getElementById('cinema').hidden,
 contentNext:'[data-action="start"],[data-action="intro-value"],[data-action="intro-topics"]',
 contentPrev:''
});
settings=v14.openAcc;
buttonLabel=function(id,text,disabled=false){const b=document.getElementById(id);b.disabled=disabled;b.removeAttribute('title');b.setAttribute('aria-label',text)};
const baseProgress=progress;progress=function(){baseProgress();v14.navRules()};
const baseRender=render;render=function(...a){baseRender.apply(this,a);v14.convertBlocked();v14.navRules()};
render(false);v14.start();
})();
