# Plan de escalada

Planificador de entrenamiento de escalada (boulder y deportiva) basado en evidencia. Crea perfiles, genera un plan semanal y mesociclos de 16 semanas, adapta las sesiones a lesiones y lleva un registro de carga (sRPE) y dolor.

## Archivos
- `index.html`: la app completa (HTML, CSS y JS en un solo archivo, sin build).
- `config.example.js`: plantilla de configuración. Se copia a `config.js` y se rellena (ver abajo).
- `supabase/schema.sql`: tablas, seguridad (RLS) y vistas para analizar.
- `tests/`: pruebas de la lógica (`bash tests/run.sh`, solo necesita Node). Se ejecutan en cada pull request.
- `docs/diseno-app.md`: especificación de diseño (reglas de la app).
- `docs/evidencia.md`: síntesis de la evidencia usada.

## Dónde se guardan los datos
La app elige sola, en este orden:
1. **Claude** (cuando la app corre como artifact dentro de Claude).
2. **Supabase** (la nube; cada persona entra con correo y contraseña y solo ve lo suyo). Se activa si existe `config.js` con las dos claves.
3. **Navegador** (localStorage), si no hay nada de lo anterior. Es el respaldo y no se comparte entre dispositivos.

El modo activo se ve en la cabecera de la app.

## Guía paso a paso (sin programar)

### 1. Crear el proyecto en Supabase
1. Entra a [supabase.com](https://supabase.com), crea una cuenta y pulsa **New project**.
2. Ponle nombre, elige una contraseña de base de datos (guárdala) y la región más cercana. Espera a que termine de crearse.

### 2. Crear las tablas
1. En el menú izquierdo abre **SQL Editor** > **New query**.
2. Abre el archivo `supabase/schema.sql` de este repo, copia **todo** su contenido, pégalo y pulsa **Run**. Debe decir *Success*.
3. Esto crea las tablas `athletes` y `logs`, la seguridad (cada persona solo ve sus datos) y las vistas `v_carga_semanal` y `v_tests_dedos`.

### 3. Configurar las direcciones de la cuenta
1. Ve a **Authentication** > **URL Configuration**.
2. En **Site URL** pon la dirección donde publicarás la app (por ejemplo `https://tuusuario.github.io/plan-escalada/` o la de Vercel).
3. En **Redirect URLs** añade esa misma dirección. Sin esto, los enlaces de "confirmar correo" y "recuperar contraseña" no funcionan.
4. Opcional, solo para pruebas: en **Authentication** > **Providers** > **Email** puedes desactivar **Confirm email** para que las cuentas nuevas entren sin confirmar el correo. Para uso real déjalo activado.

### 4. Copiar las claves a `config.js`
1. En **Project Settings** > **API** copia el **Project URL** y la clave **anon** (también llamada *publishable*).
2. En tu computador, copia `config.example.js` y llama a la copia `config.js` (misma carpeta que `index.html`).
3. Abre `config.js` y rellena:
   ```js
   window.PLAN_CONFIG = { supabaseUrl: "https://xxxx.supabase.co", supabaseAnonKey: "tu-clave-anon" };
   ```
4. La clave anon es pública por diseño; lo que protege los datos son las reglas del paso 2. **Nunca uses la clave `service_role`.**
5. `config.js` **sí se sube** al repositorio (no está en `.gitignore`), porque el sitio publicado lo necesita.

### 5. Publicar
- **GitHub Pages:** *Settings* > *Pages* > *Deploy from a branch* > rama `main`, carpeta `/ (root)`. La dirección queda `https://tuusuario.github.io/nombre-del-repo/`.
- **Vercel:** *Add New* > *Project* > importar este repo > *Framework: Other* > *Deploy*. Cada push a `main` se publica solo y cada pull request tiene una dirección de vista previa.

Vuelve al paso 3 y verifica que la dirección publicada coincide con **Site URL** y **Redirect URLs**.

### 6. Usar la app
Abre la dirección publicada, pulsa **Crear cuenta** (correo y contraseña de al menos 8 caracteres) y luego **Entrar**. Si olvidas la contraseña, usa "¿Olvidaste tu contraseña?": llega un correo con un enlace que abre la app para escribir la nueva.

Si ya usabas la app en un navegador sin cuenta, al entrar aparece **Subir mis datos de este navegador**: copia tus perfiles y registros a la nube sin borrar los locales.

### 7. Analizar los datos
- **Table editor** (panel de Supabase): ver y filtrar `athletes` y `logs`; el botón de exportar baja la tabla en CSV.
- **Vistas**: `v_carga_semanal` (sesiones, carga sRPE y dolor máximo por semana) y `v_tests_dedos` (test de dedos y ratio respecto al peso). Se abren en el Table editor o con **SQL Editor**.
- **Desde la app**, en la pestaña Registro: **Copiar CSV** de perfiles y de registros (siempre) y **Descargar CSV** (cuando la app corre fuera de Claude).
- La columna `data` guarda el perfil o registro completo en formato JSON.

### Privacidad
Los datos de **lesiones y dolor son información de salud, sensible**. Cada persona solo ve lo suyo desde la app, pero **quien administra el proyecto de Supabase ve todo** desde el panel. Avisa a quienes usen la app de quién administra el proyecto, no compartas el acceso al panel y usa los datos solo con su permiso.

## Seguridad y copias

### Ajustes en Supabase (una vez)
1. **SQL Editor:** si creaste las tablas antes, corre la última línea de `supabase/schema.sql` (`revoke all ... from anon`).
2. **Authentication > Providers > Email:** contraseña mínima de 8 caracteres y **Confirm email** activado.
3. **Authentication > Rate Limits:** revisa los límites. La app también frena en el navegador tras 5 intentos fallidos, pero el límite que de verdad protege es el del servidor.
4. Opcional, contra bots: crea un widget en Cloudflare Turnstile, pon la clave **de sitio** en `config.js` (`captchaSiteKey`) y la clave **secreta** en *Authentication > Attack Protection* de Supabase. Hazlo en los dos lados a la vez: si Supabase exige captcha y `config.js` no tiene la clave, nadie puede entrar.

### HTTPS
En GitHub Pages: *Settings > Pages > Enforce HTTPS* activado.

### Copia de seguridad
- **Cada persona:** pestaña *Copia de seguridad* (en el celular, dentro de *Más*) para descargar y restaurar sus datos.
- **Toda la base, cada semana:** el workflow `.github/workflows/backup.yml`. En *Settings > Secrets and variables > Actions* crea `SUPABASE_DB_URL` (Supabase > *Connect* > cadena de conexión *Session pooler*) y `BACKUP_PASSPHRASE` (una frase larga; sin ella la copia no se puede abrir). Sin esos secretos el workflow solo deja un aviso. La copia queda 30 días en *Actions > (ejecución) > Artifacts*, cifrada.
- Para abrirla: `gpg --decrypt backup.sql.gpg > backup.sql`.
- Si el repositorio es público, cualquiera con cuenta de GitHub puede bajar el archivo cifrado: la frase debe ser larga y única.

## Actualizar la app
1. Cambiar primero la regla en `docs/diseno-app.md`.
2. Implementarla en `index.html`. Si cambia la base de datos, actualizar `supabase/schema.sql` y correr solo lo nuevo en el SQL Editor.
3. Abrir un pull request, probar la vista previa y fusionar (*merge*) a `main`: el sitio se publica de nuevo solo.
