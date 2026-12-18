# Investigación · Nodo I3 · Carga en Open edX

Esta carpeta organiza el nodo **Escritura, citación y comunicación con integridad** con la estructura de Open edX:
**Sección → Subsección → Unidad**. Ábrela en el navegador con `npm run openedx:simular` (o mediante `index.html` servido localmente) para ver la simulación.

> El material va **sin cifrar**. Comparte esta carpeta solo con el equipo del curso y no la subas a un repositorio público.

## Antes de empezar: paquetes SCORM de los recursos

Open edX entrega los HTML de *Files & Uploads* con `Content-Security-Policy: sandbox`: no ejecutan JavaScript y los
recursos interactivos se verían vacíos. Por eso cada recurso (44 unidades) va en un **componente SCORM**
con su propio paquete. Genéralos después de construir el nodo, desde la raíz del proyecto:

```bash
node proyecto-openedx/construccion/scorm-recursos.mjs i3
```

Los paquetes quedan en `proyecto-openedx/entregables/scorm/recursos-I3` (fuera del sitio público: llevan el material sin cifrar), uno por unidad
(`T1_1_R1.zip`, …) más `paquetes.json` con la lista. Cada uno abre su recurso directamente y pesa pocos MB.
La instancia necesita la [SCORM XBlock](https://github.com/overhangio/openedx-scorm-xblock) y `"scorm"` en
**Configuración avanzada → Lista de módulos avanzados**.

## Carga rápida: importar el curso

1. En Studio, **Herramientas → Exportar** el curso de destino y guarda el `.tar.gz` en `proyecto-openedx/entregables/exports-studio/`.
2. Arma el paquete de importación; conserva la configuración del curso exportado y reemplaza su contenido por este nodo:

```bash
node proyecto-openedx/construccion/olx.mjs i3 "<ruta del curso exportado .tar.gz>"
```

3. **Herramientas → Importar** el archivo que indica el comando (`proyecto-openedx/entregables/olx/…`). La importación
   **reemplaza todo el contenido** del curso de destino.
4. En cada unidad de la tabla con SCORM, edita el componente *Scorm module*: sube su paquete, **Puntuado: Falso**,
   botón de pantalla completa activado, alto indicado en la tabla. Guarda y **publica** la unidad.
   Cada nueva importación deja vacíos los componentes SCORM: hay que volver a subir los paquetes.

Si prefieres hacerlo a mano, sigue los pasos 1 a 3.

## 1. Subir los archivos

En Studio, **Contenido → Archivos** (*Files & Uploads*), sube estos archivos de `archivos/`:

| Archivo | Uso | Tamaño |
| --- | --- | --- |
| `ancizar-sans.woff` | Fuente Ancizar Sans del sistema de diseño CriterIA V1.4; la usan todas las unidades. | 0,1 MB |
| `I3_Documento_base.pdf` | Documento base del nodo (PDF). | 1,4 MB |
| `I3_Tema1_lectura_conceptual.pdf` | Lectura conceptual del Tema 1 (PDF). | 0,5 MB |
| `I3_Tema2_lectura_conceptual.pdf` | Lectura conceptual del Tema 2 (PDF). | 0,5 MB |
| `I3_Tema3_lectura_conceptual.pdf` | Lectura conceptual del Tema 3 (PDF). | 0,5 MB |
| `I3_Tema4_lectura_conceptual.pdf` | Lectura conceptual del Tema 4 (PDF). | 0,5 MB |

No subas `reflexion-i3-r41.html` (2,7 MB); `reflexion-i3-r42.html` (2,7 MB); `reflexion-i3-r43.html` (2,7 MB); `reflexion-i3-r44.html` (2,7 MB); `visor-i3.html` (9,0 MB); `bienvenida-i3.html` (6,8 MB); `tutorial-i3-r11.html` (4,6 MB); `tutorial-i3-r14.html` (4,9 MB); `tutorial-i3-r17.html` (6,1 MB); `tutorial-i3-r19.html` (4,2 MB); `tutorial-i3-r20.html` (6,1 MB); `tutorial-i3-r21.html` (5,5 MB); `tutorial-i3-r22.html` (5,5 MB); `pelicula-i3-editoriales.html` (5,2 MB); `pelicula-i3-semaforo.html` (5,3 MB); `pelicula-i3-hilo-referencias.html` (4,9 MB); `pelicula-i3-destinatarios.html` (4,4 MB); `pelicula-i3-piedra-toque.html` (5,7 MB); `pelicula-i3-etiqueta.html` (4,7 MB); `pelicula-i3-cuaderno-lote.html` (4,9 MB); `pelicula-i3-cinta.html` (3,9 MB) ni `pelicula-i3-contraluz.html` (3,9 MB): solo los usa la simulación y ya van dentro de los paquetes SCORM.

## 2. Crear la estructura y pegar las unidades

Para cada fila de la tabla: crea la sección, la subsección y la unidad con ese nombre. En la unidad agrega
**Componente → Texto (HTML)**, abre el **editor HTML** (no el visual) y pega el contenido completo del archivo indicado.
Las rutas `/static/…` apuntan a los archivos del paso 1; Studio las convierte solas.

En las unidades con **SCORM**: pega el primer archivo en un **Texto (HTML)**; agrega **Avanzado → Scorm module**, sube el
paquete indicado (**Puntuado: Falso**, pantalla completa activada, alto de la tabla) y después otro **Texto (HTML)** con el
archivo `-cierre.html`. Si la unidad tiene dos SCORM, inserta el **Texto (HTML)** intermedio solo cuando exista el archivo `-2.html`.
En I3, las aplicaciones 2.1 a 2.3 y 3.1 llevan dos componentes seguidos, primero el tutorial y luego la reflexión de la misma práctica.

Cada sección de tema tiene una subsección **Presentación** (Encuentro con el saber: conceptos clave desplegables por subtema y PDF)
y una subsección por subtema con sus unidades de Encuentro con el saber, Aplicación con el saber y Evaluación. Deja las subsecciones **sin calificar**:
cada paquete SCORM contiene un solo recurso del nodo y no envía una nota que represente el avance del nodo.

| Sección | Subsección | Unidad | Archivo |
| --- | --- | --- | --- |
| Bienvenida | Bienvenida a Escritura, citación y comunicación con integridad | B1.1 · Presentación | `unidades/01-B/B1.1.html` + SCORM `B1_1.zip` (alto 720) + cierre `unidades/01-B/B1.1-cierre.html` |
| Bienvenida | Bienvenida a Escritura, citación y comunicación con integridad | B1.2 · Así será el recorrido | `unidades/01-B/B1.2.html` + SCORM `B1_2.zip` (alto 720) + cierre `unidades/01-B/B1.2-cierre.html` |
| Bienvenida | Bienvenida a Escritura, citación y comunicación con integridad | B1.3 · Conocimientos previos | `unidades/01-B/B1.3.html` + SCORM `B1_3.zip` (alto 720) + cierre `unidades/01-B/B1.3-cierre.html` |
| S1 · Autoría: ¿quién responde por lo escrito con IA? | Presentación | T1.P · Antes de comenzar | `unidades/02-S1/T1.P.html` |
| S1 · Autoría: ¿quién responde por lo escrito con IA? | Subtema 1.1 · Autoría y responsabilidad | T1.1.R1 · Encuentro con el saber: ¿Quién responde por un párrafo generado con IA? | `unidades/02-S1/T1.1.R1.html` + SCORM `T1_1_R1.zip` (alto 720) + cierre `unidades/02-S1/T1.1.R1-cierre.html` |
| S1 · Autoría: ¿quién responde por lo escrito con IA? | Subtema 1.1 · Autoría y responsabilidad | T1.1.R2 · Aplicación con el saber: Distinga las tareas de la IA y de quien firma | `unidades/02-S1/T1.1.R2.html` + SCORM `T1_1_R2.zip` (alto 720) + cierre `unidades/02-S1/T1.1.R2-cierre.html` |
| S1 · Autoría: ¿quién responde por lo escrito con IA? | Subtema 1.1 · Autoría y responsabilidad | T1.1.V · Evaluación del saber: ¿Quién asume la responsabilidad en este caso? | `unidades/02-S1/T1.1.V.html` + SCORM `T1_1_V.zip` (alto 720) + cierre `unidades/02-S1/T1.1.V-cierre.html` |
| S1 · Autoría: ¿quién responde por lo escrito con IA? | Subtema 1.2 · Reglas editoriales para usar IA | T1.2.R1 · Encuentro con el saber: ¿Qué permite la revista? | `unidades/02-S1/T1.2.R1.html` + SCORM `T1_2_R1.zip` (alto 720) + `unidades/02-S1/T1.2.R1-2.html` + SCORM `T1_2_R1_2.zip` (alto 720) + cierre `unidades/02-S1/T1.2.R1-cierre.html` |
| S1 · Autoría: ¿quién responde por lo escrito con IA? | Subtema 1.2 · Reglas editoriales para usar IA | T1.2.R2 · Aplicación con el saber: Clasifique los usos según la política editorial | `unidades/02-S1/T1.2.R2.html` + SCORM `T1_2_R2.zip` (alto 720) + cierre `unidades/02-S1/T1.2.R2-cierre.html` |
| S1 · Autoría: ¿quién responde por lo escrito con IA? | Subtema 1.2 · Reglas editoriales para usar IA | T1.2.V · Evaluación del saber: ¿Se admite, se declara o se descarta? | `unidades/02-S1/T1.2.V.html` + SCORM `T1_2_V.zip` (alto 720) + cierre `unidades/02-S1/T1.2.V-cierre.html` |
| S1 · Autoría: ¿quién responde por lo escrito con IA? | Subtema 1.3 · Usos permitidos y datos confidenciales | T1.3.R1 · Encuentro con el saber: ¿Qué indica el semáforo de usos? | `unidades/02-S1/T1.3.R1.html` + SCORM `T1_3_R1.zip` (alto 720) + `unidades/02-S1/T1.3.R1-2.html` + SCORM `T1_3_R1_2.zip` (alto 720) + cierre `unidades/02-S1/T1.3.R1-cierre.html` |
| S1 · Autoría: ¿quién responde por lo escrito con IA? | Subtema 1.3 · Usos permitidos y datos confidenciales | T1.3.R2 · Aplicación con el saber: Prepare la ficha de su producto | `unidades/02-S1/T1.3.R2.html` + SCORM `T1_3_R2.zip` (alto 720) + cierre `unidades/02-S1/T1.3.R2-cierre.html` |
| S1 · Autoría: ¿quién responde por lo escrito con IA? | Subtema 1.3 · Usos permitidos y datos confidenciales | T1.3.V · Evaluación del saber: ¿Qué información puede subir? | `unidades/02-S1/T1.3.V.html` + SCORM `T1_3_V.zip` (alto 720) + cierre `unidades/02-S1/T1.3.V-cierre.html` |
| S2 · Escritura asistida: ¿qué conviene delegar y qué revisar? | Presentación | T2.P · Antes de comenzar | `unidades/03-S2/T2.P.html` |
| S2 · Escritura asistida: ¿qué conviene delegar y qué revisar? | Subtema 2.1 · Borradores generados por un agente | T2.1.R1 · Encuentro con el saber: ¿Qué decide el agente al redactar? | `unidades/03-S2/T2.1.R1.html` + SCORM `T2_1_R1.zip` (alto 720) + cierre `unidades/03-S2/T2.1.R1-cierre.html` |
| S2 · Escritura asistida: ¿qué conviene delegar y qué revisar? | Subtema 2.1 · Borradores generados por un agente | T2.1.R2 · Aplicación con el saber: Audite el borrador de una introducción | `unidades/03-S2/T2.1.R2.html` + SCORM `T2_1_R2.zip` (alto 720) + SCORM `T2_1_R2_2.zip` (alto 720) + cierre `unidades/03-S2/T2.1.R2-cierre.html` |
| S2 · Escritura asistida: ¿qué conviene delegar y qué revisar? | Subtema 2.1 · Borradores generados por un agente | T2.1.V · Evaluación del saber: ¿Qué debe corregirse en el borrador? | `unidades/03-S2/T2.1.V.html` + SCORM `T2_1_V.zip` (alto 720) + cierre `unidades/03-S2/T2.1.V-cierre.html` |
| S2 · Escritura asistida: ¿qué conviene delegar y qué revisar? | Subtema 2.2 · La IA como asistente de escritura | T2.2.R1 · Encuentro con el saber: ¿Qué cambia cuando escribe con un asistente? | `unidades/03-S2/T2.2.R1.html` + SCORM `T2_2_R1.zip` (alto 720) + cierre `unidades/03-S2/T2.2.R1-cierre.html` |
| S2 · Escritura asistida: ¿qué conviene delegar y qué revisar? | Subtema 2.2 · La IA como asistente de escritura | T2.2.R2 · Aplicación con el saber: Contraste las sugerencias con su argumento | `unidades/03-S2/T2.2.R2.html` + SCORM `T2_2_R2.zip` (alto 720) + SCORM `T2_2_R2_2.zip` (alto 720) + cierre `unidades/03-S2/T2.2.R2-cierre.html` |
| S2 · Escritura asistida: ¿qué conviene delegar y qué revisar? | Subtema 2.2 · La IA como asistente de escritura | T2.2.V · Evaluación del saber: ¿Conviene aceptar esta sugerencia? | `unidades/03-S2/T2.2.V.html` + SCORM `T2_2_V.zip` (alto 720) + cierre `unidades/03-S2/T2.2.V-cierre.html` |
| S2 · Escritura asistida: ¿qué conviene delegar y qué revisar? | Subtema 2.3 · Edición y estructura de un documento | T2.3.R1 · Encuentro con el saber: ¿Qué cambia cuando la IA reorganiza el texto? | `unidades/03-S2/T2.3.R1.html` + SCORM `T2_3_R1.zip` (alto 720) + cierre `unidades/03-S2/T2.3.R1-cierre.html` |
| S2 · Escritura asistida: ¿qué conviene delegar y qué revisar? | Subtema 2.3 · Edición y estructura de un documento | T2.3.R2 · Aplicación con el saber: Revise la estructura de un documento editado | `unidades/03-S2/T2.3.R2.html` + SCORM `T2_3_R2.zip` (alto 720) + SCORM `T2_3_R2_2.zip` (alto 720) + cierre `unidades/03-S2/T2.3.R2-cierre.html` |
| S2 · Escritura asistida: ¿qué conviene delegar y qué revisar? | Subtema 2.3 · Edición y estructura de un documento | T2.3.V · Evaluación del saber: ¿La edición conserva el sentido? | `unidades/03-S2/T2.3.V.html` + SCORM `T2_3_V.zip` (alto 720) + cierre `unidades/03-S2/T2.3.V-cierre.html` |
| S2 · Escritura asistida: ¿qué conviene delegar y qué revisar? | Subtema 2.4 · Contraste con resultados y fuentes | T2.4.R1 · Encuentro con el saber: ¿Qué afirmación tiene respaldo? | `unidades/03-S2/T2.4.R1.html` + SCORM `T2_4_R1.zip` (alto 720) + cierre `unidades/03-S2/T2.4.R1-cierre.html` |
| S2 · Escritura asistida: ¿qué conviene delegar y qué revisar? | Subtema 2.4 · Contraste con resultados y fuentes | T2.4.R2 · Aplicación con el saber: Compare tres versiones de un borrador | `unidades/03-S2/T2.4.R2.html` + SCORM `T2_4_R2.zip` (alto 720) + cierre `unidades/03-S2/T2.4.R2-cierre.html` |
| S2 · Escritura asistida: ¿qué conviene delegar y qué revisar? | Subtema 2.4 · Contraste con resultados y fuentes | T2.4.V · Evaluación del saber: ¿Qué versión coincide con la evidencia? | `unidades/03-S2/T2.4.V.html` + SCORM `T2_4_V.zip` (alto 720) + cierre `unidades/03-S2/T2.4.V-cierre.html` |
| S2 · Escritura asistida: ¿qué conviene delegar y qué revisar? | Subtema 2.5 · Reformulación y traducción | T2.5.R1 · Encuentro con el saber: ¿Qué puede cambiar en una traducción? | `unidades/03-S2/T2.5.R1.html` |
| S2 · Escritura asistida: ¿qué conviene delegar y qué revisar? | Subtema 2.5 · Reformulación y traducción | T2.5.R2 · Aplicación con el saber: Traduzca con tres herramientas y compare por segmentos | `unidades/03-S2/T2.5.R2.html` + SCORM `T2_5_R2.zip` (alto 720) + SCORM `T2_5_R2_2.zip` (alto 720) + cierre `unidades/03-S2/T2.5.R2-cierre.html` |
| S2 · Escritura asistida: ¿qué conviene delegar y qué revisar? | Subtema 2.5 · Reformulación y traducción | T2.5.V · Evaluación del saber: ¿La versión conserva lo que dice el original? | `unidades/03-S2/T2.5.V.html` + SCORM `T2_5_V.zip` (alto 720) + cierre `unidades/03-S2/T2.5.V-cierre.html` |
| S3 · Fuentes y decisiones: ¿cómo dejar un rastro verificable? | Presentación | T3.P · Antes de comenzar | `unidades/04-S3/T3.P.html` |
| S3 · Fuentes y decisiones: ¿cómo dejar un rastro verificable? | Subtema 3.1 · Referencias y gestores bibliográficos | T3.1.R1 · Encuentro con el saber: ¿Cómo saber si una referencia existe? | `unidades/04-S3/T3.1.R1.html` + SCORM `T3_1_R1.zip` (alto 720) + `unidades/04-S3/T3.1.R1-2.html` + SCORM `T3_1_R1_2.zip` (alto 720) + cierre `unidades/04-S3/T3.1.R1-cierre.html` |
| S3 · Fuentes y decisiones: ¿cómo dejar un rastro verificable? | Subtema 3.1 · Referencias y gestores bibliográficos | T3.1.R2 · Aplicación con el saber: Organice sus referencias en Zotero o Mendeley | `unidades/04-S3/T3.1.R2.html` + SCORM `T3_1_R2.zip` (alto 720) + SCORM `T3_1_R2_2.zip` (alto 720) + cierre `unidades/04-S3/T3.1.R2-cierre.html` |
| S3 · Fuentes y decisiones: ¿cómo dejar un rastro verificable? | Subtema 3.1 · Referencias y gestores bibliográficos | T3.1.V · Evaluación del saber: ¿La fuente respalda esta cita? | `unidades/04-S3/T3.1.V.html` + SCORM `T3_1_V.zip` (alto 720) + cierre `unidades/04-S3/T3.1.V-cierre.html` |
| S3 · Fuentes y decisiones: ¿cómo dejar un rastro verificable? | Subtema 3.2 · Declaración del uso de IA | T3.2.R1 · Encuentro con el saber: ¿Qué cuenta la etiqueta del tejido? | `unidades/04-S3/T3.2.R1.html` + SCORM `T3_2_R1.zip` (alto 720) + cierre `unidades/04-S3/T3.2.R1-cierre.html` |
| S3 · Fuentes y decisiones: ¿cómo dejar un rastro verificable? | Subtema 3.2 · Declaración del uso de IA | T3.2.R2 · Aplicación con el saber: Redacte su declaración de uso de IA | `unidades/04-S3/T3.2.R2.html` + SCORM `T3_2_R2.zip` (alto 720) + cierre `unidades/04-S3/T3.2.R2-cierre.html` |
| S3 · Fuentes y decisiones: ¿cómo dejar un rastro verificable? | Subtema 3.2 · Declaración del uso de IA | T3.2.V · Evaluación del saber: ¿La declaración explica quién hizo qué? | `unidades/04-S3/T3.2.V.html` + SCORM `T3_2_V.zip` (alto 720) + cierre `unidades/04-S3/T3.2.V-cierre.html` |
| S3 · Fuentes y decisiones: ¿cómo dejar un rastro verificable? | Subtema 3.3 · Versiones y registro de decisiones | T3.3.R1 · Encuentro con el saber: ¿Cómo se reconstruye una decisión, puntada a puntada? | `unidades/04-S3/T3.3.R1.html` + SCORM `T3_3_R1.zip` (alto 720) + cierre `unidades/04-S3/T3.3.R1-cierre.html` |
| S3 · Fuentes y decisiones: ¿cómo dejar un rastro verificable? | Subtema 3.3 · Versiones y registro de decisiones | T3.3.R2 · Aplicación con el saber: Registre los cambios en una bitácora | `unidades/04-S3/T3.3.R2.html` + SCORM `T3_3_R2.zip` (alto 720) + cierre `unidades/04-S3/T3.3.R2-cierre.html` |
| S3 · Fuentes y decisiones: ¿cómo dejar un rastro verificable? | Subtema 3.3 · Versiones y registro de decisiones | T3.3.V · Evaluación del saber: ¿Puede reconstruirse esta decisión? | `unidades/04-S3/T3.3.V.html` + SCORM `T3_3_V.zip` (alto 720) + cierre `unidades/04-S3/T3.3.V-cierre.html` |
| S4 · Comunicación: ¿cómo contar un hallazgo a otra audiencia? | Presentación | T4.P · Antes de comenzar | `unidades/05-S4/T4.P.html` |
| S4 · Comunicación: ¿cómo contar un hallazgo a otra audiencia? | Subtema 4.1 · Audiencia, lenguaje claro y accesibilidad | T4.1.R1 · Encuentro con el saber: ¿A quién quiere llegar con sus resultados? | `unidades/05-S4/T4.1.R1.html` + SCORM `T4_1_R1.zip` (alto 720) + `unidades/05-S4/T4.1.R1-2.html` + SCORM `T4_1_R1_2.zip` (alto 720) + cierre `unidades/05-S4/T4.1.R1-cierre.html` |
| S4 · Comunicación: ¿cómo contar un hallazgo a otra audiencia? | Subtema 4.1 · Audiencia, lenguaje claro y accesibilidad | T4.1.R2 · Aplicación con el saber: Defina la audiencia y sus necesidades de acceso | `unidades/05-S4/T4.1.R2.html` + SCORM `T4_1_R2.zip` (alto 720) + cierre `unidades/05-S4/T4.1.R2-cierre.html` |
| S4 · Comunicación: ¿cómo contar un hallazgo a otra audiencia? | Subtema 4.1 · Audiencia, lenguaje claro y accesibilidad | T4.1.V · Evaluación del saber: ¿La pieza es clara para esta audiencia? | `unidades/05-S4/T4.1.V.html` + SCORM `T4_1_V.zip` (alto 720) + cierre `unidades/05-S4/T4.1.V-cierre.html` |
| S4 · Comunicación: ¿cómo contar un hallazgo a otra audiencia? | Subtema 4.2 · Adaptar resultados sin perder evidencia | T4.2.R1 · Encuentro con el saber: ¿Qué debe conservarse al divulgar un hallazgo? | `unidades/05-S4/T4.2.R1.html` + SCORM `T4_2_R1.zip` (alto 720) + cierre `unidades/05-S4/T4.2.R1-cierre.html` |
| S4 · Comunicación: ¿cómo contar un hallazgo a otra audiencia? | Subtema 4.2 · Adaptar resultados sin perder evidencia | T4.2.R2 · Aplicación con el saber: Adapte un informe técnico a una nota pública | `unidades/05-S4/T4.2.R2.html` + SCORM `T4_2_R2.zip` (alto 720) + cierre `unidades/05-S4/T4.2.R2-cierre.html` |
| S4 · Comunicación: ¿cómo contar un hallazgo a otra audiencia? | Subtema 4.2 · Adaptar resultados sin perder evidencia | T4.2.V · Evaluación del saber: ¿El titular exagera el resultado? | `unidades/05-S4/T4.2.V.html` + SCORM `T4_2_V.zip` (alto 720) + cierre `unidades/05-S4/T4.2.V-cierre.html` |
| S4 · Comunicación: ¿cómo contar un hallazgo a otra audiencia? | Subtema 4.3 · Revisión entre pares y comprensión | T4.3.R1 · Encuentro con el saber: ¿Qué revela una lectura a contraluz? | `unidades/05-S4/T4.3.R1.html` + SCORM `T4_3_R1.zip` (alto 720) + cierre `unidades/05-S4/T4.3.R1-cierre.html` |
| S4 · Comunicación: ¿cómo contar un hallazgo a otra audiencia? | Subtema 4.3 · Revisión entre pares y comprensión | T4.3.R2 · Aplicación con el saber: Revise la pieza con ayuda de un par | `unidades/05-S4/T4.3.R2.html` + SCORM `T4_3_R2.zip` (alto 720) + cierre `unidades/05-S4/T4.3.R2-cierre.html` |
| S4 · Comunicación: ¿cómo contar un hallazgo a otra audiencia? | Subtema 4.3 · Revisión entre pares y comprensión | T4.3.V · Evaluación del saber: ¿Qué entendió quien leyó la pieza? | `unidades/05-S4/T4.3.V.html` + SCORM `T4_3_V.zip` (alto 720) + cierre `unidades/05-S4/T4.3.V-cierre.html` |

## 3. Comprobar

Abre cada unidad en la vista previa del LMS: el encabezado, el texto y, en las unidades con recurso, el recurso abierto
directamente (no la portada del curso). Si un recurso se ve vacío, revisa que la unidad tenga el paquete SCORM subido y publicado.
Si la plataforma no muestra un cambio en el esquema lateral, recarga la página: el LMS guarda la estructura en caché unos minutos.

Las unidades marcadas *pendiente* reservan el lugar de contenido que aún no existe; pueden crearse vacías o dejarse para después.
