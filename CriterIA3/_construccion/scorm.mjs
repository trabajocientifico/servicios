// Genera los paquetes SCORM 2004 de los nodos con el sistema de diseño CriterIA V1.4.
// Uso:  node "<ruta>\CriterIA2\_construccion\scorm.mjs" [f2|i2|i3|todos]   (por defecto: todos)
// Toma el HTML privado completo de %LOCALAPPDATA%\CriterIA\<NODO>\… (ver nodos.mjs), le aplica la capa V1.4
// (aplicarV14, la misma de los visores, sin el parche ox-embebido ni quitar medios) y lo empaqueta con
// ..\..\f2\_backend\empaquetar-scorm.mjs, que conserva el manifiesto y los identificadores criteria-<nodo>-sco.
// Todo queda en %LOCALAPPDATA%\CriterIA\SCORM, fuera del sitio público: el paquete lleva el material sin cifrar.
import { writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { leerOriginal } from './extraer.mjs';
import { aplicarV14 } from './visor.mjs';
import { NODOS } from './nodos.mjs';

const aqui = dirname(fileURLToPath(import.meta.url));
const privado = join(process.env.LOCALAPPDATA, 'CriterIA');
const empaquetador = resolve(aqui, '..', '..', 'f2', '_backend', 'empaquetar-scorm.mjs');
if (!existsSync(empaquetador)) throw Error('No encontré el empaquetador SCORM en ' + empaquetador);
const hoy = new Date().toLocaleDateString('sv-SE');
const fuentes = join(privado, 'SCORM', 'fuentes-v1.4'), destino = join(privado, 'SCORM', `${hoy}-v1.4`);
mkdirSync(fuentes, { recursive: true });
const pedido = (process.argv[2] || 'todos').toLowerCase();
const lista = pedido === 'todos' ? Object.keys(NODOS) : [pedido];

for (const clave of lista) {
  const cfg = NODOS[clave];
  if (!cfg) throw Error('Nodo desconocido: ' + clave + '. Usa f2, i2, i3 o todos.');
  const html = aplicarV14(leerOriginal(join(privado, cfg.origen)), cfg);
  // El seguimiento SCORM (avance.js) debe sobrevivir a la capa de diseño.
  for (const marca of ['function CriteriaAvance(', `criteria-${clave}-avance`, 'id="v14-script"'])
    if (!html.includes(marca)) throw Error(`${cfg.codigo}: falta «${marca}» en el HTML con V1.4.`);
  const fuente = join(fuentes, `${cfg.codigo}.html`);
  writeFileSync(fuente, html);
  execFileSync(process.execPath, [empaquetador, fuente, destino, clave], { stdio: 'inherit' });
}
console.log('Paquetes SCORM con V1.4 en', destino);
