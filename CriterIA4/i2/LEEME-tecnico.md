# Investigación · Nodo I2 · Carga en Open edX

Esta carpeta organiza el nodo **Método, datos y análisis con IA** con la estructura de Open edX:
**Sección → Subsección → Unidad**. Ábrela en el navegador con `npm run openedx:simular` (o mediante `index.html` servido localmente) para ver la simulación.

> El material va **sin cifrar**. Comparte esta carpeta solo con el equipo del curso y no la subas a un repositorio público.

## Antes de empezar: paquetes SCORM de los recursos

Open edX entrega los HTML de *Files & Uploads* con `Content-Security-Policy: sandbox`: no ejecutan JavaScript y los
recursos interactivos se verían vacíos. Por eso cada recurso (5 unidades) va en un **componente SCORM**
con su propio paquete. Genéralos después de construir el nodo, desde la raíz del proyecto:

```bash
node proyecto-openedx/construccion/scorm-recursos.mjs i2
```

Los paquetes quedan en `proyecto-openedx/entregables/scorm/recursos-I2` (fuera del sitio público: llevan el material sin cifrar), uno por unidad
(`T1_1_R1.zip`, …) más `paquetes.json` con la lista. Cada uno abre su recurso directamente y pesa pocos MB.
La instancia necesita la [SCORM XBlock](https://github.com/overhangio/openedx-scorm-xblock) y `"scorm"` en
**Configuración avanzada → Lista de módulos avanzados**.

## Carga rápida: importar el curso

1. En Studio, **Herramientas → Exportar** el curso de destino y guarda el `.tar.gz` en `proyecto-openedx/entregables/exports-studio/`.
2. Arma el paquete de importación; conserva la configuración del curso exportado y reemplaza su contenido por este nodo:

```bash
node proyecto-openedx/construccion/olx.mjs i2 "<ruta del curso exportado .tar.gz>"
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

No subas `visor-i2.html` (1,1 MB): solo los usa la simulación y ya van dentro de los paquetes SCORM.

## 2. Crear la estructura y pegar las unidades

Para cada fila de la tabla: crea la sección, la subsección y la unidad con ese nombre. En la unidad agrega
**Componente → Texto (HTML)**, abre el **editor HTML** (no el visual) y pega el contenido completo del archivo indicado.
Las rutas `/static/…` apuntan a los archivos del paso 1; Studio las convierte solas.

En las unidades con **SCORM**: pega el primer archivo en un **Texto (HTML)**; agrega **Avanzado → Scorm module**, sube el
paquete indicado (**Puntuado: Falso**, pantalla completa activada, alto de la tabla) y después otro **Texto (HTML)** con el
archivo `-cierre.html`. Si la unidad tiene dos SCORM (película y recurso), entre ellos va un **Texto (HTML)** con el archivo `-2.html`.

Cada sección de tema tiene una subsección **Presentación** (Encuentro con el saber: conceptos clave desplegables por subtema y PDF)
y una subsección por subtema con sus unidades de Encuentro con el saber, Aplicación con el saber y Evaluación. Deja las subsecciones **sin calificar**:
cada paquete SCORM contiene un solo recurso del nodo y no envía una nota que represente el avance del nodo.

| Sección | Subsección | Unidad | Archivo |
| --- | --- | --- | --- |
| Bienvenida | Bienvenida a Métodos, datos y análisis con IA | B1.P · Presentación | `unidades/01-B/B1.P.html` |
| Bienvenida | Bienvenida a Métodos, datos y análisis con IA | B1.1 · Así será el recorrido | `unidades/01-B/B1.1.html` + SCORM `B1_1.zip` (alto 720) + cierre `unidades/01-B/B1.1-cierre.html` |
| Bienvenida | Bienvenida a Métodos, datos y análisis con IA | B1.2 · Conocimientos previos | `unidades/01-B/B1.2.html` |
| S1 · Diseño: ¿qué método responde a la pregunta? | Presentación | T1.P · Antes de comenzar | `unidades/02-S1/T1.P.html` |
| S1 · Diseño: ¿qué método responde a la pregunta? | Subtema 1.1 · De la pregunta al plan de análisis | T1.1.R1 · Encuentro con el saber: ¿Cómo se encadenan pregunta, diseño, datos y análisis? | `unidades/02-S1/T1.1.R1.html` + SCORM `T1_1_R1.zip` (alto 720) + cierre `unidades/02-S1/T1.1.R1-cierre.html` |
| S1 · Diseño: ¿qué método responde a la pregunta? | Subtema 1.1 · De la pregunta al plan de análisis | T1.1.R2 · Aplicación con el saber: Construya la matriz de coherencia del estudio | `unidades/02-S1/T1.1.R2.html` + SCORM `T1_1_R2.zip` (alto 720) + cierre `unidades/02-S1/T1.1.R2-cierre.html` |
| S1 · Diseño: ¿qué método responde a la pregunta? | Subtema 1.1 · De la pregunta al plan de análisis | T1.1.V · Evaluación del saber: ¿Qué eslabón no encaja? | `unidades/02-S1/T1.1.V.html` + SCORM `T1_1_V.zip` (alto 720) + cierre `unidades/02-S1/T1.1.V-cierre.html` |
| S1 · Diseño: ¿qué método responde a la pregunta? | Subtema 1.2 · Aportes y riesgos de la IA en el diseño | T1.2.R1 · Encuentro con el saber: ¿Qué cambia al comparar dos diseños? | `unidades/02-S1/T1.2.R1.html` *(pendiente)* |
| S1 · Diseño: ¿qué método responde a la pregunta? | Subtema 1.2 · Aportes y riesgos de la IA en el diseño | T1.2.R2 · Aplicación con el saber: Contraste las ventajas y los riesgos | `unidades/02-S1/T1.2.R2.html` + SCORM `T1_2_R2.zip` (alto 720) + cierre `unidades/02-S1/T1.2.R2-cierre.html` |
| S1 · Diseño: ¿qué método responde a la pregunta? | Subtema 1.2 · Aportes y riesgos de la IA en el diseño | T1.2.V · Evaluación del saber: ¿Qué diseño responde mejor a la pregunta? | `unidades/02-S1/T1.2.V.html` *(pendiente)* |
| S1 · Diseño: ¿qué método responde a la pregunta? | Subtema 1.3 · Decisiones delegables y protocolo | T1.3.R1 · Encuentro con el saber: ¿Qué tareas se pueden delegar? | `unidades/02-S1/T1.3.R1.html` *(pendiente)* |
| S1 · Diseño: ¿qué método responde a la pregunta? | Subtema 1.3 · Decisiones delegables y protocolo | T1.3.R2 · Aplicación con el saber: Delimite qué decisiones tomará el equipo | `unidades/02-S1/T1.3.R2.html` *(pendiente)* |
| S1 · Diseño: ¿qué método responde a la pregunta? | Subtema 1.3 · Decisiones delegables y protocolo | T1.3.V · Evaluación del saber: ¿Qué decisión debe quedar en el protocolo? | `unidades/02-S1/T1.3.V.html` *(pendiente)* |
| S2 · Análisis: ¿cómo trabajar con los datos y comprobar el resultado? | Presentación | T2.P · Antes de comenzar | `unidades/03-S2/T2.P.html` |
| S2 · Análisis: ¿cómo trabajar con los datos y comprobar el resultado? | Subtema 2.1 · Preparación y cuidado de los datos | T2.1.R1 · Encuentro con el saber: ¿Qué debe revisar antes de analizar? | `unidades/03-S2/T2.1.R1.html` *(pendiente)* |
| S2 · Análisis: ¿cómo trabajar con los datos y comprobar el resultado? | Subtema 2.1 · Preparación y cuidado de los datos | T2.1.R2 · Aplicación con el saber: Prepare los datos de los dos grupos | `unidades/03-S2/T2.1.R2.html` *(pendiente)* |
| S2 · Análisis: ¿cómo trabajar con los datos y comprobar el resultado? | Subtema 2.1 · Preparación y cuidado de los datos | T2.1.V · Evaluación del saber: ¿Está listo el material para el análisis? | `unidades/03-S2/T2.1.V.html` *(pendiente)* |
| S2 · Análisis: ¿cómo trabajar con los datos y comprobar el resultado? | Subtema 2.2 · Consigna, ejecución y comprobación | T2.2.R1 · Encuentro con el saber: ¿Cómo se verifica un análisis asistido? | `unidades/03-S2/T2.2.R1.html` *(pendiente)* |
| S2 · Análisis: ¿cómo trabajar con los datos y comprobar el resultado? | Subtema 2.2 · Consigna, ejecución y comprobación | T2.2.R2 · Aplicación con el saber: Compruebe un cálculo propuesto por IA | `unidades/03-S2/T2.2.R2.html` *(pendiente)* |
| S2 · Análisis: ¿cómo trabajar con los datos y comprobar el resultado? | Subtema 2.2 · Consigna, ejecución y comprobación | T2.2.V · Evaluación del saber: ¿Puede comprobarse este resultado? | `unidades/03-S2/T2.2.V.html` *(pendiente)* |
| S2 · Análisis: ¿cómo trabajar con los datos y comprobar el resultado? | Subtema 2.3 · Exploración de datos cuantitativos | T2.3.R1 · Encuentro con el saber: ¿Qué muestran los primeros cálculos? | `unidades/03-S2/T2.3.R1.html` *(pendiente)* |
| S2 · Análisis: ¿cómo trabajar con los datos y comprobar el resultado? | Subtema 2.3 · Exploración de datos cuantitativos | T2.3.R2 · Aplicación con el saber: Compare las puntuaciones de los dos grupos | `unidades/03-S2/T2.3.R2.html` *(pendiente)* |
| S2 · Análisis: ¿cómo trabajar con los datos y comprobar el resultado? | Subtema 2.3 · Exploración de datos cuantitativos | T2.3.V · Evaluación del saber: ¿Qué comparación permiten los datos? | `unidades/03-S2/T2.3.V.html` *(pendiente)* |
| S2 · Análisis: ¿cómo trabajar con los datos y comprobar el resultado? | Subtema 2.4 · Transcripción y codificación cualitativa | T2.4.R1 · Encuentro con el saber: ¿Cómo se pasa de una entrevista a un código? | `unidades/03-S2/T2.4.R1.html` *(pendiente)* |
| S2 · Análisis: ¿cómo trabajar con los datos y comprobar el resultado? | Subtema 2.4 · Transcripción y codificación cualitativa | T2.4.R2 · Aplicación con el saber: Codifique un fragmento de entrevista | `unidades/03-S2/T2.4.R2.html` *(pendiente)* |
| S2 · Análisis: ¿cómo trabajar con los datos y comprobar el resultado? | Subtema 2.4 · Transcripción y codificación cualitativa | T2.4.V · Evaluación del saber: ¿El código respeta el testimonio? | `unidades/03-S2/T2.4.V.html` *(pendiente)* |
| S3 · Interpretación: ¿es un hallazgo, un error o un sesgo? | Presentación | T3.P · Antes de comenzar | `unidades/04-S3/T3.P.html` |
| S3 · Interpretación: ¿es un hallazgo, un error o un sesgo? | Subtema 3.1 · Contraste con la fuente, el método y la disciplina | T3.1.R1 · Encuentro con el saber: ¿Cómo contrastar un posible hallazgo? | `unidades/04-S3/T3.1.R1.html` *(pendiente)* |
| S3 · Interpretación: ¿es un hallazgo, un error o un sesgo? | Subtema 3.1 · Contraste con la fuente, el método y la disciplina | T3.1.R2 · Aplicación con el saber: Contraste un hallazgo con la fuente | `unidades/04-S3/T3.1.R2.html` *(pendiente)* |
| S3 · Interpretación: ¿es un hallazgo, un error o un sesgo? | Subtema 3.1 · Contraste con la fuente, el método y la disciplina | T3.1.V · Evaluación del saber: ¿Qué evidencia sostiene la interpretación? | `unidades/04-S3/T3.1.V.html` *(pendiente)* |
| S3 · Interpretación: ¿es un hallazgo, un error o un sesgo? | Subtema 3.2 · Límites de una inferencia estadística | T3.2.R1 · Encuentro con el saber: ¿Hasta dónde llegan los números? | `unidades/04-S3/T3.2.R1.html` *(pendiente)* |
| S3 · Interpretación: ¿es un hallazgo, un error o un sesgo? | Subtema 3.2 · Límites de una inferencia estadística | T3.2.R2 · Aplicación con el saber: Revise el alcance de una conclusión | `unidades/04-S3/T3.2.R2.html` *(pendiente)* |
| S3 · Interpretación: ¿es un hallazgo, un error o un sesgo? | Subtema 3.2 · Límites de una inferencia estadística | T3.2.V · Evaluación del saber: ¿La conclusión excede los datos? | `unidades/04-S3/T3.2.V.html` *(pendiente)* |
| S3 · Interpretación: ¿es un hallazgo, un error o un sesgo? | Subtema 3.3 · Límites de la interpretación con IA | T3.3.R1 · Encuentro con el saber: ¿Qué puede saber un modelo sobre el estudio? | `unidades/04-S3/T3.3.R1.html` *(pendiente)* |
| S3 · Interpretación: ¿es un hallazgo, un error o un sesgo? | Subtema 3.3 · Límites de la interpretación con IA | T3.3.R2 · Aplicación con el saber: Distinga la inferencia del dato | `unidades/04-S3/T3.3.R2.html` *(pendiente)* |
| S3 · Interpretación: ¿es un hallazgo, un error o un sesgo? | Subtema 3.3 · Límites de la interpretación con IA | T3.3.V · Evaluación del saber: ¿Qué afirmación requiere juicio investigador? | `unidades/04-S3/T3.3.V.html` *(pendiente)* |
| S4 · Reproducibilidad: ¿cómo documentar las decisiones? | Presentación | T4.P · Antes de comenzar | `unidades/05-S4/T4.P.html` |
| S4 · Reproducibilidad: ¿cómo documentar las decisiones? | Subtema 4.1 · Reproducir un análisis | T4.1.R1 · Encuentro con el saber: ¿Qué necesita otra persona para repetir el análisis? | `unidades/05-S4/T4.1.R1.html` *(pendiente)* |
| S4 · Reproducibilidad: ¿cómo documentar las decisiones? | Subtema 4.1 · Reproducir un análisis | T4.1.R2 · Aplicación con el saber: Reconstruya el análisis desde el registro | `unidades/05-S4/T4.1.R2.html` *(pendiente)* |
| S4 · Reproducibilidad: ¿cómo documentar las decisiones? | Subtema 4.1 · Reproducir un análisis | T4.1.V · Evaluación del saber: ¿Podría reproducirse este resultado? | `unidades/05-S4/T4.1.V.html` *(pendiente)* |
| S4 · Reproducibilidad: ¿cómo documentar las decisiones? | Subtema 4.2 · Expediente del uso de IA | T4.2.R1 · Encuentro con el saber: ¿Cómo dejar constancia del aporte de la IA? | `unidades/05-S4/T4.2.R1.html` *(pendiente)* |
| S4 · Reproducibilidad: ¿cómo documentar las decisiones? | Subtema 4.2 · Expediente del uso de IA | T4.2.R2 · Aplicación con el saber: Documente dónde intervino la IA | `unidades/05-S4/T4.2.R2.html` *(pendiente)* |
| S4 · Reproducibilidad: ¿cómo documentar las decisiones? | Subtema 4.2 · Expediente del uso de IA | T4.2.V · Evaluación del saber: ¿Qué falta en el expediente? | `unidades/05-S4/T4.2.V.html` *(pendiente)* |

## 3. Comprobar

Abre cada unidad en la vista previa del LMS: el encabezado, el texto y, en las unidades con recurso, el recurso abierto
directamente (no la portada del curso). Si un recurso se ve vacío, revisa que la unidad tenga el paquete SCORM subido y publicado.
Si la plataforma no muestra un cambio en el esquema lateral, recarga la página: el LMS guarda la estructura en caché unos minutos.

Las unidades marcadas *pendiente* reservan el lugar de contenido que aún no existe; pueden crearse vacías o dejarse para después.
