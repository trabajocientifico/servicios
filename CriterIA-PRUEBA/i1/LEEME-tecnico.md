# Investigación · Nodo I1 · Carga en Open edX

Esta carpeta organiza el nodo **Formulación de la investigación con IA: del problema a las fuentes** con la estructura de Open edX:
**Sección → Subsección → Unidad**. Ábrela en el navegador con `npm run openedx:simular` (o mediante `index.html` servido localmente) para ver la simulación.

> El material va **sin cifrar**. Comparte esta carpeta solo con el equipo del curso y no la subas a un repositorio público.

## Antes de empezar: paquetes SCORM de los recursos

Open edX entrega los HTML de *Files & Uploads* con `Content-Security-Policy: sandbox`: no ejecutan JavaScript y los
recursos interactivos se verían vacíos. Por eso cada recurso (48 unidades) va en un **componente SCORM**
con su propio paquete. Genéralos después de construir el nodo, desde la raíz del proyecto:

```bash
node proyecto-openedx/construccion/scorm-recursos.mjs i1
```

Los paquetes quedan en `proyecto-openedx/entregables/scorm/recursos-I1` (fuera del sitio público: llevan el material sin cifrar), uno por unidad
(`T1_1_R1.zip`, …) más `paquetes.json` con la lista. Cada uno abre su recurso directamente y pesa pocos MB.
La instancia necesita la [SCORM XBlock](https://github.com/overhangio/openedx-scorm-xblock) y `"scorm"` en
**Configuración avanzada → Lista de módulos avanzados**.

## Carga rápida: importar el curso

1. En Studio, **Herramientas → Exportar** el curso de destino y guarda el `.tar.gz` en `proyecto-openedx/entregables/exports-studio/`.
2. Arma el paquete de importación; conserva la configuración del curso exportado y reemplaza su contenido por este nodo:

```bash
node proyecto-openedx/construccion/olx.mjs i1 "<ruta del curso exportado .tar.gz>"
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
| `I1_Documento_base.pdf` | Documento base del nodo (PDF). | 0,9 MB |
| `I1_Tema1_lectura_conceptual.pdf` | Lectura conceptual del Tema 1 (PDF). | 0,3 MB |
| `I1_Tema2_lectura_conceptual.pdf` | Lectura conceptual del Tema 2 (PDF). | 0,3 MB |
| `I1_Tema3_lectura_conceptual.pdf` | Lectura conceptual del Tema 3 (PDF). | 0,3 MB |
| `I1_Tema4_lectura_conceptual.pdf` | Lectura conceptual del Tema 4 (PDF). | 0,4 MB |
| `I1_Tema5_lectura_conceptual.pdf` | Lectura conceptual del Tema 5 (PDF). | 0,3 MB |

No subas `visor-i1.html` (0,9 MB); `bienvenida-i1.html` (4,7 MB); `tutorial-i1-r31.html` (4,6 MB); `pelicula-i1-formativa.html` (3,7 MB); `pelicula-i1-lampara-alfombra.html` (3,4 MB); `pelicula-i1-riesgos-ind.html` (3,7 MB); `pelicula-i1-homogeneizacion.html` (3,5 MB); `pelicula-i1-flujo-11.html` (4,6 MB); `pelicula-i1-cuando-ia.html` (3,4 MB); `pelicula-i1-atlas-antiguos.html` (3,5 MB); `pelicula-i1-dialogo-abierto.html` (3,6 MB); `pelicula-i1-pier.html` (4,5 MB); `pelicula-i1-bestiario-lectura.html` (3,5 MB); `pelicula-i1-formulacion.html` (5,3 MB); `pelicula-i1-pregunta-brujula.html` (3,3 MB); `pelicula-i1-verbos-observables.html` (3,7 MB) ni `pelicula-i1-justificacion-par.html` (3,6 MB): solo los usa la simulación y ya van dentro de los paquetes SCORM.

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
| Bienvenida | Bienvenida a Formulación de la investigación con IA | B1.1 · Presentación | `unidades/01-B/B1.1.html` + SCORM `B1_1.zip` (alto 720) + cierre `unidades/01-B/B1.1-cierre.html` |
| Bienvenida | Bienvenida a Formulación de la investigación con IA | B1.2 · Así será el recorrido | `unidades/01-B/B1.2.html` + SCORM `B1_2.zip` (alto 720) + cierre `unidades/01-B/B1.2-cierre.html` |
| Bienvenida | Bienvenida a Formulación de la investigación con IA | B1.3 · Conocimientos previos | `unidades/01-B/B1.3.html` + SCORM `B1_3.zip` (alto 720) + cierre `unidades/01-B/B1.3-cierre.html` |
| S1 · La investigación formativa y sus alcances | Presentación | T1.P · Antes de comenzar | `unidades/02-S1/T1.P.html` |
| S1 · La investigación formativa y sus alcances | Subtema 1.1 · ¿Qué es una investigación formativa y cuál es el alcance del nodo? | T1.1.R1 · Encuentro con el saber: A hombros de gigantes: investigar para aprender | `unidades/02-S1/T1.1.R1.html` + SCORM `T1_1_R1.zip` (alto 720) + `unidades/02-S1/T1.1.R1-2.html` + SCORM `T1_1_R1_2.zip` (alto 720) + cierre `unidades/02-S1/T1.1.R1-cierre.html` |
| S1 · La investigación formativa y sus alcances | Subtema 1.1 · ¿Qué es una investigación formativa y cuál es el alcance del nodo? | T1.1.R2 · Aplicación con el saber: ¿Investigación formativa o producción científica? | `unidades/02-S1/T1.1.R2.html` + SCORM `T1_1_R2.zip` (alto 720) + cierre `unidades/02-S1/T1.1.R2-cierre.html` |
| S1 · La investigación formativa y sus alcances | Subtema 1.1 · ¿Qué es una investigación formativa y cuál es el alcance del nodo? | T1.1.V · Evaluación: Comprueba el sentido de la investigación formativa | `unidades/02-S1/T1.1.V.html` + SCORM `T1_1_V.zip` (alto 720) + cierre `unidades/02-S1/T1.1.V-cierre.html` |
| S1 · La investigación formativa y sus alcances | Subtema 1.2 · Por qué importa acompañar el criterio propio con IA | T1.2.R1 · Encuentro con el saber: La lámpara mágica y la alfombra mágica | `unidades/02-S1/T1.2.R1.html` + SCORM `T1_2_R1.zip` (alto 720) + `unidades/02-S1/T1.2.R1-2.html` + SCORM `T1_2_R1_2.zip` (alto 720) + cierre `unidades/02-S1/T1.2.R1-cierre.html` |
| S1 · La investigación formativa y sus alcances | Subtema 1.2 · Por qué importa acompañar el criterio propio con IA | T1.2.R2 · Aplicación con el saber: Mapa de decisiones docentes en el aula | `unidades/02-S1/T1.2.R2.html` + SCORM `T1_2_R2.zip` (alto 720) + cierre `unidades/02-S1/T1.2.R2-cierre.html` |
| S1 · La investigación formativa y sus alcances | Subtema 1.2 · Por qué importa acompañar el criterio propio con IA | T1.2.V · Evaluación: ¿Acompaña el proceso o sustituye el criterio? | `unidades/02-S1/T1.2.V.html` + SCORM `T1_2_V.zip` (alto 720) + cierre `unidades/02-S1/T1.2.V-cierre.html` |
| S2 · Riesgos de la IA en la formulación de una investigación | Presentación | T2.P · Antes de comenzar | `unidades/03-S2/T2.P.html` |
| S2 · Riesgos de la IA en la formulación de una investigación | Subtema 2.1 · Riesgos individuales: ética, alucinaciones y descarga cognitiva | T2.1.R1 · Encuentro con el saber: Cuando la lámpara deslumbra: alucinaciones y descarga cognitiva | `unidades/03-S2/T2.1.R1.html` + SCORM `T2_1_R1.zip` (alto 720) + `unidades/03-S2/T2.1.R1-2.html` + SCORM `T2_1_R1_2.zip` (alto 720) + cierre `unidades/03-S2/T2.1.R1-cierre.html` |
| S2 · Riesgos de la IA en la formulación de una investigación | Subtema 2.1 · Riesgos individuales: ética, alucinaciones y descarga cognitiva | T2.1.R2 · Aplicación con el saber: Laboratorio de señales de alerta individuales | `unidades/03-S2/T2.1.R2.html` + SCORM `T2_1_R2.zip` (alto 720) + cierre `unidades/03-S2/T2.1.R2-cierre.html` |
| S2 · Riesgos de la IA en la formulación de una investigación | Subtema 2.1 · Riesgos individuales: ética, alucinaciones y descarga cognitiva | T2.1.V · Evaluación: Diagnóstico de riesgos individuales | `unidades/03-S2/T2.1.V.html` + SCORM `T2_1_V.zip` (alto 720) + cierre `unidades/03-S2/T2.1.V-cierre.html` |
| S2 · Riesgos de la IA en la formulación de una investigación | Subtema 2.2 · Riesgos socioculturales: homogeneización cultural y lingüística | T2.2.R1 · Encuentro con el saber: El mismo mapa para todos: homogeneización epistémica | `unidades/03-S2/T2.2.R1.html` + SCORM `T2_2_R1.zip` (alto 720) + `unidades/03-S2/T2.2.R1-2.html` + SCORM `T2_2_R1_2.zip` (alto 720) + cierre `unidades/03-S2/T2.2.R1-cierre.html` |
| S2 · Riesgos de la IA en la formulación de una investigación | Subtema 2.2 · Riesgos socioculturales: homogeneización cultural y lingüística | T2.2.R2 · Aplicación con el saber: Auditoría de homogeneización y diversidad | `unidades/03-S2/T2.2.R2.html` + SCORM `T2_2_R2.zip` (alto 720) + cierre `unidades/03-S2/T2.2.R2-cierre.html` |
| S2 · Riesgos de la IA en la formulación de una investigación | Subtema 2.2 · Riesgos socioculturales: homogeneización cultural y lingüística | T2.2.V · Evaluación: Protege la diversidad de preguntas y saberes | `unidades/03-S2/T2.2.V.html` + SCORM `T2_2_V.zip` (alto 720) + cierre `unidades/03-S2/T2.2.V-cierre.html` |
| S3 · Ruta de trabajo Humano-IA para formular una investigación | Presentación | T3.P · Antes de comenzar | `unidades/04-S3/T3.P.html` |
| S3 · Ruta de trabajo Humano-IA para formular una investigación | Subtema 3.1 · El flujo de trabajo Humano-IA en once pasos ([H] e [IA-H]) | T3.1.R1 · Encuentro con el saber: La ruta de ascenso: flujo Humano-IA en once pasos | `unidades/04-S3/T3.1.R1.html` + SCORM `T3_1_R1.zip` (alto 720) + `unidades/04-S3/T3.1.R1-2.html` + SCORM `T3_1_R1_2.zip` (alto 720) + cierre `unidades/04-S3/T3.1.R1-cierre.html` |
| S3 · Ruta de trabajo Humano-IA para formular una investigación | Subtema 3.1 · El flujo de trabajo Humano-IA en once pasos ([H] e [IA-H]) | T3.1.R2 · Aplicación con el saber: ¿Quién o qué realiza la acción? | `unidades/04-S3/T3.1.R2.html` + SCORM `T3_1_R2.zip` (alto 720) + cierre `unidades/04-S3/T3.1.R2-cierre.html` |
| S3 · Ruta de trabajo Humano-IA para formular una investigación | Subtema 3.1 · El flujo de trabajo Humano-IA en once pasos ([H] e [IA-H]) | T3.1.V · Evaluación: Comprueba el reparto de funciones en el flujo | `unidades/04-S3/T3.1.V.html` + SCORM `T3_1_V.zip` (alto 720) + cierre `unidades/04-S3/T3.1.V-cierre.html` |
| S3 · Ruta de trabajo Humano-IA para formular una investigación | Subtema 3.2 · Criterios para decidir cuándo usar o no usar la IA | T3.2.R1 · Encuentro con el saber: ¿Enciendo la lámpara o sigo a pie? | `unidades/04-S3/T3.2.R1.html` + SCORM `T3_2_R1.zip` (alto 720) + `unidades/04-S3/T3.2.R1-2.html` + SCORM `T3_2_R1_2.zip` (alto 720) + cierre `unidades/04-S3/T3.2.R1-cierre.html` |
| S3 · Ruta de trabajo Humano-IA para formular una investigación | Subtema 3.2 · Criterios para decidir cuándo usar o no usar la IA | T3.2.R2 · Aplicación con el saber: Formato de planeación y bitácora metacognitiva | `unidades/04-S3/T3.2.R2.html` + SCORM `T3_2_R2.zip` (alto 720) + cierre `unidades/04-S3/T3.2.R2-cierre.html` |
| S3 · Ruta de trabajo Humano-IA para formular una investigación | Subtema 3.2 · Criterios para decidir cuándo usar o no usar la IA | T3.2.V · Evaluación: ¿Usar o no usar IA en esta decisión? | `unidades/04-S3/T3.2.V.html` + SCORM `T3_2_V.zip` (alto 720) + cierre `unidades/04-S3/T3.2.V-cierre.html` |
| S4 · La revisión de literatura y verificación de fuentes | Presentación | T4.P · Antes de comenzar | `unidades/05-S4/T4.P.html` |
| S4 · La revisión de literatura y verificación de fuentes | Subtema 4.1 · Pasos 1 y 2: Escoger un tema amplio y construir el mapa de vocabulario | T4.1.R1 · Encuentro con el saber: Los atlas antiguos antes de encender la lámpara | `unidades/05-S4/T4.1.R1.html` + SCORM `T4_1_R1.zip` (alto 720) + `unidades/05-S4/T4.1.R1-2.html` + SCORM `T4_1_R1_2.zip` (alto 720) + cierre `unidades/05-S4/T4.1.R1-cierre.html` |
| S4 · La revisión de literatura y verificación de fuentes | Subtema 4.1 · Pasos 1 y 2: Escoger un tema amplio y construir el mapa de vocabulario | T4.1.R2 · Aplicación con el saber: ¿Cómo construir el mapa de vocabulario? | `unidades/05-S4/T4.1.R2.html` + SCORM `T4_1_R2.zip` (alto 720) + cierre `unidades/05-S4/T4.1.R2-cierre.html` |
| S4 · La revisión de literatura y verificación de fuentes | Subtema 4.1 · Pasos 1 y 2: Escoger un tema amplio y construir el mapa de vocabulario | T4.1.V · Evaluación: Reconoce el punto de partida adecuado | `unidades/05-S4/T4.1.V.html` + SCORM `T4_1_V.zip` (alto 720) + cierre `unidades/05-S4/T4.1.V-cierre.html` |
| S4 · La revisión de literatura y verificación de fuentes | Subtema 4.2 · Paso 3: Conversar con el chatbot mediante preguntas dialógicas | T4.2.R1 · Encuentro con el saber: Preguntar, no ordenar: diálogo de lo universal a lo específico | `unidades/05-S4/T4.2.R1.html` + SCORM `T4_2_R1.zip` (alto 720) + `unidades/05-S4/T4.2.R1-2.html` + SCORM `T4_2_R1_2.zip` (alto 720) + cierre `unidades/05-S4/T4.2.R1-cierre.html` |
| S4 · La revisión de literatura y verificación de fuentes | Subtema 4.2 · Paso 3: Conversar con el chatbot mediante preguntas dialógicas | T4.2.R2 · Aplicación con el saber: ¿Cómo hacer preguntas adecuadas? | `unidades/05-S4/T4.2.R2.html` + SCORM `T4_2_R2.zip` (alto 720) + cierre `unidades/05-S4/T4.2.R2-cierre.html` |
| S4 · La revisión de literatura y verificación de fuentes | Subtema 4.2 · Paso 3: Conversar con el chatbot mediante preguntas dialógicas | T4.2.V · Evaluación: Calibra tus preguntas y el nivel de esfuerzo | `unidades/05-S4/T4.2.V.html` + SCORM `T4_2_V.zip` (alto 720) + cierre `unidades/05-S4/T4.2.V-cierre.html` |
| S4 · La revisión de literatura y verificación de fuentes | Subtema 4.3 · Paso 4: Ecuaciones booleanas y verificación con el método PIER | T4.3.R1 · Encuentro con el saber: Operadores booleanos y método PIER en acción | `unidades/05-S4/T4.3.R1.html` + SCORM `T4_3_R1.zip` (alto 720) + `unidades/05-S4/T4.3.R1-2.html` + SCORM `T4_3_R1_2.zip` (alto 720) + cierre `unidades/05-S4/T4.3.R1-cierre.html` |
| S4 · La revisión de literatura y verificación de fuentes | Subtema 4.3 · Paso 4: Ecuaciones booleanas y verificación con el método PIER | T4.3.R2 · Aplicación con el saber: Ecuaciones de búsqueda y verificación con PIER | `unidades/05-S4/T4.3.R2.html` + SCORM `T4_3_R2.zip` (alto 720) + cierre `unidades/05-S4/T4.3.R2-cierre.html` |
| S4 · La revisión de literatura y verificación de fuentes | Subtema 4.3 · Paso 4: Ecuaciones booleanas y verificación con el método PIER | T4.3.V · Evaluación: Aplica operadores booleanos y lectura lateral PIER | `unidades/05-S4/T4.3.V.html` + SCORM `T4_3_V.zip` (alto 720) + cierre `unidades/05-S4/T4.3.V-cierre.html` |
| S4 · La revisión de literatura y verificación de fuentes | Subtema 4.4 · Paso 5: Seleccionar y leer críticamente por niveles | T4.4.R1 · Encuentro con el saber: El bestiario de campo: lectura crítica por niveles | `unidades/05-S4/T4.4.R1.html` + SCORM `T4_4_R1.zip` (alto 720) + `unidades/05-S4/T4.4.R1-2.html` + SCORM `T4_4_R1_2.zip` (alto 720) + cierre `unidades/05-S4/T4.4.R1-cierre.html` |
| S4 · La revisión de literatura y verificación de fuentes | Subtema 4.4 · Paso 5: Seleccionar y leer críticamente por niveles | T4.4.R2 · Aplicación con el saber: ¿Cómo leer por niveles? | `unidades/05-S4/T4.4.R2.html` + SCORM `T4_4_R2.zip` (alto 720) + cierre `unidades/05-S4/T4.4.R2-cierre.html` |
| S4 · La revisión de literatura y verificación de fuentes | Subtema 4.4 · Paso 5: Seleccionar y leer críticamente por niveles | T4.4.V · Evaluación: Decide qué leer a fondo y qué registrar | `unidades/05-S4/T4.4.V.html` + SCORM `T4_4_V.zip` (alto 720) + cierre `unidades/05-S4/T4.4.V-cierre.html` |
| S4 · La revisión de literatura y verificación de fuentes | Subtema 4.5 · Pasos 6 y 7: Mapeo visual, test FiPPTiS y Gemini Notebook | T4.5.R1 · Encuentro con el saber: Mapeo visual, test FiPPTiS y Gemini Notebook | `unidades/05-S4/T4.5.R1.html` + SCORM `T4_5_R1.zip` (alto 720) + cierre `unidades/05-S4/T4.5.R1-cierre.html` |
| S4 · La revisión de literatura y verificación de fuentes | Subtema 4.5 · Pasos 6 y 7: Mapeo visual, test FiPPTiS y Gemini Notebook | T4.5.R2 · Aplicación con el saber: ¿Cómo buscar rigurosamente fuentes? | `unidades/05-S4/T4.5.R2.html` + SCORM `T4_5_R2.zip` (alto 720) + cierre `unidades/05-S4/T4.5.R2-cierre.html` |
| S4 · La revisión de literatura y verificación de fuentes | Subtema 4.5 · Pasos 6 y 7: Mapeo visual, test FiPPTiS y Gemini Notebook | T4.5.V · Evaluación: Evalúa herramientas con FiPPTiS y uso de Notebook | `unidades/05-S4/T4.5.V.html` + SCORM `T4_5_V.zip` (alto 720) + cierre `unidades/05-S4/T4.5.V-cierre.html` |
| S5 · Formular y revisar problema, pregunta, objetivos y justificación | Presentación | T5.P · Antes de comenzar | `unidades/06-S5/T5.P.html` |
| S5 · Formular y revisar problema, pregunta, objetivos y justificación | Subtema 5.1 · Paso 8 (parte 1): Delimitar el problema de investigación | T5.1.R1 · Encuentro con el saber: Desde los hombros: los 5 elementos y 4 rasgos del problema | `unidades/06-S5/T5.1.R1.html` + SCORM `T5_1_R1.zip` (alto 720) + `unidades/06-S5/T5.1.R1-2.html` + SCORM `T5_1_R1_2.zip` (alto 720) + cierre `unidades/06-S5/T5.1.R1-cierre.html` |
| S5 · Formular y revisar problema, pregunta, objetivos y justificación | Subtema 5.1 · Paso 8 (parte 1): Delimitar el problema de investigación | T5.1.R2 · Aplicación con el saber: ¿Cómo delimitar el problema de investigación? | `unidades/06-S5/T5.1.R2.html` + SCORM `T5_1_R2.zip` (alto 720) + cierre `unidades/06-S5/T5.1.R2-cierre.html` |
| S5 · Formular y revisar problema, pregunta, objetivos y justificación | Subtema 5.1 · Paso 8 (parte 1): Delimitar el problema de investigación | T5.1.V · Evaluación: Comprueba la delimitación del problema | `unidades/06-S5/T5.1.V.html` + SCORM `T5_1_V.zip` (alto 720) + cierre `unidades/06-S5/T5.1.V-cierre.html` |
| S5 · Formular y revisar problema, pregunta, objetivos y justificación | Subtema 5.2 · Paso 8 (parte 2): Formular la pregunta de investigación | T5.2.R1 · Encuentro con el saber: La pregunta como brújula de toda la investigación | `unidades/06-S5/T5.2.R1.html` + SCORM `T5_2_R1.zip` (alto 720) + `unidades/06-S5/T5.2.R1-2.html` + SCORM `T5_2_R1_2.zip` (alto 720) + cierre `unidades/06-S5/T5.2.R1-cierre.html` |
| S5 · Formular y revisar problema, pregunta, objetivos y justificación | Subtema 5.2 · Paso 8 (parte 2): Formular la pregunta de investigación | T5.2.R2 · Aplicación con el saber: ¿Cómo formular la pregunta de investigación? | `unidades/06-S5/T5.2.R2.html` + SCORM `T5_2_R2.zip` (alto 720) + cierre `unidades/06-S5/T5.2.R2-cierre.html` |
| S5 · Formular y revisar problema, pregunta, objetivos y justificación | Subtema 5.2 · Paso 8 (parte 2): Formular la pregunta de investigación | T5.2.V · Evaluación: Audita preguntas de investigación | `unidades/06-S5/T5.2.V.html` + SCORM `T5_2_V.zip` (alto 720) + cierre `unidades/06-S5/T5.2.V-cierre.html` |
| S5 · Formular y revisar problema, pregunta, objetivos y justificación | Subtema 5.3 · Paso 9: Formular objetivos verificables | T5.3.R1 · Encuentro con el saber: Verbos observables: del objetivo general a los específicos | `unidades/06-S5/T5.3.R1.html` + SCORM `T5_3_R1.zip` (alto 720) + `unidades/06-S5/T5.3.R1-2.html` + SCORM `T5_3_R1_2.zip` (alto 720) + cierre `unidades/06-S5/T5.3.R1-cierre.html` |
| S5 · Formular y revisar problema, pregunta, objetivos y justificación | Subtema 5.3 · Paso 9: Formular objetivos verificables | T5.3.R2 · Aplicación con el saber: ¿Cómo formular objetivos verificables? | `unidades/06-S5/T5.3.R2.html` + SCORM `T5_3_R2.zip` (alto 720) + cierre `unidades/06-S5/T5.3.R2-cierre.html` |
| S5 · Formular y revisar problema, pregunta, objetivos y justificación | Subtema 5.3 · Paso 9: Formular objetivos verificables | T5.3.V · Evaluación: Alinea pregunta, objetivo general y específicos | `unidades/06-S5/T5.3.V.html` + SCORM `T5_3_V.zip` (alto 720) + cierre `unidades/06-S5/T5.3.V-cierre.html` |
| S5 · Formular y revisar problema, pregunta, objetivos y justificación | Subtema 5.4 · Pasos 10 y 11: Justificación, par evaluador y cierre del nodo | T5.4.R1 · Encuentro con el saber: Justificar por qué importa y dialogar con un par evaluador | `unidades/06-S5/T5.4.R1.html` + SCORM `T5_4_R1.zip` (alto 720) + `unidades/06-S5/T5.4.R1-2.html` + SCORM `T5_4_R1_2.zip` (alto 720) + cierre `unidades/06-S5/T5.4.R1-cierre.html` |
| S5 · Formular y revisar problema, pregunta, objetivos y justificación | Subtema 5.4 · Pasos 10 y 11: Justificación, par evaluador y cierre del nodo | T5.4.R2 · Aplicación con el saber: ¿Cómo formular la justificación? | `unidades/06-S5/T5.4.R2.html` + SCORM `T5_4_R2.zip` (alto 720) + cierre `unidades/06-S5/T5.4.R2-cierre.html` |
| S5 · Formular y revisar problema, pregunta, objetivos y justificación | Subtema 5.4 · Pasos 10 y 11: Justificación, par evaluador y cierre del nodo | T5.4.V · Evaluación: ¿Qué se aprendió en el nodo? (Evaluación final) | `unidades/06-S5/T5.4.V.html` + SCORM `T5_4_V.zip` (alto 720) + cierre `unidades/06-S5/T5.4.V-cierre.html` |

## 3. Comprobar

Abre cada unidad en la vista previa del LMS: el encabezado, el texto y, en las unidades con recurso, el recurso abierto
directamente (no la portada del curso). Si un recurso se ve vacío, revisa que la unidad tenga el paquete SCORM subido y publicado.
Si la plataforma no muestra un cambio en el esquema lateral, recarga la página: el LMS guarda la estructura en caché unos minutos.

Las unidades marcadas *pendiente* reservan el lugar de contenido que aún no existe; pueden crearse vacías o dejarse para después.
