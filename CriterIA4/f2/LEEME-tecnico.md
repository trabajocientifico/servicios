# Fundamentos · Nodo F2 · Carga en Open edX

Esta carpeta organiza el nodo **Sistemas que aprenden: una mirada por dentro de la IA** con la estructura de Open edX:
**Sección → Subsección → Unidad**. Ábrela en el navegador con `npm run openedx:simular` (o mediante `index.html` servido localmente) para ver la simulación.

> El material va **sin cifrar**. Comparte esta carpeta solo con el equipo del curso y no la subas a un repositorio público.

## Antes de empezar: paquetes SCORM de los recursos

Open edX entrega los HTML de *Files & Uploads* con `Content-Security-Policy: sandbox`: no ejecutan JavaScript y los
recursos interactivos se verían vacíos. Por eso cada recurso (39 unidades) va en un **componente SCORM**
con su propio paquete. Genéralos después de construir el nodo, desde la raíz del proyecto:

```bash
node proyecto-openedx/construccion/scorm-recursos.mjs f2
```

Los paquetes quedan en `proyecto-openedx/entregables/scorm/recursos-F2` (fuera del sitio público: llevan el material sin cifrar), uno por unidad
(`T1_1_R1.zip`, …) más `paquetes.json` con la lista. Cada uno abre su recurso directamente y pesa pocos MB.
La instancia necesita la [SCORM XBlock](https://github.com/overhangio/openedx-scorm-xblock) y `"scorm"` en
**Configuración avanzada → Lista de módulos avanzados**.

## Carga rápida: importar el curso

1. En Studio, **Herramientas → Exportar** el curso de destino y guarda el `.tar.gz` en `proyecto-openedx/entregables/exports-studio/`.
2. Arma el paquete de importación; conserva la configuración del curso exportado y reemplaza su contenido por este nodo:

```bash
node proyecto-openedx/construccion/olx.mjs f2 "<ruta del curso exportado .tar.gz>"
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
| `F2_Documento_base.pdf` | Documento base del nodo (PDF). | 1,4 MB |
| `F2_Tema1_lectura_conceptual.pdf` | Lectura conceptual del Tema 1 (PDF). | 0,9 MB |
| `F2_Tema2_lectura_conceptual.pdf` | Lectura conceptual del Tema 2 (PDF). | 1,1 MB |
| `F2_Tema3_lectura_conceptual.pdf` | Lectura conceptual del Tema 3 (PDF). | 1,0 MB |
| `F2_Tema4_lectura_conceptual.pdf` | Lectura conceptual del Tema 4 (PDF). | 0,9 MB |

No subas `visor-f2.html` (19,4 MB); `bienvenida-f2.html` (6,9 MB) ni `pelicula-f2-papel-carbon.html` (5,6 MB): solo los usa la simulación y ya van dentro de los paquetes SCORM.

## 2. Crear la estructura y pegar las unidades

Para cada fila de la tabla: crea la sección, la subsección y la unidad con ese nombre. En la unidad agrega
**Componente → Texto (HTML)**, abre el **editor HTML** (no el visual) y pega el contenido completo del archivo indicado.
Las rutas `/static/…` apuntan a los archivos del paso 1; Studio las convierte solas.

En las unidades con **SCORM**: pega el primer archivo en un **Texto (HTML)**; agrega **Avanzado → Scorm module**, sube el
paquete indicado (**Puntuado: Falso**, pantalla completa activada, alto de la tabla) y después otro **Texto (HTML)** con el
archivo `-cierre.html`. Si la unidad tiene dos SCORM, inserta el **Texto (HTML)** intermedio solo cuando exista el archivo `-2.html`.


Cada sección de tema tiene una subsección **Presentación** (Encuentro con el saber: conceptos clave desplegables por subtema y PDF)
y una subsección por subtema con sus unidades de Encuentro con el saber, Aplicación con el saber y Evaluación. Deja las subsecciones **sin calificar**:
cada paquete SCORM contiene un solo recurso del nodo y no envía una nota que represente el avance del nodo.

| Sección | Subsección | Unidad | Archivo |
| --- | --- | --- | --- |
| Bienvenida | Bienvenida a Sistemas que aprenden | B1.1 · Presentación | `unidades/01-B/B1.1.html` + SCORM `B1_1.zip` (alto 720) + cierre `unidades/01-B/B1.1-cierre.html` |
| Bienvenida | Bienvenida a Sistemas que aprenden | B1.2 · Así será el recorrido | `unidades/01-B/B1.2.html` + SCORM `B1_2.zip` (alto 720) + cierre `unidades/01-B/B1.2-cierre.html` |
| Bienvenida | Bienvenida a Sistemas que aprenden | B1.3 · Conocimientos previos | `unidades/01-B/B1.3.html` + SCORM `B1_3.zip` (alto 720) + cierre `unidades/01-B/B1.3-cierre.html` |
| S1 · Sistemas de IA: ¿Qué hacen y en qué se diferencian? | Presentación | T1.P · Antes de comenzar | `unidades/02-S1/T1.P.html` |
| S1 · Sistemas de IA: ¿Qué hacen y en qué se diferencian? | Subtema 1.1 · Herramienta, sistema y modelo | T1.1.R1 · Encuentro con el saber: ¿Qué hay detrás de una respuesta? | `unidades/02-S1/T1.1.R1.html` + SCORM `T1_1_R1.zip` (alto 720) + cierre `unidades/02-S1/T1.1.R1-cierre.html` |
| S1 · Sistemas de IA: ¿Qué hacen y en qué se diferencian? | Subtema 1.1 · Herramienta, sistema y modelo | T1.1.R2 · Aplicación con el saber: Siguiendo una solicitud paso a paso | `unidades/02-S1/T1.1.R2.html` + SCORM `T1_1_R2.zip` (alto 720) + cierre `unidades/02-S1/T1.1.R2-cierre.html` |
| S1 · Sistemas de IA: ¿Qué hacen y en qué se diferencian? | Subtema 1.1 · Herramienta, sistema y modelo | T1.1.V · Evaluación del saber: ¿Herramienta, sistema o modelo? | `unidades/02-S1/T1.1.V.html` + SCORM `T1_1_V.zip` (alto 720) + cierre `unidades/02-S1/T1.1.V-cierre.html` |
| S1 · Sistemas de IA: ¿Qué hacen y en qué se diferencian? | Subtema 1.2 · Reglas y aprendizaje automático | T1.2.R1 · Encuentro con el saber: ¿Reglas o aprendizaje? | `unidades/02-S1/T1.2.R1.html` + SCORM `T1_2_R1.zip` (alto 720) + cierre `unidades/02-S1/T1.2.R1-cierre.html` |
| S1 · Sistemas de IA: ¿Qué hacen y en qué se diferencian? | Subtema 1.2 · Reglas y aprendizaje automático | T1.2.R2 · Aplicación con el saber: Cuando los datos enseñan | `unidades/02-S1/T1.2.R2.html` + SCORM `T1_2_R2.zip` (alto 720) + cierre `unidades/02-S1/T1.2.R2-cierre.html` |
| S1 · Sistemas de IA: ¿Qué hacen y en qué se diferencian? | Subtema 1.2 · Reglas y aprendizaje automático | T1.2.V · Evaluación del saber: ¿Cómo llegó a esa respuesta? | `unidades/02-S1/T1.2.V.html` + SCORM `T1_2_V.zip` (alto 720) + cierre `unidades/02-S1/T1.2.V-cierre.html` |
| S1 · Sistemas de IA: ¿Qué hacen y en qué se diferencian? | Subtema 1.3 · Predecir, clasificar, recomendar y generar | T1.3.R1 · Encuentro con el saber: No todas las IA hacen lo mismo | `unidades/02-S1/T1.3.R1.html` + SCORM `T1_3_R1.zip` (alto 720) + cierre `unidades/02-S1/T1.3.R1-cierre.html` |
| S1 · Sistemas de IA: ¿Qué hacen y en qué se diferencian? | Subtema 1.3 · Predecir, clasificar, recomendar y generar | T1.3.R2 · Aplicación con el saber: Tres tareas, tres resultados | `unidades/02-S1/T1.3.R2.html` + SCORM `T1_3_R2.zip` (alto 720) + cierre `unidades/02-S1/T1.3.R2-cierre.html` |
| S1 · Sistemas de IA: ¿Qué hacen y en qué se diferencian? | Subtema 1.3 · Predecir, clasificar, recomendar y generar | T1.3.V · Evaluación del saber: ¿Qué está haciendo este sistema? | `unidades/02-S1/T1.3.V.html` + SCORM `T1_3_V.zip` (alto 720) + cierre `unidades/02-S1/T1.3.V-cierre.html` |
| S2 · Del dato al resultado: ¿cómo aprende un modelo? | Presentación | T2.P · Antes de comenzar | `unidades/03-S2/T2.P.html` |
| S2 · Del dato al resultado: ¿cómo aprende un modelo? | Subtema 2.1 · Entrenar, evaluar y poner un modelo en uso | T2.1.R1 · Encuentro con el saber: El viaje de una solicitud por el sistema | `unidades/03-S2/T2.1.R1.html` + SCORM `T2_1_R1.zip` (alto 720) + cierre `unidades/03-S2/T2.1.R1-cierre.html` |
| S2 · Del dato al resultado: ¿cómo aprende un modelo? | Subtema 2.1 · Entrenar, evaluar y poner un modelo en uso | T2.1.R2 · Aplicación con el saber: Separe los ejemplos para entrenar y evaluar | `unidades/03-S2/T2.1.R2.html` + SCORM `T2_1_R2.zip` (alto 720) + cierre `unidades/03-S2/T2.1.R2-cierre.html` |
| S2 · Del dato al resultado: ¿cómo aprende un modelo? | Subtema 2.1 · Entrenar, evaluar y poner un modelo en uso | T2.1.V · Evaluación del saber: ¿En qué etapa está el modelo? | `unidades/03-S2/T2.1.V.html` + SCORM `T2_1_V.zip` (alto 720) + cierre `unidades/03-S2/T2.1.V-cierre.html` |
| S2 · Del dato al resultado: ¿cómo aprende un modelo? | Subtema 2.2 · Formas de aprender de los datos | T2.2.R1 · Encuentro con el saber: ¿Qué señal usa un modelo para aprender? | `unidades/03-S2/T2.2.R1.html` + SCORM `T2_2_R1.zip` (alto 720) + cierre `unidades/03-S2/T2.2.R1-cierre.html` |
| S2 · Del dato al resultado: ¿cómo aprende un modelo? | Subtema 2.2 · Formas de aprender de los datos | T2.2.R2 · Aplicación con el saber: Relacione cada técnica con su forma de aprender | `unidades/03-S2/T2.2.R2.html` + SCORM `T2_2_R2.zip` (alto 720) + cierre `unidades/03-S2/T2.2.R2-cierre.html` |
| S2 · Del dato al resultado: ¿cómo aprende un modelo? | Subtema 2.2 · Formas de aprender de los datos | T2.2.V · Evaluación del saber: ¿Qué señal guía el ajuste? | `unidades/03-S2/T2.2.V.html` + SCORM `T2_2_V.zip` (alto 720) + cierre `unidades/03-S2/T2.2.V-cierre.html` |
| S2 · Del dato al resultado: ¿cómo aprende un modelo? | Subtema 2.3 · Cómo genera texto un modelo de lenguaje | T2.3.R1 · Encuentro con el saber: ¿Cómo elige el asistente la siguiente palabra? | `unidades/03-S2/T2.3.R1.html` + SCORM `T2_3_R1.zip` (alto 720) + cierre `unidades/03-S2/T2.3.R1-cierre.html` |
| S2 · Del dato al resultado: ¿cómo aprende un modelo? | Subtema 2.3 · Cómo genera texto un modelo de lenguaje | T2.3.R2 · Aplicación con el saber: Construya una respuesta token a token | `unidades/03-S2/T2.3.R2.html` + SCORM `T2_3_R2.zip` (alto 720) + cierre `unidades/03-S2/T2.3.R2-cierre.html` |
| S2 · Del dato al resultado: ¿cómo aprende un modelo? | Subtema 2.3 · Cómo genera texto un modelo de lenguaje | T2.3.V · Evaluación del saber: ¿La respuesta es fluida o también es correcta? | `unidades/03-S2/T2.3.V.html` + SCORM `T2_3_V.zip` (alto 720) + cierre `unidades/03-S2/T2.3.V-cierre.html` |
| S3 · Resultados de IA: ¿cuándo son fiables? | Presentación | T3.P · Antes de comenzar | `unidades/04-S3/T3.P.html` |
| S3 · Resultados de IA: ¿cuándo son fiables? | Subtema 3.1 · Calidad y representatividad de los datos | T3.1.R1 · Encuentro con el saber: ¿Cómo llega un sesgo al modelo? | `unidades/04-S3/T3.1.R1.html` + SCORM `T3_1_R1.zip` (alto 720) + cierre `unidades/04-S3/T3.1.R1-cierre.html` |
| S3 · Resultados de IA: ¿cuándo son fiables? | Subtema 3.1 · Calidad y representatividad de los datos | T3.1.R2 · Aplicación con el saber: Examine los datos de entrenamiento | `unidades/04-S3/T3.1.R2.html` + SCORM `T3_1_R2.zip` (alto 720) + cierre `unidades/04-S3/T3.1.R2-cierre.html` |
| S3 · Resultados de IA: ¿cuándo son fiables? | Subtema 3.1 · Calidad y representatividad de los datos | T3.1.V · Evaluación del saber: ¿Qué problema tiene este conjunto de datos? | `unidades/04-S3/T3.1.V.html` + SCORM `T3_1_V.zip` (alto 720) + cierre `unidades/04-S3/T3.1.V-cierre.html` |
| S3 · Resultados de IA: ¿cuándo son fiables? | Subtema 3.2 · Quién recoge y etiqueta los datos | T3.2.R1 · Encuentro con el saber: ¿Quién decide qué etiqueta recibe un dato? | `unidades/04-S3/T3.2.R1.html` + SCORM `T3_2_R1.zip` (alto 720) + cierre `unidades/04-S3/T3.2.R1-cierre.html` |
| S3 · Resultados de IA: ¿cuándo son fiables? | Subtema 3.2 · Quién recoge y etiqueta los datos | T3.2.R2 · Aplicación con el saber: Complete la ficha de un conjunto de datos | `unidades/04-S3/T3.2.R2.html` + SCORM `T3_2_R2.zip` (alto 720) + cierre `unidades/04-S3/T3.2.R2-cierre.html` |
| S3 · Resultados de IA: ¿cuándo son fiables? | Subtema 3.2 · Quién recoge y etiqueta los datos | T3.2.V · Evaluación del saber: ¿Qué decisión hay detrás de la etiqueta? | `unidades/04-S3/T3.2.V.html` + SCORM `T3_2_V.zip` (alto 720) + cierre `unidades/04-S3/T3.2.V-cierre.html` |
| S3 · Resultados de IA: ¿cuándo son fiables? | Subtema 3.3 · Métricas, errores y límites de un modelo | T3.3.R1 · Encuentro con el saber: ¿Qué oculta una cifra de aciertos? | `unidades/04-S3/T3.3.R1.html` + SCORM `T3_3_R1.zip` (alto 720) + cierre `unidades/04-S3/T3.3.R1-cierre.html` |
| S3 · Resultados de IA: ¿cuándo son fiables? | Subtema 3.3 · Métricas, errores y límites de un modelo | T3.3.R2 · Aplicación con el saber: Distinga cuatro resultados de una predicción | `unidades/04-S3/T3.3.R2.html` + SCORM `T3_3_R2.zip` (alto 720) + cierre `unidades/04-S3/T3.3.R2-cierre.html` |
| S3 · Resultados de IA: ¿cuándo son fiables? | Subtema 3.3 · Métricas, errores y límites de un modelo | T3.3.V · Evaluación del saber: ¿Qué error importa más en este caso? | `unidades/04-S3/T3.3.V.html` + SCORM `T3_3_V.zip` (alto 720) + cierre `unidades/04-S3/T3.3.V-cierre.html` |
| S3 · Resultados de IA: ¿cuándo son fiables? | Subtema 3.4 · Cuándo ayudan más datos | T3.4.R1 · Encuentro con el saber: ¿Veinte mil ejemplos o cuatro mil? | `unidades/04-S3/T3.4.R1.html` + SCORM `T3_4_R1.zip` (alto 720) + cierre `unidades/04-S3/T3.4.R1-cierre.html` |
| S3 · Resultados de IA: ¿cuándo son fiables? | Subtema 3.4 · Cuándo ayudan más datos | T3.4.R2 · Aplicación con el saber: Decida qué datos hace falta recoger | `unidades/04-S3/T3.4.R2.html` + SCORM `T3_4_R2.zip` (alto 720) + cierre `unidades/04-S3/T3.4.R2-cierre.html` |
| S3 · Resultados de IA: ¿cuándo son fiables? | Subtema 3.4 · Cuándo ayudan más datos | T3.4.V · Evaluación del saber: ¿Mejoraría el modelo con más ejemplos? | `unidades/04-S3/T3.4.V.html` + SCORM `T3_4_V.zip` (alto 720) + cierre `unidades/04-S3/T3.4.V-cierre.html` |
| S4 · Datos y seguridad: ¿qué podemos compartir? | Presentación | T4.P · Antes de comenzar | `unidades/05-S4/T4.P.html` |
| S4 · Datos y seguridad: ¿qué podemos compartir? | Subtema 4.1 · Integridad de datos e instrucciones | T4.1.R1 · Encuentro con el saber: ¿Qué aprendió el sistema por error? | `unidades/05-S4/T4.1.R1.html` + SCORM `T4_1_R1.zip` (alto 720) + cierre `unidades/05-S4/T4.1.R1-cierre.html` |
| S4 · Datos y seguridad: ¿qué podemos compartir? | Subtema 4.1 · Integridad de datos e instrucciones | T4.1.R2 · Aplicación con el saber: Siga una instrucción oculta en un documento | `unidades/05-S4/T4.1.R2.html` + SCORM `T4_1_R2.zip` (alto 720) + cierre `unidades/05-S4/T4.1.R2-cierre.html` |
| S4 · Datos y seguridad: ¿qué podemos compartir? | Subtema 4.1 · Integridad de datos e instrucciones | T4.1.V · Evaluación del saber: ¿Qué se alteró en el sistema? | `unidades/05-S4/T4.1.V.html` + SCORM `T4_1_V.zip` (alto 720) + cierre `unidades/05-S4/T4.1.V-cierre.html` |
| S4 · Datos y seguridad: ¿qué podemos compartir? | Subtema 4.2 · Confidencialidad al usar un asistente | T4.2.R1 · Encuentro con el saber: ¿Qué huella deja un dato compartido? | `unidades/05-S4/T4.2.R1.html` + SCORM `T4_2_R1.zip` (alto 720) + cierre `unidades/05-S4/T4.2.R1-cierre.html` |
| S4 · Datos y seguridad: ¿qué podemos compartir? | Subtema 4.2 · Confidencialidad al usar un asistente | T4.2.R2 · Aplicación con el saber: Revise un texto antes de pegarlo en el chat | `unidades/05-S4/T4.2.R2.html` + SCORM `T4_2_R2.zip` (alto 720) + cierre `unidades/05-S4/T4.2.R2-cierre.html` |
| S4 · Datos y seguridad: ¿qué podemos compartir? | Subtema 4.2 · Confidencialidad al usar un asistente | T4.2.V · Evaluación del saber: ¿Es seguro compartir esta versión? | `unidades/05-S4/T4.2.V.html` + SCORM `T4_2_V.zip` (alto 720) + cierre `unidades/05-S4/T4.2.V-cierre.html` |

## 3. Comprobar

Abre cada unidad en la vista previa del LMS: el encabezado, el texto y, en las unidades con recurso, el recurso abierto
directamente (no la portada del curso). Si un recurso se ve vacío, revisa que la unidad tenga el paquete SCORM subido y publicado.
Si la plataforma no muestra un cambio en el esquema lateral, recarga la página: el LMS guarda la estructura en caché unos minutos.

Las unidades marcadas *pendiente* reservan el lugar de contenido que aún no existe; pueden crearse vacías o dejarse para después.
