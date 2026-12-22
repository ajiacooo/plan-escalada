// Configuración pública de la app (ejemplo).
//
// 1. Copia este archivo con el nombre  config.js  (en la misma carpeta que index.html).
// 2. Rellena las dos líneas con los datos de tu proyecto de Supabase
//    (Project Settings > API: "Project URL" y la clave "anon" / "publishable").
// 3. Sube config.js junto con el resto de archivos al sitio publicado.
//
// La clave anon es PÚBLICA por diseño: la protección de los datos la dan las
// reglas RLS de supabase/schema.sql. NUNCA pongas aquí la clave "service_role".
//
// Si dejas los valores vacíos (o no existe config.js), la app guarda los datos
// solo en el navegador de cada persona.
//
// Opcional, contra bots: clave de sitio de Cloudflare Turnstile (es pública).
// Si la pones, activa también Turnstile en Supabase > Authentication > Attack Protection
// (allí va la clave SECRETA de Turnstile; nunca en este archivo). Vacía = sin verificación.
window.PLAN_CONFIG = { supabaseUrl: "", supabaseAnonKey: "", captchaSiteKey: "" };
