# Nodo F1 (simulación)

Todo lo de esta carpeta se genera con `node proyecto-openedx/construccion/construir-f1.mjs`. No editar a mano.

- Interactivos: fuentes en `fuentes/nodos/f1/recursos/`; cada HTML de `archivos/` es autónomo (sin red).
- Lecturas: salen del documento base en `fuentes/nodos/f1/textos/`.
- Animaciones: 14 películas con voz en `fuentes/nodos/f1/peliculas/`. Se muestran con el mismo reproductor y la misma portada de F2 (`presentacion-f1.mjs`); los interactivos también llevan esa portada. No crear un visor propio para F1.
- Textos de LMS, consignas y rúbricas: `proyecto-openedx/construccion/textos-f1.mjs`.
- Las respuestas abiertas son vistas simuladas; en Studio se crean como Open Response.
