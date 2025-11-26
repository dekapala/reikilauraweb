# Deploy en Cloudflare Pages

Guía para publicar el sitio estático en Cloudflare Pages.

## Prerrequisitos
- Cuenta de Cloudflare y zona creada.
- Git configurado con acceso al repositorio.

## Pasos
1. **Sube el código a Git**
   - `git add .`
   - `git commit -m "Deploy"`
   - `git push origin main`
2. **Crear proyecto en Cloudflare Pages**
   - Entra a **Pages** > **Create a project**.
   - Conecta el repositorio.
   - Selecciona la rama principal.
3. **Configuración de build**
   - Framework preset: *None* (sitio estático).
   - Directorio de salida: `reiki-laura`.
   - Sin comandos de build.
4. **Optimización de imágenes**
   - Sustituye placeholders por imágenes optimizadas (WebP/JPEG progresivo).
   - Usa tamaños adaptados al diseño.
5. **Dominio custom**
   - En **Custom domains**, agrega tu dominio.
   - Configura el CNAME hacia `your-project.pages.dev`.

## Verificación
- Abre la URL de preview para validar que el oráculo y el audio cargan correctamente.
- Revisa la consola para asegurarte de que los íconos Lucide se inicializan.
