# Yoelvis Mulen

Next.js App Router, React y TypeScript. Usa Node 24 y npm ci. Ejecuta npm run dev en el puerto 3500. Antes del PR ejecuta npm run lint y npm run build.

## Publicar en el blog sin pagar por un CMS

1. Crea una rama en GitHub. Añade articles/en/mi-tema.md y articles/es/mi-tema.md con un nombre único en minúsculas, sin tildes, usando guiones. El nombre determina la URL permanente.
2. Respeta las líneas vacías del ejemplo. Elige cloud, code o web para la portada. La fecha sirve para ordenar, no para programar. Todos los .md de articles se publican al fusionar. Este repositorio y las ramas son públicos.
3. Abre un pull request y revisa /en/blog/mi-tema y /es/blog/mi-tema en la vista previa de Vercel. Comprueba enlaces, ejemplos, autoría y fecha antes de fusionar.

```md
# Título del artículo

2026-12-13 | AWS | cloud

Resumen breve para buscadores.

## Primera sección

Texto en Markdown.
```

### Redacción con IA local

Opcional, sin claves ni servicio de pago. Instala [Ollama](https://ollama.com) y ejecuta ollama run qwen2.5:7b si tu equipo tiene memoria suficiente. La primera ejecución descarga el modelo. Pega este encargo junto con tus notas y la plantilla.

> Escribe un borrador en español con el formato Markdown del ejemplo. Usa mis notas como única fuente. Conserva mi voz, explica el problema con un ejemplo reproducible y termina con una prueba para el lector. No inventes experiencias, resultados ni enlaces. Enumera las dudas fuera del artículo.

Revisa el contenido y prueba el código. Guarda los borradores privados fuera del repositorio.

## Videos

El flujo diario actualiza src/data/videoDetails.json. Para hacerlo localmente guarda YOUTUBE_TOKEN en .env.local y ejecuta npm run updateDataLocally. La compilación usa la copia local y no requiere claves.

## Idiomas e indexación

Las rutas sin idioma usan la cookie language que guarda el selector durante un año. Si no existe, se consulta Accept-Language y se usa inglés como alternativa. Los enlaces explícitos /es y /en siempre respetan el idioma de la URL.

Para traducir con IA, pide que conserve la cabecera de fecha, tema y portada, los bloques de código y las URL. Guarda ambas versiones con el mismo nombre de archivo. La compilación comprueba que cada artículo tenga su traducción.

El sitio genera /robots.txt, /sitemap.xml, los enlaces hreflang, los datos BlogPosting y /llms.txt con enlaces a /markdown/{idioma}/{nombre}.md. Los enlaces absolutos apuntan a https://yoelvismulen.com incluso en las vistas previas.

Con el servidor en marcha, ejecuta node scripts/check-pages.mjs http://localhost:3000 para validar las páginas del sitemap, los videos y los archivos para rastreadores.
