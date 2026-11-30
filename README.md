# Discover Clara — versión lista para probar y publicar

## Qué contiene
Web estática completa: Inicio, Gallery, Future Goals, resumen de proyectos y seis páginas individuales. Vídeos completos almacenados localmente en `assets/videos/`, PDF del TFG, fotografías y estilos adaptativos para móvil.

## Cambios de esta versión
- Gallery: tres proyectos destacados; botón **Explore all projects** para el resto.
- Contacto: LinkedIn, dirección de correo clicable y botón Copy email.
- Proyectos con vídeo: el vídeo aparece directamente como demostración principal, sin galería de fotos repetidas. El proyecto de almacenamiento dispone de dos vídeos distintos.
- Los vídeos de Arduino y ROS usan un fotograma REAL del primer momento de su vídeo como imagen previa, no la portada fotográfica. No se ha eliminado ningún segundo de las grabaciones.
- Trabajo de Fin de Grado: un solo botón **Read thesis (PDF)**.

## Revisar antes de publicar
1. Extrae todo el ZIP.
2. Abre `index.html` con Chrome. Mantén juntos los HTML y la carpeta `assets`.
3. Prueba los vídeos completos, las páginas individuales y el PDF.
4. Comprueba en tu propio móvil una vez publicado.
5. Recuerda que tu PDF del TFG contiene nombres personales y agradecimientos. Será públicamente accesible.

## Publicar
1. Crea un repositorio público llamado `discover-clara` en GitHub.
2. Sube el CONTENIDO de esta carpeta al directorio raíz del repositorio (no el ZIP).
3. Abre `Settings` → `Pages`.
4. En `Build and deployment`: `Deploy from a branch`, `main`, `/(root)` y guarda.
5. Obtendrás `https://USUARIO.github.io/discover-clara/`. La publicación puede tardar unos minutos.
6. Verifica desde móvil y ordenador antes de compartir el enlace en LinkedIn y tu CV.

Todo el sitio puede alojarse en GitHub Pages sin B12. No incluye formularios ni servicios de terceros obligatorios. Las fuentes tipográficas se cargan de Google Fonts; el sitio dispone de fuentes alternativas si falla la conexión.
