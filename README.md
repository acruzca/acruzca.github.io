# Portfolio profesional — Antonio Cruz Cánovas

Sitio web personal y tarjeta de presentación profesional de **Antonio Cruz Cánovas** (Consultor funcional sénior y Project Manager TI), publicado en [acruzca.github.io](https://acruzca.github.io/).

Centraliza el perfil profesional, trayectoria, competencias, formación y acceso a repositorios públicos seleccionados:

- **Perfil profesional:** [LinkedIn](https://www.linkedin.com/in/antoniocruzcanovas/)
- **Repositorios públicos:** [GitHub (`@acruzca`)](https://github.com/acruzca)

## Estructura y proyectos referenciados

El sitio está construido como una página estática única (`index.html`, `css/styles.css`, `css/portfolio-theme.css` y `js/scripts.js`) de bajo mantenimiento, organizada en inicio, perfil y trayectoria, competencias, formación, proyectos y contacto:

- **Demostración técnica y aplicación a negocio:** [Análisis de datos y Machine Learning con Python](https://github.com/acruzca/kaggle-python-practicas) (incluye [clasificación de solicitudes de soporte con datos sintéticos](https://github.com/acruzca/kaggle-python-practicas/blob/main/docs/soporte.md)).
- **Proyecto personal Front-End:** [Demostraciones y aplicaciones web](https://github.com/acruzca/portfolio-web).
- **Laboratorio técnico:** [Clúster analítico OLAP con Apache Pinot y Docker](https://github.com/acruzca/pinot-cluster-docker).
- **Repositorio académico:** [Prácticas del Curso de Especialización en Inteligencia Artificial y Big Data (IABD)](https://github.com/acruzca/IABD).

## Previsualización local

Desde la raíz del repositorio, inicia un servidor HTTP estático en la interfaz local:

```bash
python -m http.server 8088 --bind 127.0.0.1
```

Abre `http://127.0.0.1:8088` en el navegador para revisar el contenido.

## Licencias

Consulta los archivos [LICENSE](LICENSE) y [LICENSE.txt](LICENSE.txt) para revisar los avisos de copyright y licencias aplicables a los recursos base del repositorio.

## Identidad visual · candidata del 05/12/2026

El tema `css/portfolio-theme.css` se carga después de Bootstrap. Usa blanco cálido `#F7F6F2`, blanco `#FFFFFF`, índigo `#2B2D7C` y `#1D1F58`, gris de texto `#41414D`, divisores `#DCDAD5` y rojo `#FC1512` para acentos gráficos. Manrope 800/700/600 e Inter 400/600 se sirven como WOFF2 latinos desde `assets/fonts/`, con `font-display: swap` y licencias SIL OFL.

La presentación pone en primer plano los indicadores y la cronología existentes y mantiene el texto, el orden de las secciones, los enlaces, la fotografía original y los metadatos SEO. El menú usa el mismo Bootstrap 5.2.3 que la versión anterior, ahora alojado localmente y con licencia MIT. El workflow de validación del PR comprueba sintaxis, anclas y recursos. El workflow de GitHub Pages se conserva.

### Evidencia de revisión

- Chromium local comparó páginas completas a 1440, 1280, 768, 390 y 320 px. Se verificaron zoom nativo al 200 % y 400 %, reflujo a 320 px CSS, texto al 200 % en escritorio y móvil, reducción de movimiento, navegación y foco por teclado, apertura y cierre del menú, fuentes, imagen y ausencia de desbordamientos y errores JavaScript.
- En 180 comprobaciones de estados se midieron mínimos de 9,30:1 en texto, 13,98:1 en foco y 9,30:1 en límites de controles con borde. Axe no notificó fallos en los controles ejecutados en escritorio. Esta evidencia tiene el alcance de las pruebas descritas y no acredita conformidad WCAG completa.
- Los destinos de GitHub devolvieron HTTP 200. LinkedIn devolvió 999 al cliente automatizado; se conservó su URL. Título, descripción, URL canónica y enlaces coincidieron con la base. El sitio no realiza peticiones a terceros al cargar. Los dos WOFF2 suman 72.788 bytes. La prueba local de carga no representa métricas de campo y conserva el peso íntegro de la fotografía.
- La auditoría aislada del Bootstrap 5.2.3 activo devolvió cero avisos. El lockfile histórico del tooling de la plantilla devolvió 88 avisos (16 críticos, 40 altos, 27 moderados, 5 bajos). Ese flujo de Gulp y sus dependencias no intervienen en el servidor estático ni en esta candidata. La previsualización se realiza con el comando Python anterior.
