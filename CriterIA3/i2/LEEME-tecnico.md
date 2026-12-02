# Investigación · Nodo I2 · Carga en Open edX

Esta carpeta organiza el nodo **Método, datos y análisis con IA** con la estructura de Open edX:
**Sección → Subsección → Unidad**. Ábrela en el navegador con `index.html` para ver la simulación.

> El material va **sin cifrar**. Comparte esta carpeta solo con el equipo del curso y no la subas a GitHub.

## 1. Subir los archivos

En Studio, **Contenido → Archivos** (*Files & Uploads*), sube todo lo que hay en `archivos/`:

| Archivo | Uso | Tamaño |
| --- | --- | --- |
| `visor-i2.html` | Recursos interactivos y películas. Cada unidad abre uno con `?recurso=rXX`. | 1,0 MB |
| `ancizar-sans.woff` | Fuente Ancizar Sans del sistema de diseño CriterIA V1.4; la usan todas las unidades. | 0,1 MB |

Si Studio rechaza algún archivo por tamaño (`visor-i2.html` pesa 1,0 MB), el administrador debe ampliar el tamaño máximo de archivo del curso.

## 2. Crear la estructura y pegar las unidades

Para cada fila de la tabla: crea la sección, la subsección y la unidad con ese nombre. En la unidad agrega
**Componente → Texto (HTML)**, abre el **editor HTML** (no el visual) y pega el contenido completo del archivo indicado.
Las rutas `/static/…` apuntan a los archivos del paso 1; Studio las convierte solas.

Cada sección de tema tiene una subsección **Presentación** y una subsección por subtema. Dentro de cada subtema, las unidades van en orden:
Encuentro con el saber, Reflexión con el saber y Evaluación. Deja las subsecciones **sin calificar**: las actividades interactivas
no envían nota a la plataforma; para que cuenten, hay que cargarlas como paquete SCORM o reemplazarlas por problemas de Studio.

| Sección | Subsección | Unidad | Archivo |
| --- | --- | --- | --- |
| Bienvenida | Bienvenida a Método, datos y análisis con IA | B1.1 · ¿Cómo recorrer este nodo? | `unidades/01-B/B1.1.html` |
| Bienvenida | Bienvenida a Método, datos y análisis con IA | B1.2 · Conocimientos previos | `unidades/01-B/B1.2.html` |
| S1 · La IA en el diseño metodológico: alcances y riesgos | Presentación | T1.P · Presentación Sección 1 | `unidades/02-S1/T1.P.html` |
| S1 · La IA en el diseño metodológico: alcances y riesgos | Subtema 1.1 · De la pregunta al plan de análisis | T1.1.E · Encuentro con el saber | `unidades/02-S1/T1.1.E.html` |
| S1 · La IA en el diseño metodológico: alcances y riesgos | Subtema 1.1 · De la pregunta al plan de análisis | T1.1.R1 · Reflexión con el saber: La cadena de cuatro eslabones | `unidades/02-S1/T1.1.R1.html` |
| S1 · La IA en el diseño metodológico: alcances y riesgos | Subtema 1.1 · De la pregunta al plan de análisis | T1.1.R2 · Reflexión con el saber: ¿Tu método responde tu pregunta? | `unidades/02-S1/T1.1.R2.html` |
| S1 · La IA en el diseño metodológico: alcances y riesgos | Subtema 1.1 · De la pregunta al plan de análisis | T1.1.V · Evaluación: Encuentra el eslabón roto | `unidades/02-S1/T1.1.V.html` |
| S1 · La IA en el diseño metodológico: alcances y riesgos | Subtema 1.2 · Lo que la IA aporta y lo que arriesga en el diseño | T1.2.E · Encuentro con el saber | `unidades/02-S1/T1.2.E.html` |
| S1 · La IA en el diseño metodológico: alcances y riesgos | Subtema 1.2 · Lo que la IA aporta y lo que arriesga en el diseño | T1.2.R1 · Reflexión con el saber: Comparador de diseños | `unidades/02-S1/T1.2.R1.html` |
| S1 · La IA en el diseño metodológico: alcances y riesgos | Subtema 1.2 · Lo que la IA aporta y lo que arriesga en el diseño | T1.2.R2 · Reflexión con el saber: recursos por incorporar | `unidades/02-S1/T1.2.R2.html` *(pendiente)* |
| S1 · La IA en el diseño metodológico: alcances y riesgos | Subtema 1.2 · Lo que la IA aporta y lo que arriesga en el diseño | T1.2.V · Evaluación: actividad por incorporar | `unidades/02-S1/T1.2.V.html` *(pendiente)* |
| S1 · La IA en el diseño metodológico: alcances y riesgos | Subtema 1.3 · Tareas delegables y protocolo breve | T1.3.E · Encuentro con el saber | `unidades/02-S1/T1.3.E.html` |
| S1 · La IA en el diseño metodológico: alcances y riesgos | Subtema 1.3 · Tareas delegables y protocolo breve | T1.3.R1 · Reflexión con el saber: recursos por incorporar | `unidades/02-S1/T1.3.R1.html` *(pendiente)* |
| S1 · La IA en el diseño metodológico: alcances y riesgos | Subtema 1.3 · Tareas delegables y protocolo breve | T1.3.V · Evaluación: actividad por incorporar | `unidades/02-S1/T1.3.V.html` *(pendiente)* |
| S2 · Análisis de datos asistido: cuantitativo y cualitativo | Presentación | T2.P · Presentación Sección 2 | `unidades/03-S2/T2.P.html` |
| S2 · Análisis de datos asistido: cuantitativo y cualitativo | Subtema 2.1 · Antes de analizar: preparar y cuidar el material | T2.1.E · Encuentro con el saber | `unidades/03-S2/T2.1.E.html` |
| S2 · Análisis de datos asistido: cuantitativo y cualitativo | Subtema 2.1 · Antes de analizar: preparar y cuidar el material | T2.1.R1 · Reflexión con el saber: recursos por incorporar | `unidades/03-S2/T2.1.R1.html` *(pendiente)* |
| S2 · Análisis de datos asistido: cuantitativo y cualitativo | Subtema 2.1 · Antes de analizar: preparar y cuidar el material | T2.1.V · Evaluación: actividad por incorporar | `unidades/03-S2/T2.1.V.html` *(pendiente)* |
| S2 · Análisis de datos asistido: cuantitativo y cualitativo | Subtema 2.2 · Flujo verificable: consigna, ejecución y comprobación | T2.2.E · Encuentro con el saber | `unidades/03-S2/T2.2.E.html` |
| S2 · Análisis de datos asistido: cuantitativo y cualitativo | Subtema 2.2 · Flujo verificable: consigna, ejecución y comprobación | T2.2.R1 · Reflexión con el saber: recursos por incorporar | `unidades/03-S2/T2.2.R1.html` *(pendiente)* |
| S2 · Análisis de datos asistido: cuantitativo y cualitativo | Subtema 2.2 · Flujo verificable: consigna, ejecución y comprobación | T2.2.V · Evaluación: actividad por incorporar | `unidades/03-S2/T2.2.V.html` *(pendiente)* |
| S2 · Análisis de datos asistido: cuantitativo y cualitativo | Subtema 2.3 · Exploración y análisis cuantitativo | T2.3.E · Encuentro con el saber | `unidades/03-S2/T2.3.E.html` |
| S2 · Análisis de datos asistido: cuantitativo y cualitativo | Subtema 2.3 · Exploración y análisis cuantitativo | T2.3.R1 · Reflexión con el saber: recursos por incorporar | `unidades/03-S2/T2.3.R1.html` *(pendiente)* |
| S2 · Análisis de datos asistido: cuantitativo y cualitativo | Subtema 2.3 · Exploración y análisis cuantitativo | T2.3.V · Evaluación: actividad por incorporar | `unidades/03-S2/T2.3.V.html` *(pendiente)* |
| S2 · Análisis de datos asistido: cuantitativo y cualitativo | Subtema 2.4 · Transcripción y codificación cualitativa | T2.4.E · Encuentro con el saber | `unidades/03-S2/T2.4.E.html` |
| S2 · Análisis de datos asistido: cuantitativo y cualitativo | Subtema 2.4 · Transcripción y codificación cualitativa | T2.4.R1 · Reflexión con el saber: recursos por incorporar | `unidades/03-S2/T2.4.R1.html` *(pendiente)* |
| S2 · Análisis de datos asistido: cuantitativo y cualitativo | Subtema 2.4 · Transcripción y codificación cualitativa | T2.4.V · Evaluación: actividad por incorporar | `unidades/03-S2/T2.4.V.html` *(pendiente)* |
| S3 · Hallazgo, error o sesgo: contraste y límites | Presentación | T3.P · Presentación Sección 3 | `unidades/04-S3/T3.P.html` |
| S3 · Hallazgo, error o sesgo: contraste y límites | Subtema 3.1 · Tres contrastes: fuente, método y disciplina | T3.1.E · Encuentro con el saber | `unidades/04-S3/T3.1.E.html` |
| S3 · Hallazgo, error o sesgo: contraste y límites | Subtema 3.1 · Tres contrastes: fuente, método y disciplina | T3.1.R1 · Reflexión con el saber: recursos por incorporar | `unidades/04-S3/T3.1.R1.html` *(pendiente)* |
| S3 · Hallazgo, error o sesgo: contraste y límites | Subtema 3.1 · Tres contrastes: fuente, método y disciplina | T3.1.V · Evaluación: actividad por incorporar | `unidades/04-S3/T3.1.V.html` *(pendiente)* |
| S3 · Hallazgo, error o sesgo: contraste y límites | Subtema 3.2 · Límites estadísticos: lo que los números permiten afirmar | T3.2.E · Encuentro con el saber | `unidades/04-S3/T3.2.E.html` |
| S3 · Hallazgo, error o sesgo: contraste y límites | Subtema 3.2 · Límites estadísticos: lo que los números permiten afirmar | T3.2.R1 · Reflexión con el saber: recursos por incorporar | `unidades/04-S3/T3.2.R1.html` *(pendiente)* |
| S3 · Hallazgo, error o sesgo: contraste y límites | Subtema 3.2 · Límites estadísticos: lo que los números permiten afirmar | T3.2.V · Evaluación: actividad por incorporar | `unidades/04-S3/T3.2.V.html` *(pendiente)* |
| S3 · Hallazgo, error o sesgo: contraste y límites | Subtema 3.3 · Límites epistemológicos: lo que un modelo puede saber | T3.3.E · Encuentro con el saber | `unidades/04-S3/T3.3.E.html` |
| S3 · Hallazgo, error o sesgo: contraste y límites | Subtema 3.3 · Límites epistemológicos: lo que un modelo puede saber | T3.3.R1 · Reflexión con el saber: recursos por incorporar | `unidades/04-S3/T3.3.R1.html` *(pendiente)* |
| S3 · Hallazgo, error o sesgo: contraste y límites | Subtema 3.3 · Límites epistemológicos: lo que un modelo puede saber | T3.3.V · Evaluación: actividad por incorporar | `unidades/04-S3/T3.3.V.html` *(pendiente)* |
| S4 · Reproducibilidad, trazabilidad y documentación del rol de la IA | Presentación | T4.P · Presentación Sección 4 | `unidades/05-S4/T4.P.html` |
| S4 · Reproducibilidad, trazabilidad y documentación del rol de la IA | Subtema 4.1 · Reproducibilidad y trazabilidad según estándares internacionales | T4.1.E · Encuentro con el saber | `unidades/05-S4/T4.1.E.html` |
| S4 · Reproducibilidad, trazabilidad y documentación del rol de la IA | Subtema 4.1 · Reproducibilidad y trazabilidad según estándares internacionales | T4.1.R1 · Reflexión con el saber: recursos por incorporar | `unidades/05-S4/T4.1.R1.html` *(pendiente)* |
| S4 · Reproducibilidad, trazabilidad y documentación del rol de la IA | Subtema 4.1 · Reproducibilidad y trazabilidad según estándares internacionales | T4.1.V · Evaluación: actividad por incorporar | `unidades/05-S4/T4.1.V.html` *(pendiente)* |
| S4 · Reproducibilidad, trazabilidad y documentación del rol de la IA | Subtema 4.2 · Documentación del rol de la IA en el método: el expediente | T4.2.E · Encuentro con el saber | `unidades/05-S4/T4.2.E.html` |
| S4 · Reproducibilidad, trazabilidad y documentación del rol de la IA | Subtema 4.2 · Documentación del rol de la IA en el método: el expediente | T4.2.R1 · Reflexión con el saber: recursos por incorporar | `unidades/05-S4/T4.2.R1.html` *(pendiente)* |
| S4 · Reproducibilidad, trazabilidad y documentación del rol de la IA | Subtema 4.2 · Documentación del rol de la IA en el método: el expediente | T4.2.V · Evaluación: actividad por incorporar | `unidades/05-S4/T4.2.V.html` *(pendiente)* |

## 3. Comprobar

Abre cada unidad en la vista previa del LMS: el encabezado, el texto y, en las unidades con recurso, el recurso abierto
directamente (no la portada del curso). Si aparece la portada, la plataforma eliminó el parámetro `?recurso=` de la dirección: avisa al equipo.

Las unidades marcadas *pendiente* reservan el lugar de contenido que aún no existe; pueden crearse vacías o dejarse para después.
