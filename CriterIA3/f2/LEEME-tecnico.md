# Fundamentos · Nodo F2 · Carga en Open edX

Esta carpeta organiza el nodo **Sistemas que aprenden: una mirada por dentro de la IA** con la estructura de Open edX:
**Sección → Subsección → Unidad**. Ábrela en el navegador con `index.html` para ver la simulación.

> El material va **sin cifrar**. Comparte esta carpeta solo con el equipo del curso y no la subas a GitHub.

## 1. Subir los archivos

En Studio, **Contenido → Archivos** (*Files & Uploads*), sube todo lo que hay en `archivos/`:

| Archivo | Uso | Tamaño |
| --- | --- | --- |
| `visor-f2.html` | Recursos interactivos y películas. Cada unidad abre uno con `?recurso=rXX`. | 19,4 MB |
| `ancizar-sans.woff` | Fuente Ancizar Sans del sistema de diseño CriterIA V1.4; la usan todas las unidades. | 0,1 MB |
| `bienvenida-f2.html` | Animación de bienvenida (unidad «Comencemos»). | 4,7 MB |
| `F2_Documento_base.pdf` | Documento base del nodo (PDF). | 1,4 MB |
| `F2_Tema1_lectura_conceptual.pdf` | Lectura conceptual del Tema 1 (PDF). | 0,9 MB |
| `F2_Tema2_lectura_conceptual.pdf` | Lectura conceptual del Tema 2 (PDF). | 1,1 MB |
| `F2_Tema3_lectura_conceptual.pdf` | Lectura conceptual del Tema 3 (PDF). | 1,0 MB |
| `F2_Tema4_lectura_conceptual.pdf` | Lectura conceptual del Tema 4 (PDF). | 0,9 MB |

Si Studio rechaza algún archivo por tamaño (`visor-f2.html` pesa 19,4 MB), el administrador debe ampliar el tamaño máximo de archivo del curso.

## 2. Crear la estructura y pegar las unidades

Para cada fila de la tabla: crea la sección, la subsección y la unidad con ese nombre. En la unidad agrega
**Componente → Texto (HTML)**, abre el **editor HTML** (no el visual) y pega el contenido completo del archivo indicado.
Las rutas `/static/…` apuntan a los archivos del paso 1; Studio las convierte solas.

En la unidad **B1.3** agrega además **Problema → Opción múltiple**, cambia al **editor avanzado/Markdown** y pega el archivo `-problema.txt`.
Después del problema agrega otro **Texto (HTML)** con el archivo `-cierre.html`: es el bloque de avance de la unidad.
Deja la subsección *Bienvenida a Sistemas que aprenden* **sin calificar**.

Cada sección de tema tiene una subsección **Presentación** y una subsección por subtema. Dentro de cada subtema, las unidades van en orden:
Encuentro con el saber, Reflexión con el saber y Evaluación. Deja las subsecciones **sin calificar**: las actividades interactivas
no envían nota a la plataforma; para que cuenten, hay que cargarlas como paquete SCORM o reemplazarlas por problemas de Studio.

| Sección | Subsección | Unidad | Archivo |
| --- | --- | --- | --- |
| Bienvenida | Bienvenida a Sistemas que aprenden | B1.1 · Comencemos | `unidades/01-B/B1.1.html` |
| Bienvenida | Bienvenida a Sistemas que aprenden | B1.2 · ¿Cómo recorrer este nodo? | `unidades/01-B/B1.2.html` |
| Bienvenida | Bienvenida a Sistemas que aprenden | B1.3 · Conocimientos previos | `unidades/01-B/B1.3.html` + problema `unidades/01-B/B1.3-problema.txt` + cierre `unidades/01-B/B1.3-cierre.html` |
| S1 · Sistemas de IA: ¿Qué hacen y en qué se diferencian? | Presentación | T1.P · Presentación Sección 1 | `unidades/02-S1/T1.P.html` |
| S1 · Sistemas de IA: ¿Qué hacen y en qué se diferencian? | Subtema 1.1 · Herramienta, sistema y modelo | T1.1.E · Encuentro con el saber | `unidades/02-S1/T1.1.E.html` |
| S1 · Sistemas de IA: ¿Qué hacen y en qué se diferencian? | Subtema 1.1 · Herramienta, sistema y modelo | T1.1.R1 · Reflexión con el saber: Herramienta, sistema y modelo | `unidades/02-S1/T1.1.R1.html` |
| S1 · Sistemas de IA: ¿Qué hacen y en qué se diferencian? | Subtema 1.1 · Herramienta, sistema y modelo | T1.1.R2 · Reflexión con el saber: Del modelo a la experiencia | `unidades/02-S1/T1.1.R2.html` |
| S1 · Sistemas de IA: ¿Qué hacen y en qué se diferencian? | Subtema 1.1 · Herramienta, sistema y modelo | T1.1.V · Evaluación: ¿Qué estoy usando realmente? | `unidades/02-S1/T1.1.V.html` |
| S1 · Sistemas de IA: ¿Qué hacen y en qué se diferencian? | Subtema 1.2 · Enfoque simbólico (basado en reglas) y Enfoque basado en datos (aprendizaje automático) | T1.2.E · Encuentro con el saber | `unidades/02-S1/T1.2.E.html` |
| S1 · Sistemas de IA: ¿Qué hacen y en qué se diferencian? | Subtema 1.2 · Enfoque simbólico (basado en reglas) y Enfoque basado en datos (aprendizaje automático) | T1.2.R1 · Reflexión con el saber: ¿Reglas o aprendizaje? | `unidades/02-S1/T1.2.R1.html` |
| S1 · Sistemas de IA: ¿Qué hacen y en qué se diferencian? | Subtema 1.2 · Enfoque simbólico (basado en reglas) y Enfoque basado en datos (aprendizaje automático) | T1.2.R2 · Reflexión con el saber: Dos filtros, la misma bandeja | `unidades/02-S1/T1.2.R2.html` |
| S1 · Sistemas de IA: ¿Qué hacen y en qué se diferencian? | Subtema 1.2 · Enfoque simbólico (basado en reglas) y Enfoque basado en datos (aprendizaje automático) | T1.2.V · Evaluación: ¿Regla, ejemplos o ambos? | `unidades/02-S1/T1.2.V.html` |
| S1 · Sistemas de IA: ¿Qué hacen y en qué se diferencian? | Subtema 1.3 · Predecir o clasificar, recomendar y generar | T1.3.E · Encuentro con el saber | `unidades/02-S1/T1.3.E.html` |
| S1 · Sistemas de IA: ¿Qué hacen y en qué se diferencian? | Subtema 1.3 · Predecir o clasificar, recomendar y generar | T1.3.R1 · Reflexión con el saber: Cuatro resultados de la IA | `unidades/02-S1/T1.3.R1.html` |
| S1 · Sistemas de IA: ¿Qué hacen y en qué se diferencian? | Subtema 1.3 · Predecir o clasificar, recomendar y generar | T1.3.R2 · Reflexión con el saber: ¿Qué forma tiene el resultado? | `unidades/02-S1/T1.3.R2.html` |
| S1 · Sistemas de IA: ¿Qué hacen y en qué se diferencian? | Subtema 1.3 · Predecir o clasificar, recomendar y generar | T1.3.V · Evaluación: ¿Qué salida esperas? | `unidades/02-S1/T1.3.V.html` |
| S2 · ¿Cómo aprende un sistema: del dato al resultado? | Presentación | T2.P · Presentación Sección 2 | `unidades/03-S2/T2.P.html` |
| S2 · ¿Cómo aprende un sistema: del dato al resultado? | Subtema 2.1 · El ciclo de vida de un modelo: datos, entrenamiento, evaluación y despliegue | T2.1.E · Encuentro con el saber | `unidades/03-S2/T2.1.E.html` |
| S2 · ¿Cómo aprende un sistema: del dato al resultado? | Subtema 2.1 · El ciclo de vida de un modelo: datos, entrenamiento, evaluación y despliegue | T2.1.R1 · Reflexión con el saber: El viaje de una solicitud | `unidades/03-S2/T2.1.R1.html` |
| S2 · ¿Cómo aprende un sistema: del dato al resultado? | Subtema 2.1 · El ciclo de vida de un modelo: datos, entrenamiento, evaluación y despliegue | T2.1.R2 · Reflexión con el saber: ¿Con qué ejemplos se evalúa? | `unidades/03-S2/T2.1.R2.html` |
| S2 · ¿Cómo aprende un sistema: del dato al resultado? | Subtema 2.1 · El ciclo de vida de un modelo: datos, entrenamiento, evaluación y despliegue | T2.1.V · Evaluación: ¿En qué etapa del ciclo? | `unidades/03-S2/T2.1.V.html` |
| S2 · ¿Cómo aprende un sistema: del dato al resultado? | Subtema 2.2 · Tipos de aprendizaje: supervisado, no supervisado y por refuerzo | T2.2.E · Encuentro con el saber | `unidades/03-S2/T2.2.E.html` |
| S2 · ¿Cómo aprende un sistema: del dato al resultado? | Subtema 2.2 · Tipos de aprendizaje: supervisado, no supervisado y por refuerzo | T2.2.R1 · Reflexión con el saber: Cuatro maneras de ajustar un modelo | `unidades/03-S2/T2.2.R1.html` |
| S2 · ¿Cómo aprende un sistema: del dato al resultado? | Subtema 2.2 · Tipos de aprendizaje: supervisado, no supervisado y por refuerzo | T2.2.R2 · Reflexión con el saber: Mapa de técnicas de Machine Learning | `unidades/03-S2/T2.2.R2.html` |
| S2 · ¿Cómo aprende un sistema: del dato al resultado? | Subtema 2.2 · Tipos de aprendizaje: supervisado, no supervisado y por refuerzo | T2.2.V · Evaluación: ¿Qué señal orienta el ajuste? | `unidades/03-S2/T2.2.V.html` |
| S2 · ¿Cómo aprende un sistema: del dato al resultado? | Subtema 2.3 · ¿Qué es un modelo de lenguaje y cómo genera texto? | T2.3.E · Encuentro con el saber | `unidades/03-S2/T2.3.E.html` |
| S2 · ¿Cómo aprende un sistema: del dato al resultado? | Subtema 2.3 · ¿Qué es un modelo de lenguaje y cómo genera texto? | T2.3.R1 · Reflexión con el saber: Por dentro del asistente | `unidades/03-S2/T2.3.R1.html` |
| S2 · ¿Cómo aprende un sistema: del dato al resultado? | Subtema 2.3 · ¿Qué es un modelo de lenguaje y cómo genera texto? | T2.3.R2 · Reflexión con el saber: Arma una respuesta, token a token | `unidades/03-S2/T2.3.R2.html` |
| S2 · ¿Cómo aprende un sistema: del dato al resultado? | Subtema 2.3 · ¿Qué es un modelo de lenguaje y cómo genera texto? | T2.3.V · Evaluación: ¿Suena bien o es correcto? | `unidades/03-S2/T2.3.V.html` |
| S3 · ¿De qué dependen la calidad y la confiabilidad de los resultados? | Presentación | T3.P · Presentación Sección 3 | `unidades/04-S3/T3.P.html` |
| S3 · ¿De qué dependen la calidad y la confiabilidad de los resultados? | Subtema 3.1 · El papel de los datos: calidad, representatividad, etiquetado y tipos de sesgo | T3.1.E · Encuentro con el saber | `unidades/04-S3/T3.1.E.html` |
| S3 · ¿De qué dependen la calidad y la confiabilidad de los resultados? | Subtema 3.1 · El papel de los datos: calidad, representatividad, etiquetado y tipos de sesgo | T3.1.R1 · Reflexión con el saber: Sesgo algorítmico | `unidades/04-S3/T3.1.R1.html` |
| S3 · ¿De qué dependen la calidad y la confiabilidad de los resultados? | Subtema 3.1 · El papel de los datos: calidad, representatividad, etiquetado y tipos de sesgo | T3.1.R2 · Reflexión con el saber: ¿Con qué datos aprende? | `unidades/04-S3/T3.1.R2.html` |
| S3 · ¿De qué dependen la calidad y la confiabilidad de los resultados? | Subtema 3.1 · El papel de los datos: calidad, representatividad, etiquetado y tipos de sesgo | T3.1.V · Evaluación: ¿Qué le pasa a estos datos? | `unidades/04-S3/T3.1.V.html` |
| S3 · ¿De qué dependen la calidad y la confiabilidad de los resultados? | Subtema 3.2 · Más allá del dato: ¿Quiénes lo generan? | T3.2.E · Encuentro con el saber | `unidades/04-S3/T3.2.E.html` |
| S3 · ¿De qué dependen la calidad y la confiabilidad de los resultados? | Subtema 3.2 · Más allá del dato: ¿Quiénes lo generan? | T3.2.R1 · Reflexión con el saber: Quién pone la etiqueta | `unidades/04-S3/T3.2.R1.html` |
| S3 · ¿De qué dependen la calidad y la confiabilidad de los resultados? | Subtema 3.2 · Más allá del dato: ¿Quiénes lo generan? | T3.2.R2 · Reflexión con el saber: Arma la ficha de datos | `unidades/04-S3/T3.2.R2.html` |
| S3 · ¿De qué dependen la calidad y la confiabilidad de los resultados? | Subtema 3.2 · Más allá del dato: ¿Quiénes lo generan? | T3.2.V · Evaluación: Detrás de cada etiqueta | `unidades/04-S3/T3.2.V.html` |
| S3 · ¿De qué dependen la calidad y la confiabilidad de los resultados? | Subtema 3.3 · Métricas y límites: sobreajuste, generalización y alucinación | T3.3.E · Encuentro con el saber | `unidades/04-S3/T3.3.E.html` |
| S3 · ¿De qué dependen la calidad y la confiabilidad de los resultados? | Subtema 3.3 · Métricas y límites: sobreajuste, generalización y alucinación | T3.3.R1 · Reflexión con el saber: Una cifra alta no basta | `unidades/04-S3/T3.3.R1.html` |
| S3 · ¿De qué dependen la calidad y la confiabilidad de los resultados? | Subtema 3.3 · Métricas y límites: sobreajuste, generalización y alucinación | T3.3.R2 · Reflexión con el saber: Cuatro resultados posibles | `unidades/04-S3/T3.3.R2.html` |
| S3 · ¿De qué dependen la calidad y la confiabilidad de los resultados? | Subtema 3.3 · Métricas y límites: sobreajuste, generalización y alucinación | T3.3.V · Evaluación: ¿Qué error pesa más? | `unidades/04-S3/T3.3.V.html` |
| S3 · ¿De qué dependen la calidad y la confiabilidad de los resultados? | Subtema 3.4 · ¿Por qué “más datos” no siempre significa “mejor modelo”? | T3.4.E · Encuentro con el saber | `unidades/04-S3/T3.4.E.html` *(pendiente)* |
| S3 · ¿De qué dependen la calidad y la confiabilidad de los resultados? | Subtema 3.4 · ¿Por qué “más datos” no siempre significa “mejor modelo”? | T3.4.R1 · Reflexión con el saber: Veinte mil o cuatro mil | `unidades/04-S3/T3.4.R1.html` |
| S3 · ¿De qué dependen la calidad y la confiabilidad de los resultados? | Subtema 3.4 · ¿Por qué “más datos” no siempre significa “mejor modelo”? | T3.4.R2 · Reflexión con el saber: Antes de pedir más datos | `unidades/04-S3/T3.4.R2.html` |
| S3 · ¿De qué dependen la calidad y la confiabilidad de los resultados? | Subtema 3.4 · ¿Por qué “más datos” no siempre significa “mejor modelo”? | T3.4.V · Evaluación: ¿Más datos ayudan aquí? | `unidades/04-S3/T3.4.V.html` |
| S4 · Confiar con criterio: seguridad y protección de los datos | Presentación | T4.P · Presentación Sección 4 | `unidades/05-S4/T4.P.html` |
| S4 · Confiar con criterio: seguridad y protección de los datos | Subtema 4.1 · Integridad de los datos a lo largo del ciclo de vida: cuando el sistema aprende o lee lo que no debe | T4.1.E · Encuentro con el saber | `unidades/05-S4/T4.1.E.html` |
| S4 · Confiar con criterio: seguridad y protección de los datos | Subtema 4.1 · Integridad de los datos a lo largo del ciclo de vida: cuando el sistema aprende o lee lo que no debe | T4.1.R1 · Reflexión con el saber: Lo que el sistema no debió aprender | `unidades/05-S4/T4.1.R1.html` |
| S4 · Confiar con criterio: seguridad y protección de los datos | Subtema 4.1 · Integridad de los datos a lo largo del ciclo de vida: cuando el sistema aprende o lee lo que no debe | T4.1.R2 · Reflexión con el saber: recursos por incorporar | `unidades/05-S4/T4.1.R2.html` *(pendiente)* |
| S4 · Confiar con criterio: seguridad y protección de los datos | Subtema 4.1 · Integridad de los datos a lo largo del ciclo de vida: cuando el sistema aprende o lee lo que no debe | T4.1.V · Evaluación: repaso por incorporar | `unidades/05-S4/T4.1.V.html` *(pendiente)* |
| S4 · Confiar con criterio: seguridad y protección de los datos | Subtema 4.2 · Confidencialidad y protección de los datos en el uso | T4.2.E · Encuentro con el saber | `unidades/05-S4/T4.2.E.html` |
| S4 · Confiar con criterio: seguridad y protección de los datos | Subtema 4.2 · Confidencialidad y protección de los datos en el uso | T4.2.R1 · Reflexión con el saber: recursos por incorporar | `unidades/05-S4/T4.2.R1.html` *(pendiente)* |
| S4 · Confiar con criterio: seguridad y protección de los datos | Subtema 4.2 · Confidencialidad y protección de los datos en el uso | T4.2.V · Evaluación: repaso por incorporar | `unidades/05-S4/T4.2.V.html` *(pendiente)* |

## 3. Comprobar

Abre cada unidad en la vista previa del LMS: el encabezado, el texto y, en las unidades con recurso, el recurso abierto
directamente (no la portada del curso). Si aparece la portada, la plataforma eliminó el parámetro `?recurso=` de la dirección: avisa al equipo.

Las unidades marcadas *pendiente* reservan el lugar de contenido que aún no existe; pueden crearse vacías o dejarse para después.
