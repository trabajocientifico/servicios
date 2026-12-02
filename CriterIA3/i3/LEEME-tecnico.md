# Investigación · Nodo I3 · Carga en Open edX

Esta carpeta organiza el nodo **Escritura, citación y comunicación con integridad** con la estructura de Open edX:
**Sección → Subsección → Unidad**. Ábrela en el navegador con `index.html` para ver la simulación.

> El material va **sin cifrar**. Comparte esta carpeta solo con el equipo del curso y no la subas a GitHub.

## 1. Subir los archivos

En Studio, **Contenido → Archivos** (*Files & Uploads*), sube todo lo que hay en `archivos/`:

| Archivo | Uso | Tamaño |
| --- | --- | --- |
| `visor-i3.html` | Recursos interactivos y películas. Cada unidad abre uno con `?recurso=rXX`. | 4,9 MB |
| `ancizar-sans.woff` | Fuente Ancizar Sans del sistema de diseño CriterIA V1.4; la usan todas las unidades. | 0,1 MB |
| `bienvenida-i3.html` | Animación de bienvenida (unidad «Comencemos»). | 4,9 MB |
| `tutorial-i3-r11.html` | Tutorial con voz: Actividad práctica · La IA como escritora. | 4,5 MB |
| `tutorial-i3-r14.html` | Tutorial con voz: Actividad práctica · La IA como asistente de escritura. | 4,8 MB |
| `tutorial-i3-r17.html` | Tutorial con voz: Actividad práctica · La IA como estructuradora. | 4,8 MB |
| `tutorial-i3-r19.html` | Tutorial con voz: Actividad práctica · Traducción con IA. | 4,1 MB |
| `tutorial-i3-r20.html` | Tutorial con voz: Actividad práctica · Verificación de 20 referencias con IA. | 6,0 MB |
| `tutorial-i3-r21.html` | Tutorial con voz: Actividad práctica · De referencias APA a Zotero y Mendeley. | 5,4 MB |

Si Studio rechaza algún archivo por tamaño (`visor-i3.html` pesa 4,9 MB), el administrador debe ampliar el tamaño máximo de archivo del curso.

## 2. Crear la estructura y pegar las unidades

Para cada fila de la tabla: crea la sección, la subsección y la unidad con ese nombre. En la unidad agrega
**Componente → Texto (HTML)**, abre el **editor HTML** (no el visual) y pega el contenido completo del archivo indicado.
Las rutas `/static/…` apuntan a los archivos del paso 1; Studio las convierte solas.

Cada sección de tema tiene una subsección **Presentación** y una subsección por subtema. Dentro de cada subtema, las unidades van en orden:
Encuentro con el saber, Reflexión con el saber y Evaluación. Deja las subsecciones **sin calificar**: las actividades interactivas
no envían nota a la plataforma; para que cuenten, hay que cargarlas como paquete SCORM o reemplazarlas por problemas de Studio.

| Sección | Subsección | Unidad | Archivo |
| --- | --- | --- | --- |
| Bienvenida | Bienvenida a Escritura, citación y comunicación con integridad | B1.1 · Comencemos | `unidades/01-B/B1.1.html` |
| Bienvenida | Bienvenida a Escritura, citación y comunicación con integridad | B1.2 · ¿Cómo recorrer este nodo? | `unidades/01-B/B1.2.html` |
| Bienvenida | Bienvenida a Escritura, citación y comunicación con integridad | B1.3 · Conocimientos previos | `unidades/01-B/B1.3.html` |
| S1 · Autoría, responsabilidad y uso de la IA en la escritura | Presentación | T1.P · Presentación Sección 1 | `unidades/02-S1/T1.P.html` |
| S1 · Autoría, responsabilidad y uso de la IA en la escritura | Subtema 1.1 · Autoría y responsabilidad: por qué la IA no puede ser autora | T1.1.E · Encuentro con el saber | `unidades/02-S1/T1.1.E.html` |
| S1 · Autoría, responsabilidad y uso de la IA en la escritura | Subtema 1.1 · Autoría y responsabilidad: por qué la IA no puede ser autora | T1.1.R1 · Reflexión con el saber: ¿Quién responde por este párrafo? | `unidades/02-S1/T1.1.R1.html` |
| S1 · Autoría, responsabilidad y uso de la IA en la escritura | Subtema 1.1 · Autoría y responsabilidad: por qué la IA no puede ser autora | T1.1.R2 · Reflexión con el saber: ¿Qué puede apoyar la IA y qué solo quien firma? | `unidades/02-S1/T1.1.R2.html` |
| S1 · Autoría, responsabilidad y uso de la IA en la escritura | Subtema 1.1 · Autoría y responsabilidad: por qué la IA no puede ser autora | T1.1.V · Evaluación: ¿Quién responde? | `unidades/02-S1/T1.1.V.html` |
| S1 · Autoría, responsabilidad y uso de la IA en la escritura | Subtema 1.2 · Qué permiten y qué no las editoriales: texto, imágenes, datos y revisión por pares | T1.2.E · Encuentro con el saber | `unidades/02-S1/T1.2.E.html` |
| S1 · Autoría, responsabilidad y uso de la IA en la escritura | Subtema 1.2 · Qué permiten y qué no las editoriales: texto, imágenes, datos y revisión por pares | T1.2.R1 · Reflexión con el saber: Lo que admiten las editoriales | `unidades/02-S1/T1.2.R1.html` |
| S1 · Autoría, responsabilidad y uso de la IA en la escritura | Subtema 1.2 · Qué permiten y qué no las editoriales: texto, imágenes, datos y revisión por pares | T1.2.R2 · Reflexión con el saber: Admitido, condicionado o no permitido | `unidades/02-S1/T1.2.R2.html` |
| S1 · Autoría, responsabilidad y uso de la IA en la escritura | Subtema 1.2 · Qué permiten y qué no las editoriales: texto, imágenes, datos y revisión por pares | T1.2.V · Evaluación: Revisión, imágenes y destino | `unidades/02-S1/T1.2.V.html` |
| S1 · Autoría, responsabilidad y uso de la IA en la escritura | Subtema 1.3 · Del destino a la decisión: elegir el uso pertinente y cuidar la información | T1.3.E · Encuentro con el saber | `unidades/02-S1/T1.3.E.html` |
| S1 · Autoría, responsabilidad y uso de la IA en la escritura | Subtema 1.3 · Del destino a la decisión: elegir el uso pertinente y cuidar la información | T1.3.R1 · Reflexión con el saber: El semáforo de usos | `unidades/02-S1/T1.3.R1.html` |
| S1 · Autoría, responsabilidad y uso de la IA en la escritura | Subtema 1.3 · Del destino a la decisión: elegir el uso pertinente y cuidar la información | T1.3.R2 · Reflexión con el saber: Ficha de producto | `unidades/02-S1/T1.3.R2.html` |
| S1 · Autoría, responsabilidad y uso de la IA en la escritura | Subtema 1.3 · Del destino a la decisión: elegir el uso pertinente y cuidar la información | T1.3.V · Evaluación: ¿Se puede subir? | `unidades/02-S1/T1.3.V.html` |
| S2 · Escribir con asistencia de herramientas de IA | Presentación | T2.P · Presentación Sección 2 | `unidades/03-S2/T2.P.html` |
| S2 · Escribir con asistencia de herramientas de IA | Subtema 2.1 · La IA como escritora: delegación total al agente | T2.1.E · Encuentro con el saber | `unidades/03-S2/T2.1.E.html` |
| S2 · Escribir con asistencia de herramientas de IA | Subtema 2.1 · La IA como escritora: delegación total al agente | T2.1.R1 · Reflexión con el saber: El taller · La IA como escritora | `unidades/03-S2/T2.1.R1.html` |
| S2 · Escribir con asistencia de herramientas de IA | Subtema 2.1 · La IA como escritora: delegación total al agente | T2.1.R2 · Reflexión con el saber: Actividad práctica · La IA como escritora | `unidades/03-S2/T2.1.R2.html` |
| S2 · Escribir con asistencia de herramientas de IA | Subtema 2.1 · La IA como escritora: delegación total al agente | T2.1.V · Evaluación: Revisa el borrador del agente | `unidades/03-S2/T2.1.V.html` |
| S2 · Escribir con asistencia de herramientas de IA | Subtema 2.2 · La IA como copiloto: escritura acompañada por un asistente académico | T2.2.E · Encuentro con el saber | `unidades/03-S2/T2.2.E.html` |
| S2 · Escribir con asistencia de herramientas de IA | Subtema 2.2 · La IA como copiloto: escritura acompañada por un asistente académico | T2.2.R1 · Reflexión con el saber: El taller · La IA como copiloto | `unidades/03-S2/T2.2.R1.html` |
| S2 · Escribir con asistencia de herramientas de IA | Subtema 2.2 · La IA como copiloto: escritura acompañada por un asistente académico | T2.2.R2 · Reflexión con el saber: Actividad práctica · La IA como asistente de escritura | `unidades/03-S2/T2.2.R2.html` |
| S2 · Escribir con asistencia de herramientas de IA | Subtema 2.2 · La IA como copiloto: escritura acompañada por un asistente académico | T2.2.V · Evaluación: ¿Acepto esta sugerencia? | `unidades/03-S2/T2.2.V.html` |
| S2 · Escribir con asistencia de herramientas de IA | Subtema 2.3 · La IA como editora: estructurar y componer el documento | T2.3.E · Encuentro con el saber | `unidades/03-S2/T2.3.E.html` |
| S2 · Escribir con asistencia de herramientas de IA | Subtema 2.3 · La IA como editora: estructurar y componer el documento | T2.3.R1 · Reflexión con el saber: El taller · La IA como editora | `unidades/03-S2/T2.3.R1.html` |
| S2 · Escribir con asistencia de herramientas de IA | Subtema 2.3 · La IA como editora: estructurar y componer el documento | T2.3.R2 · Reflexión con el saber: Actividad práctica · La IA como estructuradora | `unidades/03-S2/T2.3.R2.html` |
| S2 · Escribir con asistencia de herramientas de IA | Subtema 2.3 · La IA como editora: estructurar y componer el documento | T2.3.V · Evaluación: Coteja lo que compuso | `unidades/03-S2/T2.3.V.html` |
| S2 · Escribir con asistencia de herramientas de IA | Subtema 2.4 · Contraste de la propuesta con los resultados y las fuentes | T2.4.E · Encuentro con el saber | `unidades/03-S2/T2.4.E.html` |
| S2 · Escribir con asistencia de herramientas de IA | Subtema 2.4 · Contraste de la propuesta con los resultados y las fuentes | T2.4.R1 · Reflexión con el saber: Actividad práctica · Traducción con IA | `unidades/03-S2/T2.4.R1.html` |
| S2 · Escribir con asistencia de herramientas de IA | Subtema 2.4 · Contraste de la propuesta con los resultados y las fuentes | T2.4.R2 · Reflexión con el saber: recursos por incorporar | `unidades/03-S2/T2.4.R2.html` *(pendiente)* |
| S2 · Escribir con asistencia de herramientas de IA | Subtema 2.4 · Contraste de la propuesta con los resultados y las fuentes | T2.4.V · Evaluación: actividad por incorporar | `unidades/03-S2/T2.4.V.html` *(pendiente)* |
| S3 · Fuentes, transparencia y trazabilidad | Presentación | T3.P · Presentación Sección 3 | `unidades/04-S3/T3.P.html` |
| S3 · Fuentes, transparencia y trazabilidad | Subtema 3.1 · Verificación de referencias (existencia y exactitud), citación y gestor bibliográfico | T3.1.E · Encuentro con el saber | `unidades/04-S3/T3.1.E.html` |
| S3 · Fuentes, transparencia y trazabilidad | Subtema 3.1 · Verificación de referencias (existencia y exactitud), citación y gestor bibliográfico | T3.1.R1 · Reflexión con el saber: Actividad práctica · Verificación de 20 referencias con IA | `unidades/04-S3/T3.1.R1.html` |
| S3 · Fuentes, transparencia y trazabilidad | Subtema 3.1 · Verificación de referencias (existencia y exactitud), citación y gestor bibliográfico | T3.1.R2 · Reflexión con el saber: Actividad práctica · De referencias APA a Zotero y Mendeley | `unidades/04-S3/T3.1.R2.html` |
| S3 · Fuentes, transparencia y trazabilidad | Subtema 3.1 · Verificación de referencias (existencia y exactitud), citación y gestor bibliográfico | T3.1.V · Evaluación: actividad por incorporar | `unidades/04-S3/T3.1.V.html` *(pendiente)* |
| S3 · Fuentes, transparencia y trazabilidad | Subtema 3.2 · Declaración del aporte de IA y de la intervención humana | T3.2.E · Encuentro con el saber | `unidades/04-S3/T3.2.E.html` |
| S3 · Fuentes, transparencia y trazabilidad | Subtema 3.2 · Declaración del aporte de IA y de la intervención humana | T3.2.R1 · Reflexión con el saber: recursos por incorporar | `unidades/04-S3/T3.2.R1.html` *(pendiente)* |
| S3 · Fuentes, transparencia y trazabilidad | Subtema 3.2 · Declaración del aporte de IA y de la intervención humana | T3.2.V · Evaluación: actividad por incorporar | `unidades/04-S3/T3.2.V.html` *(pendiente)* |
| S3 · Fuentes, transparencia y trazabilidad | Subtema 3.3 · Registro de versiones y decisiones que permita revisar el proceso | T3.3.E · Encuentro con el saber | `unidades/04-S3/T3.3.E.html` |
| S3 · Fuentes, transparencia y trazabilidad | Subtema 3.3 · Registro de versiones y decisiones que permita revisar el proceso | T3.3.R1 · Reflexión con el saber: recursos por incorporar | `unidades/04-S3/T3.3.R1.html` *(pendiente)* |
| S3 · Fuentes, transparencia y trazabilidad | Subtema 3.3 · Registro de versiones y decisiones que permita revisar el proceso | T3.3.V · Evaluación: actividad por incorporar | `unidades/04-S3/T3.3.V.html` *(pendiente)* |
| S4 · Comunicación de la investigación para otras audiencias | Presentación | T4.P · Presentación Sección 4 | `unidades/05-S4/T4.P.html` |
| S4 · Comunicación de la investigación para otras audiencias | Subtema 4.1 · Audiencia, contexto, lenguaje claro y accesibilidad | T4.1.E · Encuentro con el saber | `unidades/05-S4/T4.1.E.html` |
| S4 · Comunicación de la investigación para otras audiencias | Subtema 4.1 · Audiencia, contexto, lenguaje claro y accesibilidad | T4.1.R1 · Reflexión con el saber: recursos por incorporar | `unidades/05-S4/T4.1.R1.html` *(pendiente)* |
| S4 · Comunicación de la investigación para otras audiencias | Subtema 4.1 · Audiencia, contexto, lenguaje claro y accesibilidad | T4.1.V · Evaluación: actividad por incorporar | `unidades/05-S4/T4.1.V.html` *(pendiente)* |
| S4 · Comunicación de la investigación para otras audiencias | Subtema 4.2 · Adaptación de resultados conservando respaldo, límites y atribución | T4.2.E · Encuentro con el saber | `unidades/05-S4/T4.2.E.html` |
| S4 · Comunicación de la investigación para otras audiencias | Subtema 4.2 · Adaptación de resultados conservando respaldo, límites y atribución | T4.2.R1 · Reflexión con el saber: recursos por incorporar | `unidades/05-S4/T4.2.R1.html` *(pendiente)* |
| S4 · Comunicación de la investigación para otras audiencias | Subtema 4.2 · Adaptación de resultados conservando respaldo, límites y atribución | T4.2.V · Evaluación: actividad por incorporar | `unidades/05-S4/T4.2.V.html` *(pendiente)* |
| S4 · Comunicación de la investigación para otras audiencias | Subtema 4.3 · Retroalimentación entre pares sobre claridad, accesibilidad e integridad, y ajuste de la pieza | T4.3.E · Encuentro con el saber | `unidades/05-S4/T4.3.E.html` |
| S4 · Comunicación de la investigación para otras audiencias | Subtema 4.3 · Retroalimentación entre pares sobre claridad, accesibilidad e integridad, y ajuste de la pieza | T4.3.R1 · Reflexión con el saber: recursos por incorporar | `unidades/05-S4/T4.3.R1.html` *(pendiente)* |
| S4 · Comunicación de la investigación para otras audiencias | Subtema 4.3 · Retroalimentación entre pares sobre claridad, accesibilidad e integridad, y ajuste de la pieza | T4.3.V · Evaluación: actividad por incorporar | `unidades/05-S4/T4.3.V.html` *(pendiente)* |

## 3. Comprobar

Abre cada unidad en la vista previa del LMS: el encabezado, el texto y, en las unidades con recurso, el recurso abierto
directamente (no la portada del curso). Si aparece la portada, la plataforma eliminó el parámetro `?recurso=` de la dirección: avisa al equipo.

Las unidades marcadas *pendiente* reservan el lugar de contenido que aún no existe; pueden crearse vacías o dejarse para después.
