# Fase 2 — Diseño de la app "Plan de escalada" (especificación para construir)

Fuente de evidencia: /mnt/project-files/fase1/evidencia.md (citar como "fuente N").
Idioma de la app: español (Colombia). Usuarios: Angel y sus amigos (perfiles múltiples).

## 1. Pantallas (rutas por hash: #plan, #perfil, #registro)
- Cabecera: título "Plan de escalada", selector de deportista (chips) + botón "Nuevo perfil".
- **Perfil**: cuestionario (abajo). Botones Guardar / Eliminar (con confirmación propia en la página, no confirm()).
- **Plan**: diagnóstico + semana visible (grid de 7 días, navegable semana anterior/siguiente) + detalle de cada sesión de esa semana + calendario de 16 semanas + notas específicas + referencias.
- **Registro**: formulario de sesión (fecha, tipo, minutos, RPE 1-10, nota; si tipo = "Test de dedos", campo kg añadido en 20 mm 10 s, negativo = asistencia). Lista de registros (borrar). Barras de carga semanal sRPE (RPE×min) de las últimas 8 semanas; aviso si la semana actual > 1,3× la media de las 3 anteriores (regla práctica, fuente 10). Historial de tests de dedos con ratio (peso+añadido)/peso.

## 2. Cuestionario (ids estables)
nombre; peso kg; años escalando; grado boulder máx encadenado (V0–V12 o "No sé"); grado roca redpoint (5.9, 5.10a…5.14a o "No sé"); foco (boulder / roca-vías / ambos);
días disponibles para escalar en gimnasio (checkbox Lun–Dom); frecuencia de roca (casi nunca ≥3-4 sem / cada 15 días / cada 8 días); día de roca (sáb/dom); fecha de inicio; fecha de competencia o salida objetivo (opcional);
meses de exámenes / poco tiempo (12 checkbox); flexibilidad (baja/media/alta); test de dedos: kg añadidos en regleta 20 mm 10 s (opcional, negativo = asistencia); dominadas máximas; lesión actual (ninguna/dedos/hombro/codo/otra);
tiene hangboard (sí/no); acceso a pesas (gimnasio/casa/no); quiere día de pesas (sí/no); quiere yoga (sí/no); pie plano (sí/no); le cuesta subir de peso (sí/no); notas.

## 3. Diagnóstico
- Nivel (umbrales T4C Hörst): principiante si boulder ≤V3 y roca <5.11a, o <1 año escalando. Avanzado si boulder ≥V9 o roca ≥5.13b. Resto intermedio. Si un grado es "No sé" usar el otro; si ambos, intermedio con aviso "completa tus grados".
- Fuerza de dedos: ratio = (peso+añadido)/peso. Referencia aproximada esperada = 1,0 + 0,05×V (marcar "referencia aproximada"). Si ratio < esperado − 0,05 → eslabón débil "dedos". Sin test → recomendar hacer test esta semana.
- Otros eslabones: flexibilidad baja → "movilidad de cadera" (yoga 2/sem si hay días); dominadas <5 → "tracción general"; lesión → aviso y limitar hangboard.
- Mostrar para cada decisión el "por qué" con su fuente.

## 4. Selector de mesociclo (precedencia, primera que aplique)
1. Principiante → **Base técnica** (microciclo semanal T4C Beginners, sin mesociclo; descarga cada 6ª semana).
2. Roca cada 8 días → **DUP semanal**: [Fuerza, Resistencia] + Roca; descarga cada 6ª semana (roca tranquila).
3. Roca cada 15 días → **Bloques de 2 semanas**: semana A [Fuerza, Resistencia, Técnica]; semana B [Fuerza, Resistencia ligera] + Roca. Descarga cada 6ª semana.
4. Foco boulder → **3-2-1** (6 sem): s1-3 [Fuerza, Fuerza, Técnica]; s4-5 [Potencia-resistencia, Fuerza, Técnica]; s6 Descarga.
5. Foco roca → **4-3-2-1** (10 sem): s1-4 Base [Técnica, Aeróbica ARC, Fuerza]; s5-7 Fuerza [Fuerza, Fuerza, Técnica]; s8-9 Resistencia [Resistencia, Resistencia, Mant. fuerza]; s10 Descarga.
6. Foco ambos → **Bloques 5+1** (Stien 2021): s1-5 prioridad boulder [Fuerza, Fuerza, Mant. resistencia]; s6 Descarga; s7-11 prioridad vías [Resistencia, Resistencia, Mant. fuerza]; s12 Descarga.
- Roca en modelos 1/4/5/6 según frecuencia: cada 8 días → cada semana; cada 15 → semanas alternas; casi nunca → sin roca. La roca reemplaza la última sesión de gimnasio de esa semana (cuenta como sesión intensa).
- **Exámenes**: semanas cuyo lunes cae en un mes marcado → bloque "Poco tiempo": [Corta fuerza 45 min, Corta escalada libre 45-60 min], sin roca, sin pesas, yoga corto opcional. El ciclo se pausa y **reinicia en semana 1** al terminar (Hörst: tras parón ≥4 sem, volver a empezar).
- Competencia/objetivo: la semana anterior = "Puesta a punto" (mitad de volumen, intensidad alta, 2 días de descanso antes); la semana del evento se marca.
- Test de dedos en la semana 1 y en cada descarga (cada 4-6 sem, fuente 1/regla 1).

## 5. Colocación en la semana
- Días de escalada: escoger k días de los disponibles maximizando el hueco mínimo circular (7 días) entre sesiones duras, contando la roca como fija. Excluir el día anterior a la roca (descanso). Asignar sesiones en orden (Fuerza primero, lo más lejos de la roca). Si faltan días, avisar qué sesión se cae. Máximo 3 sesiones de gimnasio + roca; nunca más de 2 de carga máxima de dedos (regla 3).
- Pesas (si quiere y tiene acceso): un día libre que NO sea víspera de Fuerza/Roca; preferir el día siguiente a una sesión dura. Nunca tracción pesada la víspera de escalar duro.
- Yoga (si quiere): día libre, preferir víspera de roca o día tras sesión dura; 2 si flexibilidad baja y queda al menos 1 día de descanso completo.
- Siempre ≥1 descanso completo; con roca, el día anterior es descanso.

## 6. Catálogo de sesiones (contenido por nivel)
Todas: calentamiento 15-20 min (movilidad + 4-6 bloques progresivos; en Fuerza añadir 2 suspensiones 10 s al 60%). Cierre de antagonistas 10 min en sesiones de escalada (flexiones 3×10, rotación externa con banda 3×15) → con el día de pesas suma 2/sem (T4C).
- **Técnica y volumen**: 20-40 min vías/bloques 1-2 grados bajo el máximo, foco en pies silenciosos y repetir con mejor técnica; 10-30 min cerca del límite (T4C Beginners).
- **Fuerza máxima**: hangboard (ver abajo) + boulder: intermedio 3-6 bloques casi máximos + 1-3 al límite, 3 min pausa; avanzado 4-8 + 2-4; principiante 4-6 bloques a 1 grado del máximo, máx 5 pegues.
- **Resistencia de fuerza**: 4×4 ~30 min o intervalos en vía; repeaters 30 s/30 s ×2-4 (T4C); avanzado 3-5 vías casi máximas, 10 min pausa.
- **Potencia-resistencia (boulder)**: circuitos de 6-10 movimientos o 4×4 de bloques, 3-5 series, 4 min pausa.
- **Aeróbica (ARC)**: 2-3 bloques de 15-20 min escalada continua fácil, bombeo moderado, nunca al fallo.
- **Mantenimiento** (fuerza o resistencia): la mitad del volumen de la sesión completa (fuente 5).
- **Descarga**: 50% volumen, sin fallo; test de dedos.
- **Roca**: calentar en 2 vías, 3-4 pegues al proyecto con 20-30 min de descanso, terminar con 1-2 vías de volumen.
- **Corta fuerza (exámenes)**: 15 min calentamiento, hangboard, 20 min boulder al límite. Se puede en casa con tabla.
- **Corta escalada libre (exámenes)**: 45-60 min disfrutar, técnica.
- **Puesta a punto**: 2 sesiones cortas intensas, mitad de volumen.

Hangboard (regleta 20 mm, autorregular por RIR, fuentes 6, 7, 9):
- Sin tabla → sustituir por 4-6 bloques de regletas en el muro.
- Lesión de dedos → solo Abrahangs (~40%, pies apoyados, 6×10 s / 20 s); dolor = parar y consultar fisio.
- Principiante → Abrahangs; desde la semana 8, opción 60%.
- Intermedio: fase fuerza 6×10 s al ~80% (≈3 s en reserva), 3 min pausa; fase resistencia repeaters 7 s/3 s ×6, 3 series al 60%; fase base Abrahangs.
- Avanzado: fase fuerza 5×10 s al 90-100%, 3 min.
- Si hay test: mostrar carga calculada = %×(peso+añadido) − peso, en kg (negativo = asistencia).

Pesas (autorregulado RIR 2, fuente 9): base 3×8-12; fase fuerza 3-4×3-5; fase resistencia/descarga 2-3×12-15. Contenido: sentadilla o peso muerto rumano, press (banca/flexiones), remo/dominadas (ligero si mañana escala duro), rotación externa, core (hollow, elevaciones de piernas). Si pie plano: pie corto 3×30 s + elevaciones de talón.
Yoga/movilidad: flexibilidad baja → cadera e isquios (rana, paloma, pancake, pinza) 2×45-60 s, 30-40 min; media/alta → 20-30 min mantenimiento. Siempre: 10 min diarios de cadera si flexibilidad baja.

## 7. Notas específicas por perfil
- Le cuesta subir de peso → no entrenar en déficit; proteína 1,2-1,5 g/kg/día (Hörst), comer tras sesión. Mostrar gramos calculados con su peso.
- Lesión → aviso de consultar fisioterapeuta, no suspensiones máximas.
- Grados "No sé" → pedir completarlos.

## 8. Datos
- Persistencia compartida (capacidad db del artifact): colección `athletes` (un doc por perfil) y colección `logs` (un doc por registro con athleteId). Si db no responde en 10 s o es null → modo local (localStorage) con aviso visible.
- Referencias al pie: lista de fuentes 1-12 de evidencia.md en una línea cada una.

## 9. Módulo de lesiones (añadido 21-dic a pedido de Angel)
Zonas: dedos/poleas, muñeca, codo, hombro, espalda baja, rodilla, tobillo, otra.

### Cuestionario
- **Lesión actual** por zona: ninguna / molestia leve / limita entrenar / en rehabilitación (con diagnóstico). Campo texto "detalle".
- **Lesiones anteriores** por zona: no / hace >1 año / hace 6-12 meses / hace <6 meses.
- **Señales recientes**: ¿dolor en dedos o codo al día siguiente de entrenar? (nunca / a veces / frecuente); ¿chasquido o dolor agudo localizado en un dedo alguna vez? (sí/no).

### Reglas
- Zona con lesión actual "limita" o "rehabilitación" → banner rojo "Consulta fisioterapeuta; el plan se adapta pero no sustituye la rehabilitación". Esa zona queda **restringida** (abajo).
- Zona con "molestia leve" o lesión anterior <12 meses → **zona vulnerable**: se añade bloque de prevención (prehab) 2×/sem en calentamiento o día de pesas, y restricciones suaves.
- Restricciones por zona (aplican a las descripciones de sesión y al hangboard):
  - Dedos/poleas: sin suspensiones máximas ni campus; solo Abrahangs/≤60% (fuentes 6, 7); evitar regleta pequeña y arqueo cerrado; preferir agarre semiarqueo y romos. Restringido: Fuerza máxima pasa a "Fuerza submáxima" (boulder a 1-2 grados del máximo).
  - Muñeca: evitar romos extremos y cantos laterales prolongados; prehab: extensores/flexores de muñeca con mancuerna ligera 2×15.
  - Codo: reducir volumen de tracción (dominadas y campus); prehab excéntricos de flexores/extensores de antebrazo 3×15 lentos.
  - Hombro: evitar dinámicos largos, gastones extremos y desplomes marcados; prehab rotación externa con banda, Y-T-W y retracción escapular 2×12 (fuente 3: hombro es de las lesiones más frecuentes).
  - Espalda baja: evitar caídas de boulder altas sin control; core antiextensión (plancha, dead bug).
  - Rodilla: evitar talones fuertes con rotación y drop-knees forzados.
  - Tobillo: bajar destrepando en boulder en vez de saltar; prehab equilibrio unipodal y elevaciones de talón.
- **Riesgo (posibles lesiones)**: mostrar en el diagnóstico un semáforo por zona (bajo/medio/alto) con el motivo:
  - +1 lesión anterior en la zona (+2 si <6 meses)
  - Dedos: +1 si dolor al día siguiente "a veces", +2 "frecuente"; +2 si chasquido; +1 si <2 años escalando y foco boulder.
  - Codo: +1 dolor al día siguiente; +1 si dominadas <5 y foco boulder.
  - Todas las zonas de tracción (dedos, codo, hombro): +1 si la carga sRPE de la semana supera 1,3× la media de las 3 anteriores (fuente 10).
  - 0-1 bajo, 2 medio, ≥3 alto. Medio → prehab de esa zona. Alto → además restricciones de la zona.
- **Registro**: añadir a cada sesión "dolor 0-10" y "zona". Aviso si la misma zona tiene dolor ≥3 en 2 registros seguidos: "baja intensidad en esa zona y consulta si persiste".
- **Reglas de parada** (siempre visibles en el plan, criterio del plan): parar la sesión ante chasquido, dolor agudo localizado o dolor que persiste >48 h; no escalar con dolor >3/10.
- Etiquetar como "criterio del plan" lo que no tenga fuente en evidencia.md (la evidencia del proyecto solo respalda: dedos y hombros son las lesiones más frecuentes y la prevención es tolerancia progresiva a la carga (fuente 3); cargas bajas en hangboard son seguras (6, 7); sRPE para evitar picos (10)).

## 10. Backend Supabase (decidido 21-dic por Angel)
- Hosting: GitHub Pages o Vercel (página estática). Esquema y seguridad: `supabase/schema.sql` del repo (tablas `athletes` y `logs`, RLS: cada usuario solo lo suyo; vistas `v_carga_semanal`, `v_tests_dedos` para analizar desde el panel).
- Configuración pública en `config.js` (opcional, cargado con <script src="config.js"> antes del script principal; si falta, no pasa nada): `window.PLAN_CONFIG = { supabaseUrl: "", supabaseAnonKey: "" }`. La anon key es pública por diseño; la protección es RLS.
- Librería: supabase-js UMD fijada `https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.119.2/dist/umd/supabase.js`, cargada solo si hay config (inyectar el script dinámicamente).
- **Selección de almacenamiento** (adaptador único con la misma interfaz): 1) `window.claude.use("db")` si responde (dentro de Claude); 2) Supabase si hay config; 3) localStorage. Mostrar en la cabecera qué modo está activo.
- **Cuenta**: con Supabase, antes de ver datos, pantalla "Entrar" con correo + contraseña (crear cuenta / entrar / ¿olvidaste tu contraseña? → resetPasswordForEmail con redirectTo = URL actual). Botón "Salir". Sesión persistida por supabase-js.
- Mapeo: perfil → `athletes` {id, nombre, data: perfil completo}. Registro → `logs` {id, athlete_id, fecha, tipo, minutos, rpe, dolor, zona, test_kg, nota, data: registro completo}. Al leer, reconstruir objetos de la app desde `data` (y columnas si faltan). No enviar `owner` (lo pone el default auth.uid()).
- Migración: si el usuario entra con Supabase y hay datos en localStorage ('ep_athletes', 'ep_logs'), ofrecer botón "Subir mis datos de este navegador" (una vez; no borrar los locales).
- Exportar: botón "Descargar CSV" no funciona en el artifact de Claude, pero sí en GitHub Pages: mostrar "Copiar CSV" siempre y "Descargar CSV" solo fuera de Claude (cuando no hay window.claude).
- Errores de red: mensaje visible y reintentar; nunca perder lo escrito en el formulario.

## 11. Salidas a roca de varios días (añadido 21-dic a pedido de Angel)
### Cuestionario
- Reemplaza "día de roca (sáb/dom)" por **"Días de cada salida"**: checkboxes Lun–Dom (por defecto Sáb). Permite 1, 2 o 3+ días seguidos (p. ej. Sáb+Dom, Vie–Dom, Sáb–Lun en puente). Validar que sean consecutivos (circular, Dom→Lun cuenta); si no, aviso.
- Nueva lista **"Salidas planificadas"** (fechas concretas): filas con fecha inicio, fecha fin, lugar (texto) y objetivo (proyecto / volumen / viaje). Sirve para puentes festivos y viajes. Botones añadir/quitar.
- Compatibilidad: perfiles con el campo antiguo de día de roca → `rocaDias = [ese día]`; sin campo → [Sáb]. No cambiar claves de almacenamiento.

### Reglas de calendario
- Los días de roca salen del patrón (frecuencia + días de salida) y de las salidas planificadas. Una salida planificada se coloca siempre, incluso en semanas de exámenes o descarga, con aviso ("salida en semana de exámenes/descarga: ve con objetivo suave"). Si una salida planificada cae en una semana que el patrón ya tenía roca, la planificada reemplaza a la del patrón en esa semana.
- Una salida puede cruzar la semana (Dom→Lun): la colocación se hace por fechas reales, no solo por semana.
- Cada día de roca = sesión intensa. Día anterior al primer día de roca = descanso (permitido yoga suave). Día siguiente al último día de roca: descanso o yoga/movilidad si la salida fue ≥2 días.
- Sesiones de gimnasio en semanas con roca: salida de 1 día → máx 2 sesiones de gimnasio + roca (como ahora); 2 días → máx 2 (Fuerza + Resistencia ligera o Técnica); 3+ días → máx 1 (Fuerza o Técnica, la que toque en la fase), y la fase de esa semana se trata como semana de "aplicación".
- Fuerza máxima al menos 48 h antes del primer día de roca y al menos 48 h después del último (regla 4). Si no cabe, se convierte en Técnica o se cae, con aviso.
- Pesas: nunca la víspera ni el día siguiente a una salida.
- Exámenes: el patrón de roca se apaga; solo las salidas planificadas cuentan.

### Contenido de cada día de roca (criterio del plan + regla 4)
- **Salida de 1 día**: calentar en 2 vías, 3-4 pegues al proyecto con 20-30 min de descanso, cerrar con 1-2 vías de volumen.
- **Día 1 de varios**: proyecto (3-4 pegues), dejar reserva.
- **Día 2**: volumen o a vista 1-2 grados bajo el máximo; proyecto solo si te sientes fresco y sin dolor de dedos (máx 2 pegues).
- **Día 3 en adelante**: volumen suave y técnica; parar ante dolor de dedos o codo.
- Si el objetivo de la salida planificada es "volumen", todos los días van como volumen. Si es "proyecto", aplicar la secuencia anterior.
- En semanas con restricción de dedos por lesión, añadir a cada día de roca: "evita regletas pequeñas y arqueo cerrado".

### Registro
- Sin cambios de estructura: cada día de roca se registra por separado (tipo Roca). La carga sRPE semanal ya suma todos los días.

## 12. Continuidad, revisiones de ciclo y paradas (añadido 21-dic a pedido de Angel)
### Horizonte
- El plan es continuo: los ciclos se repiten sin fin. El calendario muestra 16 semanas **desde la semana actual** (o la semana navegada), con navegación ilimitada hacia adelante y atrás hasta la fecha de inicio. Numerar "Ciclo N · semana k".
- La posición en el ciclo solo avanza en semanas de entrenamiento normales; las semanas de exámenes, paradas y reentrada no la avanzan (ver reglas).

### Revisión de ciclo
- En cada semana de descarga (y en la semana 1 del primer ciclo) aparece la tarjeta "Revisión de ciclo": test de dedos (kg añadidos 20 mm 10 s), grado boulder, grado roca, dominadas, flexibilidad, estado de lesiones (marcar zona "recuperada"). Guardar como `revisiones` (lista con fecha y valores) dentro del perfil; el perfil usa los valores de la revisión más reciente. Los tests de dedos del registro también cuentan.
- Ajustes automáticos al iniciar el siguiente ciclo, con su "por qué" visible:
  - Nivel recalculado con los grados nuevos.
  - Ratio de dedos mejora ≥5 % frente a la revisión anterior → mantener modelo.
  - Mejora <2 % en dos revisiones seguidas → cambiar énfasis: Bloques 5+1 invierte la prioridad; 4-3-2-1 pasa a 3-2-1 durante un ciclo; 3-2-1 alarga la fase de fuerza 1 semana; DUP y Bloques de 2 semanas suben hangboard de 80 % a 90-100 % si es intermedio/avanzado sin restricción de dedos (fuente 6). Marcar como "criterio del plan" los umbrales 5 % / 2 %.
  - Si no hay revisión, mantener el modelo y mostrar recordatorio.

### Paradas
- Lista "Paradas" en el perfil: inicio, fin (puede quedar abierta = sigue parado), motivo (lesión / enfermedad / viaje / trabajo o exámenes / otro), zona si es lesión.
- Detección: si hay registros y pasan ≥10 días sin ninguno, banner "¿Paraste? Registra la parada" con botón que crea una parada con esas fechas.
- Al volver (según la duración):
  - <7 días: seguir donde iba.
  - 7-20 días: 1 semana de "Reentrada" (Técnica y volumen, hangboard ≤60 %, sin Fuerza máxima) y retomar la fase donde quedó (Hörst: resistencia se pierde tras 7-10 días; Devise: 60 % tras inactividad, fuente 6).
  - 21-27 días: 2 semanas de Reentrada y reiniciar el ciclo actual desde la semana 1.
  - ≥28 días: 2 semanas de Reentrada y reiniciar desde la fase base (4-3-2-1 base o Base técnica para principiante; Hörst: tras ≥4 sem de parón).
  - Motivo lesión: además mantener restricciones de esa zona hasta que se marque "recuperada" en una revisión o en el perfil; hangboard solo Abrahangs.
- Las semanas dentro de una parada se muestran como "Parada" (gris) sin sesiones; solo movilidad opcional. Las salidas a roca del patrón no se colocan durante paradas.
- Color: Reentrada = color de Técnica con borde discontinuo; Parada = gris neutro.

### Corrección sección 11
- Aplicar también a salidas de 1 día: nada de Pesas el día siguiente y Fuerza máxima ≥48 h después del último día de roca (regla 4). Se acepta que cambie el plan respecto a la versión anterior.

## 13. Potencia, dinámicos, coordinación y piernas (añadido 21-dic a pedido de Angel)
Fuente: Excel ajustados por el grupo UNAL a partir de T4C (`Entreno intermedio(5.11-5.13a o V3 a V8)(1).xlsx`, `Entreno novatos (5.10d o V3 y menor).xlsm`, `Parametros.xlsx`, `Evaluacion Libro HORST gente UNAL.xlsx`) + fuente 4 (boulder = esfuerzos máximos cortos anaeróbicos repetidos). Etiqueta en la app: **"programa ajustado del grupo (T4C + UNAL)"**; lo que no tenga respaldo en evidencia.md lleva además "criterio del plan".

### Cuestionario (perfil)
- **Estilo de boulder objetivo**: competencia moderna (dinámicos, coordinación, saltos) / roca clásica (regletas, bloqueos) / ambos. Por defecto: "ambos" si foco boulder o ambos; "roca clásica" si foco roca.
- **Autoevaluación de dinámicos y coordinación**: baja / media / alta (por defecto media).
- **Autoevaluación Hörst (opcional)**: tres totales de 0 a 50: mental, técnica-táctica, física (cuestionario de 30 ítems del libro, el grupo ya la usa). El área con menor total se muestra como "área a priorizar" en el diagnóstico; si mental o técnica-táctica es la más baja, añadir a las sesiones de Técnica una nota de práctica deliberada (lectura de bloque, visualización, rutina pre-pegue).

### Sesión de Fuerza máxima-Poder: alternar énfasis
- Intermedio y avanzado: las sesiones de Fuerza alternan **"Dedos y tracción"** y **"Piernas y potencia"** (como en el Excel: L piernas / X dedos / V piernas y a la semana siguiente al revés). En semanas con una sola sesión de Fuerza, alternar por semana. La parte de boulder casi máximo/límite (30-60 min, 3 min de descanso) es común a ambas.
  - **Dedos y tracción**: hangboard según reglas existentes (o 7 s/53 s ×3, 2-3 series en avanzado/intermedio sin restricción), lunges en campus con pies (6-12 mov ×2-3), dominadas lastradas 3-5 ×3-5 (peso para 7-8 máx), campus ladder solo avanzado.
  - **Piernas y potencia**: arrancada con mancuerna 5-8 ×2-3; peso muerto sumo 10-15 ×2-3 o convencional 3-6 ×2-4 con progresión de series 70 / 80 / 85-90 % (calentar 50-60 %); sentadilla profunda; pantorrilla a una pierna 15-20 ×3-4; "puntitas y sentadilla" 15-20 ×3-4; elevación de punta de pie 1-2 min; caminar en talones 1 min. Si no hay pesas: saltos a cajón, zancadas con salto, sentadilla búlgara y pantorrilla con peso corporal.
- Principiante: no alterna; añade **core en cada sesión de escalada** (programa novatos: elevaciones de rodillas colgado 15-20 ×1-2, supermans 16-20 ×1-2, plancha escaladora 20-30, crunch pies arriba 25-50 ×2-3) y pantorrillas/pie corto en el día de pesas.

### Bloque "Dinámicos y coordinación" (nuevo, en sesiones de escalada)
- Se añade si el estilo objetivo es competencia o ambos, o si la autoevaluación de dinámicos es baja. 15-25 min tras el calentamiento (con el sistema nervioso fresco), antes del trabajo al límite.
- Contenido por nivel:
  - Principiante: dinámicos cortos a presas grandes, saltos al primer agarre controlados, cambios de mano y de pie rápidos, travesía con "toques" (5-8 movimientos ×3-5). Sin campus.
  - Intermedio: dynos y lanzamientos a una mano, saltos "correr y saltar" (run and jump) sencillos, paddle/dobles a presas grandes, movimientos coordinados en volúmenes, pies a la pared en desplome; 3-6 bloques de estilo competencia, máx 4 pegues cada uno, 3 min descanso.
  - Avanzado: lo anterior más dinámicos dobles en campus con presas grandes, saltos con cambio de dirección, "bloques de competencia": 4 min por bloque, mínimo 5 bloques, como en un round (programa de Fran).
- Restricciones: dedos o hombro restringidos → sin dinámicos a presas pequeñas, solo a presas grandes y volúmenes; rodilla o tobillo restringidos → sin saltos ni caídas desde altura (bajar destrepando); principiante → sin campus.
- Potencia complementaria (en la sesión de Fuerza "Dedos y tracción", intermedio/avanzado): dominadas de potencia (al pecho) 5-12 ×1-3; dominadas con cambio de mano / "barra cruzada" 5 por brazo ×3; dominadas con salto 10 ×3 (programa de Fran).
- En fase de Resistencia: el 4x4 de boulder puede hacerse con bloques de estilo competencia (dinámicos y coordinación) si el estilo objetivo lo incluye.

### Movilidad y flexibilidad (reemplaza el contenido genérico de yoga)
- Sesión del grupo (40-60 min): mariposa con contracción-relajación 5/10 (5-10 ×2-3), posición 90/90 (10-15 ×2-3), sentadilla profunda abierta activa 60 s ×2-3, rana con peso 60-90 s ×2-3, tobillo 60 s ×2-3, "wall quack rock" 5 ×2-3, caminar de elefante 5 ×2-3, pancake suave 30-60 s ×2-3, sentadilla cosaca 5 ×1-2, movimiento 90/90 6 ×1-2, plié con agarre de dedos de pie 15 ×1-2, butcher block 60 s ×1-2, crab lift 60 s ×1-2.
- Opcional al final: **agarres específicos** (pinza, regleta 20 mm, roma) 30 s, 3 por mano, 3-4 series, solo intermedio/avanzado sin restricción de dedos.
- Flexibilidad baja → 2 sesiones/semana si hay días; media/alta → 1.

### Revisión de ciclo: batería de tests del grupo (opcional)
- Añadir a la tarjeta de Revisión, en un desplegable "Tests completos (opcional)": carga en roma circular, roma rectangular, pinza, regleta pequeña y regleta 20 mm por mano (izq/der); tiempo de suspensión estática y dinámica (s); sentadilla profunda (sí/no); alcance de brazo arriba der/izq; core: puente (s), plancha lateral (s), crunch en 30 s, plancha (s).
- Unidad seleccionable kg / lb (convertir y guardar en kg).
- Guardar en `revisiones[].tests` (jsonb del perfil). Mostrar evolución simple (último vs anterior) en el diagnóstico. Si la diferencia izquierda/derecha en una prueba de agarre supera 10 %, aviso "asimetría" y sugerencia de priorizar el lado débil en agarres específicos (criterio del plan).

### Perfiles existentes
- No requieren migración de datos: los campos nuevos toman los valores por defecto al cargar y el plan se recalcula solo. Mostrar una vez por perfil un aviso "Nuevo: completa estilo de boulder y dinámicos" con botón que lleva al perfil (marcar como visto en el perfil al guardar).

## 14. Tests guiados, orden de sesión, días bloqueados, cronómetros y novedades (añadido 21-dic a pedido de Angel)

### 14.1 Orden de cada sesión (todas las tarjetas de sesión)
1. **Seguridad y prevención** (primero, siempre visible): reglas de parada, restricciones por lesión de esa persona y prehab de activación (5-10 min) si toca. Si no hay lesiones ni prehab, solo las reglas de parada en una línea.
2. **Calentamiento**.
3. **Test** (solo en la sesión de test, ver 14.2).
4. Bloques principales (dinámicos y coordinación, fuerza, etc.).
5. Cierre (antagonistas, movilidad).

### 14.2 Tests: uno por ciclo y en su propia sección
- **Frecuencia**: un solo día de test por ciclo, en la **primera sesión de escalada de la semana 1 de cada ciclo** (preferir la sesión de Fuerza si existe esa semana; si no, la primera). También tras una reentrada que reinicia ciclo. Quitar el test de las semanas de descarga. Mínimo 4 semanas entre tests. La tarjeta "Revisión de ciclo" pasa a esa misma semana 1 (antes en la descarga) y se rellena con el resultado del test.
- Esa sesión es más corta en volumen: calentamiento → test → solo la mitad del bloque principal (el test ya es un esfuerzo máximo). Sin hangboard adicional ese día.
- **Nueva ruta `#tests`** (pestaña "Tests"): protocolo guiado, cronómetro integrado, registro del resultado e historial con evolución. Sale del formulario de Registro: **Registro queda solo para sesiones** (fecha, tipo de sesión, minutos, RPE, dolor, zona, nota). Los registros antiguos de tipo "Test de dedos" se siguen mostrando en el historial de tests (no migrar datos; leerlos donde corresponda).
- **Protocolo del test de dedos (intermedio/avanzado sin restricción)**, mostrado paso a paso con casillas:
  1. Material: regleta de 20 mm, cinturón o arnés para lastre (o polea con contrapeso si no aguantas tu peso), báscula, cronómetro.
  2. Hazlo descansado: sin escalada intensa en las 48 h previas.
  3. Calentamiento general (10-15 min) + escalada fácil (10 min).
  4. Calentamiento específico en la regleta: suspensiones de 10 s con ~50 %, ~70 % y ~85 % del esfuerzo estimado, 2-3 min de descanso entre cada una.
  5. Posición: agarre de semiarqueo con 4 dedos, brazos extendidos, hombros activos (no colgado de los ligamentos), sin balanceo.
  6. Intentos: empieza con la carga estimada; si aguantas 10 s completos con buena forma, sube 2-5 kg; descanso de 3 min entre intentos; máximo 5 intentos.
  7. Resultado = mayor carga añadida sostenida 10 s completos. Si necesitas asistencia, el resultado es negativo (kg de ayuda).
  8. Para si sientes dolor agudo, chasquido o la forma se pierde.
  La app calcula el ratio (peso + carga)/peso, lo compara con el test anterior y con la referencia aproximada por grado.
- **Principiante**: no hace test máximo. Test de "tiempo máximo colgado en 20 mm con peso corporal" (1 intento, tope 60 s; si no aguanta, pies en una silla y anotar "con apoyo"). Criterio del plan.
- **Dedos restringidos o en rehabilitación**: sin test de dedos; mostrar "pospuesto hasta que la zona esté recuperada".
- **Batería completa del grupo (opcional)** en la misma pestaña, cada prueba con su mini protocolo (mismo calentamiento; 3 min de descanso entre pruebas; mejor de 2 intentos): cargas en roma circular, roma rectangular, pinza, regleta pequeña y regleta 20 mm por mano (polea o dinamómetro de mano, 7-10 s, kg o lb); suspensión estática (tiempo máximo colgado en presa de referencia del muro, ambos brazos); suspensión dinámica (tiempo máximo alternando manos en la presa de referencia, protocolo del grupo, ajustable); sentadilla profunda (sí/no: talones en el suelo, muslos bajo la horizontal 5 s); alcance de brazo (cm); core: puente, plancha lateral y plancha (tiempo máx con buena forma), crunch en 30 s. Etiquetar "protocolo del grupo; ajustable".
- Guardar los tests como registros de tipo test (se mantiene la colección/tabla `logs`: tipo "Test de dedos" con `kg`/`test_kg`, o tipo "Test completo" con los valores en `data`) y además en la revisión del ciclo. No cambiar schema.

### 14.3 Cronómetros (ruta `#crono`, y acceso desde cada test y bloque cronometrado)
- Hasta 4 cronómetros simultáneos en una pantalla (para 2-4 personas con un solo celular), cada uno con nombre (elegir perfil o escribir nombre) y botón grande de inicio/parada (≥ 64 px).
- Modos: cronómetro (sube), cuenta regresiva y **intervalos** con presets: test 10 s (cuenta regresiva 3-2-1 antes), suspensión 7 s / 53 s, Abrahangs 10 s / 20 s ×6, repeaters 7 s / 3 s ×6, 4x4 (4 min de trabajo / 4 min de descanso ×4), bloque de competencia 4 min, descanso 3 min. Preset personalizado (trabajo, descanso, repeticiones).
- Avisos: pitido corto con Web Audio (arrancar el audio en el primer toque) y vibración donde exista (`navigator.vibrate`, en try/catch); cambio de color grande entre trabajo y descanso; números de 48 px o más.
- "Guardar en test": en modo cronómetro de un test por tiempo, botón para guardar el tiempo en el test de esa persona.
- Mantener pantalla encendida con `navigator.wakeLock` si está disponible (try/catch; si no, aviso pequeño). Los cronómetros siguen correctos aunque el navegador congele la pestaña (calcular con marcas de tiempo, no sumando ticks).

### 14.4 Días no disponibles y reprogramación
- En el perfil: lista **"Días que no puedo entrenar"** (fecha o rango corto de hasta 6 días, motivo opcional). Rangos ≥7 días se sugieren como Parada (sección 12).
- En el grid semanal: en cada día con sesión, botón **"No puedo este día"** (y en la cabecera del plan, "Hoy no puedo entrenar"). Crea el bloqueo y reprograma al instante; botón "Deshacer".
- **Reglas de reprogramación** (congruentes con la carga):
  1. Mover la sesión al siguiente día disponible de la misma semana que cumpla: 48 h entre sesiones duras (Fuerza, Potencia-resistencia, Resistencia, Roca), nada duro la víspera de roca, no dos días duros seguidos.
  2. Si no cabe y es la sesión de mayor prioridad de la fase (Fuerza en fase de fuerza, Resistencia en fase de resistencia), reemplazar a la sesión de menor prioridad de la semana.
  3. Si no cabe, se cae; si cae una sesión dura, no se compensa con volumen extra (no amontonar carga). Mostrar en la semana una nota: "Sesión X movida al día Y" o "Sesión X se pierde esta semana; no la recuperes amontonando".
  4. Si el día bloqueado es el día del test, el test pasa a la siguiente sesión de escalada de esa semana o de la siguiente.
  5. Pesas y movilidad: se mueven a un día libre si hay; si no, se caen.
  6. Un día bloqueado que era de roca del patrón quita la roca; si era de una salida planificada, avisar.
- **Mover manual**: botón "Mover a…" en cada sesión: elige día de la semana; la app permite el cambio pero muestra advertencia si rompe alguna regla del punto 1.
- Guardar en el perfil: `bloqueos` (fechas) y `movimientos` (sesión de la semana X movida a fecha Y). Todo en `data` jsonb.

### 14.5 Novedades para perfiles existentes
- Reemplazar el aviso "Nuevo" por un sistema versionado: constante `VERSION_CAMBIOS` (empieza en 2 para este cambio; el aviso anterior de la sección 13 cuenta como versión 1). Cada perfil guarda `cambiosVistos` (número). Perfiles sin el campo: si ya tenían `nuevoVisto` = true → 1, si no → 0.
- Mostrar una tarjeta "Novedades" en el plan con los cambios de cada versión no vista y **qué tiene que hacer la persona**:
  - v1: completa estilo de boulder, dinámicos y autoevaluación (botón → perfil).
  - v2: la prevención va primero en cada sesión; el test es una vez por ciclo con protocolo guiado en la pestaña Tests (botón → Tests); marca los días en que no puedes entrenar (botón → perfil); hay cronómetros para varias personas (botón → Cronómetros); el registro ahora es solo de sesiones.
- Botón "Entendido" marca `cambiosVistos = VERSION_CAMBIOS` y guarda el perfil. Los perfiles nuevos se crean con `cambiosVistos = VERSION_CAMBIOS`.

## 15. Series, repeticiones, intentos y modo entrenar interactivo (añadido 21-dic a pedido de Angel)

### 15.1 Prescripción completa en cada ejercicio
- Todos los ejercicios de todas las sesiones (calentamiento, prevención, bloques principales, cierre, pesas, movilidad, tests) se definen como datos estructurados: nombre, **series**, **repeticiones o tiempo**, **intensidad** (RIR, RPE, % o grado relativo), **descanso**, y "cómo hacerlo" (1-2 frases). Nada de ejercicios sin series/reps.
- Se muestra compacto: "3 × 8-12 · RIR 2 · descanso 90 s"; al tocar el ejercicio se despliega "cómo hacerlo".
- Los rangos de las fuentes se concretan por nivel: principiante = extremo bajo del rango; intermedio = medio; avanzado = alto. En fase de descarga o reentrada, la mitad de las series. Ejemplo: dominadas lastradas T4C 3-5 × 3-5 → principiante no aplica, intermedio 4 × 4, avanzado 5 × 5.
- Calentamiento con dosis explícitas: aeróbico 5 min; movilidad 5 min (lista con reps); 4-6 bloques progresivos ×1 pegue cada uno, 1 min entre ellos; dominadas escapulares 1 × 6-12.

### 15.2 Regla de intentos (boulder y vías)
Mostrar en cada bloque de escalada, con su número concreto (T4C + criterio del plan):
- **Bloques al límite**: máximo 4 pegues por bloque (avanzado 5), 3 min de descanso entre pegues, 3-7 bloques según nivel (principiante 2-3, intermedio 3-5, avanzado 5-7). Si tras 2 pegues no hay progreso (no llegas más alto ni resuelves el movimiento clave): trabaja por partes el movimiento clave (máx 3 intentos del movimiento), haz 1 pegue completo final y pasa al siguiente. Si tras el máximo no sale: márcalo como **proyecto pendiente** (se recuerda en la siguiente sesión de fuerza) y sigue con otro.
- **Casi máximos** (1-3 grados bajo tu límite): máx 3 pegues; si no sale en 3, baja un grado.
- **Técnica y volumen**: 1-2 pegues; si no sale en 2, cámbialo por uno más fácil (lo que importa es la calidad).
- **Dinámicos y coordinación**: 4-6 intentos por movimiento, 1-2 min entre intentos; para cuando la calidad baje.
- **4x4**: si caes, cambia ese bloque por uno más fácil para mantener las 4 vueltas sin parar.
- **Vías**: proyecto 3-4 pegues con 20-30 min; resistencia, 2-3 vías casi máximas con 10 min.
- **Fin de la parte al límite**: cuando 2 pegues seguidos salen peor que el anterior (fatiga) o se acaba el tiempo del bloque.

### 15.3 Modo entrenar (interactivo)
- Botón **"Empezar sesión"** en cada sesión (destacado en la de hoy). Abre una vista paso a paso a pantalla completa (ruta #entrenar) con barra de progreso.
- Paso 1 siempre **Seguridad y prevención**: casilla "Leí las reglas de parada" para continuar; prehab con sus series marcables.
- Cada ejercicio muestra sus series como casillas grandes; al marcar una serie arranca solo el **descanso** del ejercicio (motor de cronómetros de la sección 14, con pitido y vibración); botón "Saltar descanso".
- Campo opcional de carga por serie (kg) en pesas y hangboard; después de la serie, 3 botones rápidos: **Fácil / Justo / Al fallo**. Para la próxima vez la app sugiere la carga: Fácil → +2,5 kg (o +1 rep), Justo → igual, Al fallo → −2,5 kg (autorregulación, fuente 9). Mostrar "Última vez: X kg".
- En bloques de escalada: contador por bloque con botones "+ pegue", "Encadenado ✓" y "Lo dejo"; la regla de intentos se aplica en vivo ("Llevas 2 sin progreso: trabaja el movimiento clave por partes"; al llegar al máximo: "Márcalo como proyecto y sigue"). Los proyectos pendientes se guardan en el perfil.
- Si el ejercicio es por tiempo (suspensiones, planchas, 4x4, bloque de competencia), botón para abrir su cronómetro de intervalos ya configurado.
- Al terminar: resumen (duración real medida, series hechas/planeadas, bloques encadenados), pide RPE (1-10, botones grandes) y dolor (0-10 + zona). Crea el registro de la sesión automáticamente (tipo, minutos reales, RPE, dolor) y guarda la ejecución en `data.ejecucion` del registro (series, cargas, valoraciones, bloques). Se puede editar antes de guardar.
- Progreso a salvo: la sesión en curso se guarda en localStorage (`ep_sesion_activa_<perfil>`) y en el snapshot de recarga en caliente; al volver: "Tienes una sesión a medias: continuar / descartar".
- Funciona con una mano a 360 px: botones ≥ 56 px en esta vista.

### 15.4 Más interacción en el plan
- En el grid semanal: tocar un día abre su sesión; las sesiones ya registradas ese día aparecen con ✓ "hecha"; las pasadas sin registro, "pendiente" con opción de registrar o marcar "no la hice" (no cambia el plan, solo la adherencia).
- Indicador de **adherencia** de la semana y de las últimas 4 semanas (sesiones hechas / planeadas).
- Tarjeta "Hoy" arriba del plan con la sesión del día y el botón "Empezar sesión".

### 15.5 Novedades v3
- Subir `VERSION_CAMBIOS` a 3: "Cada ejercicio trae series, repeticiones y descanso; cada bloque dice cuántos pegues dar y qué hacer si no sale; nuevo modo Empezar sesión con casillas, descansos automáticos y registro al terminar." Botón → plan de hoy.

## 16. Movilidad y flexibilidad disponible para todos (añadido 21-dic a pedido de Angel)
Problema: la movilidad solo aparecía en algunos perfiles. Causas en el código: `quiereYoga` vale falso si el campo falta o es "no", y si la semana no tiene un día libre además del descanso obligatorio, la sesión no cabe ("No cabe el día de yoga…") y desaparece.
- **Por defecto sí**: si el campo falta, `quiereYoga = true`. Solo es falso si la persona eligió "no" explícitamente.
- **Siempre cabe algo**: si no hay día libre para la sesión de movilidad, en vez de quitarla, añadir al final de la sesión de escalada más ligera de la semana un bloque **"Movilidad corta" (20 min)** con los 5-6 ejercicios prioritarios de la rutina del grupo (series/tiempos de la sección 15). Con flexibilidad baja y 2 sesiones previstas, la segunda también pasa a bloque corto si no cabe. Nota en la semana: "Movilidad dentro de la sesión X porque no había día libre".
- **Movilidad suave en día de descanso**: permitido (descanso activo). Botón **"Añadir movilidad este día"** en cualquier día de descanso del grid (y en la tarjeta Hoy si hoy es descanso); crea una sesión de movilidad ese día (guardada en `movimientos`/`extras` del perfil, `data` jsonb) que se puede quitar ("Quitar"). Cuenta en la adherencia solo si se hace. Funciona con "Empezar sesión".
- Movilidad nunca ocupa la víspera de roca con trabajo intenso (ya es suave) y no bloquea el descanso completo obligatorio: si la persona la añade manualmente en el único descanso, se permite con aviso "es suave; mantenla de 30-40 min".
- **Novedades v4** (`VERSION_CAMBIOS` = 4): "Ahora todos pueden hacer movilidad: aparece en tu plan o dentro de una sesión, y puedes añadirla en cualquier día de descanso." Si el perfil tiene `quiereYoga` = falso, la tarjeta trae el botón **"Activar movilidad"** (pone `quiereYoga` = true y guarda).
- En el formulario, la pregunta queda con "Sí" preseleccionado y el texto de ayuda "Recomendado para todos; con flexibilidad baja se programan 2 por semana".

## 17. Fortalecimiento para todos, en gimnasio, casa o parque (añadido 22-dic a pedido de Angel)
Problema análogo a la sección 16: `quierePesas` vale falso si falta y `pesasAcceso` por defecto "no", así que la mayoría no recibe día de fortalecimiento.

### Perfil
- `quierePesas` por defecto **sí** si falta (solo falso con "no" explícito). Texto: "¿Quieres sesiones de fortalecimiento? (recomendado: antagonistas y piernas, T4C)".
- Reemplazar "acceso a pesas" por **"Dónde haces fortalecimiento normalmente"**: `gimnasio` (pesas y máquinas) / `casa_pesas` (mancuernas, kettlebell o bandas) / `casa_sin` (sin material) / `parque` (barras y paralelas: calistenia). Migración del campo antiguo: gimnasio→gimnasio, casa→casa_pesas, no→casa_sin. Guardar en `lugarFuerza` (en `data`); seguir escribiendo `pesasAcceso` equivalente para compatibilidad.

### Elegir lugar por sesión
- En cada sesión de fortalecimiento (y en el bloque "Piernas y potencia" de las sesiones de Fuerza) un selector de 4 botones **Gimnasio / Casa con pesas / Casa sin material / Parque**; por defecto el del perfil. Cambiarlo cambia la lista de ejercicios al instante y se recuerda para esa fecha (`lugares` {fecha: lugar} en `data`). También disponible al inicio de "Empezar sesión".

### Ejercicios por lugar (estructura de la sección 15: series, reps, intensidad, descanso, cómo hacerlo, y además **variante más fácil / más difícil**)
Dosis por fase (como la sección 6): base 3 × 8-12 RIR 2; fase de fuerza 3-4 × 3-5 RIR 2 (en calistenia: variante más difícil que permita 4-6 reps); resistencia/descarga 2-3 × 12-15. Descanso 90 s (fuerza 2-3 min). Siempre: tracción ligera si mañana escala duro.
- **Gimnasio**: sentadilla con barra o goblet; peso muerto rumano; press banca o con mancuernas; press militar; remo con mancuerna; fondos; rotación externa con polea o banda; Y-T-W con mancuernas ligeras; core: hollow, rueda abdominal, elevaciones de piernas colgado.
- **Casa con pesas**: sentadilla goblet; peso muerto rumano con mancuernas; sentadilla búlgara con mancuernas; flexiones (lastre en mochila si sobran reps); press de hombro con mancuernas; remo con mancuerna apoyado; rotación externa con banda; Y-T-W boca abajo con botellas o mancuernas ligeras; core: hollow, dead bug, plancha lateral.
- **Casa sin material**: sentadilla búlgara con pie en silla; sentadilla con tempo 3-1-1; puente de glúteo a una pierna; zancadas atrás; flexiones (progresión: inclinadas → normales → diamante → pies elevados); pike push-up; fondos en silla firme; remo con toalla en puerta cerrada (comprobar que la puerta aguanta); rotación externa con toalla o banda; Y-T-W boca abajo sin peso; core: hollow, dead bug, plancha lateral; pantorrilla a una pierna en escalón.
- **Parque (calistenia)**: dominadas o remo australiano en barra baja (ligero si mañana escala); fondos en paralelas; flexiones; sentadilla búlgara en banca; pistol asistida sujetándose a un poste; saltos a banca o cajón (potencia, 3-5 × 3-5); zancadas con salto; core: elevaciones de piernas colgado, L-sit en paralelas (progresión tuck → una pierna → completo); avanzado: tuck front lever 3-5 × 5-10 s.
- Pie plano (si aplica): pie corto 3 × 30 s y elevaciones de talón, en todos los lugares.
- **Progresión** (autorregulación, fuente 9): si llegas al tope del rango con RIR ≥ 2 en todas las series → la próxima vez sube carga (2,5 kg) o pasa a la variante más difícil; si no completas el mínimo → variante más fácil. En modo entrenar, los botones Fácil/Justo/Al fallo sugieren esto también para calistenia ("Próxima vez: variante más difícil").
- **Restricciones por lesión** sobre estas listas: hombro → sin fondos, pike push-up ni dominadas lastradas (remo y rotadores sí); codo → sin dominadas ni fondos, remo ligero; muñeca → flexiones sobre puños o agarres neutros; rodilla → sin saltos, pistol ni zancadas con salto (puente y sentadilla parcial); tobillo → sin saltos; espalda baja → sin peso muerto (puente de glúteo y dead bug).

### Que nunca falte
- 1 sesión por semana (con el cierre de antagonistas en escalada suma las 2 de T4C). Si no hay día libre válido (no víspera de Fuerza/Roca, no día después de roca), añadir **"Fortalecimiento corto" (20-25 min)**: piernas + antagonistas + core, 2 series, al final de la sesión de escalada más ligera, con nota.
- Botón **"Añadir fortalecimiento este día"** en días de descanso (aviso si es víspera de sesión dura o de roca, y no permitido el día después de una salida de ≥2 días), con "Quitar"; usa `extras` igual que la movilidad (`k:'pesas'`).
- Semanas de exámenes: opcional "Fortalecimiento en casa 25 min" si el perfil lo quiere (no obligatorio).

### Novedades v5
- `VERSION_CAMBIOS` = 5: "Ahora todos tienen fortalecimiento y puedes hacerlo en gimnasio, en casa (con o sin pesas) o en el parque con calistenia; cada ejercicio trae su variante más fácil y más difícil." Botones **"Activar fortalecimiento"** (si `quierePesas` es falso) y **"Elegir dónde lo hago"** (lleva al perfil, al campo de lugar).

## 18. Metas de fuerza transferibles: progresiones por etapas (añadido 22-dic a pedido de Angel)
Opcional, por perfil. Fuente: T4C (ejercicios avanzados de fuerza límite: dominadas a un brazo, bloqueos a un brazo, "steep wall lock-offs", Frenchies), fuente 1/2/3 (la fuerza de dedos es el predictor principal; la tracción complementa), fuente 9 (autorregulación). Umbrales de entrada/avance = **criterio del plan** (marcar así).

### Perfil: "Mis metas de fuerza"
- Interruptor `metasFuerza` (por defecto no). Al activarlo, elegir progresiones (casillas) y anotar el nivel actual:
  - Dominadas estrictas máximas (reps); dominada con lastre: mejor serie reciente (kg × reps); bloqueo a un brazo arriba (s, opcional).
  - Sentadilla a una pierna: nivel actual (búlgara sin peso / búlgara con peso / pistol a banca / pistol asistida / pistol completa / pistol con lastre).
  - Opcional: salto largo (cm), L-sit (s).
- La app asigna la **etapa inicial** de cada progresión con esos datos y la guarda en `progresiones` {id: etapa} (en `data`). Botones "Subir etapa" / "Bajar etapa" manuales.
- Elegibilidad por progresión (si no cumple, la casilla aparece deshabilitada con el motivo): tracción a un brazo → intermedio/avanzado, ≥2 años escalando, codo, hombro y dedos sin restricción ni vulnerabilidad (el lastre ≥ +30 % del peso corporal × 3 es el criterio para pasar a la etapa 3, no para entrar; corregido 22-dic); tren inferior unilateral, pie alto y talón → rodilla (y espalda baja para peso muerto) sin restricción; pliometría → rodilla y tobillo sin restricción (principiante solo etapa 1); compresión → sin restricción de espalda baja.

### Progresiones (cada etapa con series × reps/tiempo, descanso, cómo hacerlo, variantes por lugar y criterio para avanzar)
**Tracción a un brazo (TR)** — descanso 3 min; máx 2 veces por semana; nunca la víspera de Fuerza o roca.
1. Dominadas estrictas 3 × máx-2 → avanzar con 3 × 8.
2. Dominadas con lastre 4-5 × 3-5 (RIR 2) → avanzar con 3 × 3 a +30 % del peso corporal.
3. Bloqueos a un brazo 3-5 × 5-10 s por brazo a 90°, luego 120°, luego arriba (asistir con la otra mano en una toalla si hace falta) → avanzar con 3 × 10 s arriba sin asistencia.
4. Excéntricas a un brazo 3-4 × 2-3 por brazo, bajada de 3-5 s → avanzar con bajada controlada de 5 s completa.
5. Archer / typewriter 3-4 × 3-5 por lado → avanzar con 3 × 5 limpias.
6. Dominada a un brazo asistida (toalla o banda; la mano de ayuda cada vez más abajo) 4-5 × 1-3 → avanzar con 3 × 1 con ayuda mínima.
7. Dominada a un brazo 3-5 × 1-2 por brazo.
- En muro (si hay desplome): "bloqueos en muro desplomado" (toques) 2-5 × 6-12 y Frenchies 2-3 series, como alternativa en etapas 2-4.
- Parque: barra; casa: barra de puerta (comprobar anclaje) o toalla; gimnasio: barra + cinturón de lastre.
- Regla de dolor: dolor en codo (cara interna o externa) u hombro → bajar una etapa y avisar; si persiste, quitar la progresión y marcar zona vulnerable.

**Una pierna (UP)** — descanso 2 min.
1. Búlgara sin peso 3 × 8-12 → 2. Búlgara con peso 3 × 5-8 (mancuernas o mochila) → 3. Pistol a banca/cajón 3 × 5 por pierna → 4. Pistol asistida (poste o TRX) 3 × 3-5 → 5. Pistol completa 3 × 3-5 → 6. Pistol con lastre 3 × 3-5. Avanzar con el tope de reps en todas las series y buena técnica (rodilla alineada).

**Pie alto (PA)** — step-up sin impulso de la pierna de abajo, 3 × 6-8 por pierna: 1. cajón a la altura de la rodilla → 2. por encima de la rodilla → 3. por encima con carga. Transferencia: subir con un pie alto y cargar el peso sobre él.

**Talón y cadena posterior (TC)** — 1. Puente de glúteo a una pierna 3 × 10-12 → 2. Peso muerto rumano a una pierna 3 × 8 (sin peso, luego con peso) → 3. Curl nórdico excéntrico asistido (banda o manos) 3 × 3-5 → 4. Curl nórdico excéntrico completo 3 × 3-5. Casa/parque: curl con deslizador o toalla. Transferencia: ganchos de talón.

**Pliometría (PL)** — siempre al inicio del fortalecimiento, fresco; máximo 40 contactos por sesión; descanso 90-120 s. 1. Saltos a cajón bajo 3-5 × 3 → 2. Salto largo 3 × 3 + saltos laterales 3 × 4 por lado → 3. Saltos con cambio de dirección y "correr y saltar" a una marca 3 × 3 → 4. Saltos de profundidad bajos 3 × 3 (solo avanzado). Pogo (saltos de tobillo) 2 × 15 como calentamiento.

**Compresión de cadera (CC)** — 1. Elevaciones de rodillas colgado 3 × 10-15 → 2. Elevaciones de piernas rectas 3 × 6-10 → 3. Pies a la barra 3 × 5-8; en paralelo: L-sit (encogido → una pierna → completo) 3 × 10-20 s y elevaciones en pica sentado 3 × 8-10. Transferencia: mantener la cadera pegada en desplomes y ganchos de punta.

### Dónde aparecen
- Con `metasFuerza` activo, la sesión de fortalecimiento sustituye sus ejercicios genéricos equivalentes por: pliometría (si elegida) al inicio → 1 progresión de tracción → 1-2 de tren inferior → compresión, y mantiene antagonistas (empuje y rotadores) y core. Duración total ≤ 60 min; si se pasa, rotar las de tren inferior entre semanas.
- La sesión de Fuerza "Dedos y tracción" usa la etapa de TR en lugar de las dominadas lastradas genéricas (cuenta para el máximo de 2 por semana). "Piernas y potencia" usa UP/PA/TC/PL en lugar de las genéricas.
- Fase de resistencia, descarga y reentrada: progresiones en **mantenimiento** (misma etapa, mitad de series). Exámenes: opcional en casa.
- Modo entrenar: tras cada progresión, si marcas "Fácil" en todas las series dos sesiones seguidas y cumples el criterio de avance → aviso "Listo para la etapa X" con botón "Subir etapa"; "Al fallo" dos veces seguidas → sugerir "Bajar etapa".
- Diagnóstico: tarjeta "Metas de fuerza" con la etapa actual de cada progresión y su siguiente objetivo; nota fija: "La fuerza de dedos sigue siendo la prioridad; estas metas complementan (fuentes 1-3)".

### Novedades v6
- `VERSION_CAMBIOS` = 6: "Nuevo (opcional): Metas de fuerza transferibles, con progresiones por etapas hacia la dominada a un brazo, la pistol, el pie alto, el gancho de talón, la pliometría y la compresión de cadera." Botón "Configurar mis metas" (→ perfil); a quien no cumpla los criterios de tracción, mostrar el motivo.

## 19. Modo sin muro y metas personales para todos (añadido 22-dic a pedido de Angel)
Aplica a perfiles nuevos y existentes. Umbrales sin fuente en evidencia.md = **criterio del plan** (marcar así). Base de evidencia: Hörst (la resistencia se pierde tras 7-10 días sin escalar; la fuerza se mantiene mejor), fuente 6 (cargas bajas en hangboard seguras, 60 % tras inactividad), fuente 9 (autorregulación), fuentes 1-3 (dedos = predictor principal). Principio general de mantenimiento (criterio del plan): conservar la **intensidad**, bajar el **volumen** a ~1/2 y la frecuencia a 2-3 sesiones/semana.

### 19.1 Periodos sin muro
- En el perfil, en la lista "Paradas" (sección 12) se añade el tipo de parada: `tipo: 'parada'` (por defecto, comportamiento actual) o `tipo: 'sinmuro'` = "Sin muro: sigo entrenando". Los registros existentes sin `tipo` cuentan como `'parada'`.
- Campos extra del periodo sin muro: equipo disponible (casillas: tabla colgante portátil, bloque de levantamiento / no-hang con peso, barra de dominadas, pesas o mochila con peso, banda elástica, nada) y lugar (casa / parque / ambos); "¿podré ir a roca?" (sí/no; si sí, el patrón de roca se mantiene en ese periodo).
- El aviso de ≥7 días bloqueados (sección 14.4) y el banner "¿Paraste?" ofrecen las dos opciones: "Parada" o "Sin muro".
- Las semanas sin muro se muestran con color propio (Técnica con trama punteada o similar, distinto de Parada y Reentrada), rótulo "Sin muro", y **no avanzan** la posición en el ciclo (igual que paradas).

### 19.2 Sesiones sin muro (sustituyen a las sesiones de escalada de esos días; mismos días del perfil, máximo 3 por semana; mantener 48 h entre SM-A y otra sesión dura)
Cada ejercicio con la estructura de la sección 15 (series × reps/tiempo, intensidad, descanso, cómo hacerlo, variante fácil/difícil) y variantes por equipo. Orden de la sección 14.1 (prevención y calentamiento primero).
- **SM-A Dedos y tracción** (1-2 por semana): 
  - Con tabla: colgadas máximas 10 s, 5 × (descanso 3 min) a ~80-90 % de la carga habitual (si no hay test reciente, regleta 20 mm con la carga del último test −10 %); principiante: Abrahangs/colgadas 10 s al 40-60 % (fuente 6).
  - Con bloque no-hang: levantamientos 10 s por mano, 5 × por mano, carga del último test de un brazo o empezar ~40 % del peso corporal por mano y autorregular (Fácil/Justo/Al fallo).
  - Sin nada: colgadas en barra con agarre en toalla o en la parte plana de la barra 3-5 × 10 s; pinzas con un libro o garrafa (2-4 × 20 s por mano); rollos de dedos con mochila 3 × 15 (salud de flexores). Nota: "Sin tabla no se mantiene del todo la fuerza de dedos; compra o improvisa una tabla si el periodo pasa de 3 semanas" (criterio del plan).
  - Tracción: la etapa de sección 18 si tiene metas de fuerza; si no, dominadas 3-4 × 3-6 (lastre con mochila si hace más de 8) y bloqueos 3 × 5 s a 90°.
  - Antagonistas: flexiones 3 × 10-15, rotadores con banda 2 × 15.
- **SM-B Capacidad y resistencia** (1 por semana; omitir en fase de fuerza si solo hay 2 sesiones): con tabla repetidores 7 s / 3 s × 6 al 50-60 %, 3-5 series, 3 min; sin tabla circuitos en barra (colgadas 20-30 s + dominadas lentas + elevaciones de rodillas) 3-4 vueltas; core 10 min (sección 17).
- **SM-C Piernas, potencia y movimiento** (1 por semana): pliometría y una pierna (sección 18, o la versión genérica de la sección 17), compresión de cadera y **trabajo de movimiento sin muro**: 
  - Pies precisos: subir escaleras o un bordillo apoyando solo la punta, sin ruido, 3 × 1 min.
  - Equilibrio: sobre una pierna en bordillo o slackline, ojos abiertos y luego cerrados, 3 × 30 s por pierna.
  - Cadera a la pared: de pie, girar cadera hacia una pared simulando drop knee y gancho de punta en el suelo (pica sentado), 2 × 8 por lado.
  - Visualización: repasar mentalmente un proyecto o vía, movimiento a movimiento, 5-10 min (criterio del plan).
  - Si hay parque con estructuras: travesía baja en barras o muros de piedra solo si es seguro y a baja altura.
- Movilidad (sección 16) disponible igual que siempre; recomendarla 1-2 veces por semana en sin muro.
- Si "¿podré ir a roca?" = sí: los días de roca se mantienen y SM-A no puede ir la víspera.

### 19.3 Regreso al muro (después de un periodo sin muro, según duración)
- <14 días: seguir donde iba, con la primera semana de escalada al ~70 % del volumen de bloques/vías (intensidad normal).
- 14-27 días: 1 semana de Reentrada (sección 12) y retomar la fase donde quedó.
- ≥28 días: 2 semanas de Reentrada y retomar la fase donde quedó (no reiniciar desde base, porque mantuvo fuerza), salvo que no tuviera tabla ni bloque: entonces aplicar la regla de paradas ≥28 días.
- Mostrar el motivo ("Vuelves de 3 semanas sin muro: …").

### 19.4 Metas personales para todos ("Mis metas", ruta `#metas`, también accesible desde perfil y diagnóstico)
Una pantalla con tres secciones; todas opcionales y por perfil, guardadas en `data`:
1. **Grado objetivo** (`metaGrado`): boulder (V) y/o roca (5.x), fecha objetivo opcional.
   - La app compara con el grado actual (última revisión) y muestra cuántos grados faltan y una estimación orientativa (criterio del plan: principiante ~1 grado cada 2-3 meses, intermedio cada 4-6, avanzado cada 6-12; si la fecha exige más, aviso "Meta ambiciosa: considera mover la fecha"). 
   - **Pirámide** (pirámide de encadenes, criterio de uso común en el libro de Hörst/T4C; marcar "criterio del plan" si no está en evidencia.md): para el grado objetivo G → 1 × G, 2 × G−1, 4 × G−2, 8 × G−3 (boulder: misma idea con V). Casillas que se llenan con encadenes. Registrar encadene: botón "Encadené" en la pirámide (grado, nombre opcional de bloque/vía, fecha, estilo: a vista / flash / trabajado) → guarda en `encadenes` (lista en `data`). También desde el registro de sesiones de roca/boulder.
   - Si la base de la pirámide está incompleta, el plan sugiere en las sesiones de volumen/técnica "Prioriza encadenar G−2/G−3" y en roca "proyectos sugeridos: G−1".
   - Al cumplir la pirámide: "Listo para proyectar G".
2. **Metas de fuerza** (sección 18, se mueve aquí; el perfil enlaza a esta sección; mantener las mismas claves).
3. **Movimientos de escalada** (`metasMov`: lista de ids, máximo 2 activas; `movEtapas` {id: etapa}). Catálogo:
   - Dinámico / lanzamiento, gancho de talón, gancho de punta, drop knee y bicicleta, mantle (salir a placa), regletas, romos, pinzas, desplome, placa (pies y equilibrio), lectura y a vista (on-sight), chapar y cair (miedo a caer, solo roca/vías).
   - Cada movimiento con 3 etapas y criterio (criterio del plan):
     1. Aprender: 3-5 bloques **2 grados por debajo** del máximo que obliguen el movimiento, 3 intentos máx por bloque, foco en la técnica (indicar las 2-3 claves técnicas del movimiento) → avanzar con 5 encadenes del movimiento registrados.
     2. Consolidar: 3-4 bloques **1 grado por debajo**, 4 intentos → avanzar con 5 encadenes.
     3. Aplicar: 1-2 bloques/vías al grado máximo o proyecto que lo exijan, en sesiones de fuerza o roca → meta cumplida (botón "Cumplida" → elegir otra).
   - Caída (chapar y caer): progresión de caídas controladas con compañero (top-rope → caída corta con chapa a la cintura → caída con chapa a los pies), 3-5 caídas por sesión, solo en roca/vías y con asegurador experimentado.
   - Dónde: los movimientos elegidos se insertan en el bloque de técnica/dinámicos de la sección 13 (después del calentamiento, 15-20 min) de 1-2 sesiones por semana, sin sumar tiempo total (sustituyen parte del volumen genérico). En modo entrenar, botón "Lo encadené" por bloque suma al contador. Fase sin muro: solo visualización y drills sin muro.
   - Sugerencia automática: si la autoevaluación (sección 13) marca un estilo como débil, proponer ese movimiento al abrir "Mis metas".
- Diagnóstico: tarjeta "Mis metas" con el resumen (grado y pirámide, etapas de fuerza, movimientos activos y siguiente criterio); nota fija: "La fuerza de dedos sigue siendo la prioridad".

### 19.5 Novedades v7 y datos
- `VERSION_CAMBIOS` = 7: "Nuevo: Modo sin muro para vacaciones (registra un periodo 'Sin muro' en Paradas y el plan cambia a sesiones en casa o parque, con regreso gradual)" con botón → perfil (paradas); "Nuevo: Mis metas (grado objetivo con pirámide, metas de fuerza y movimientos de escalada)" con botón → `#metas`.
- Todo en `data` jsonb; no cambiar schema, claves existentes ni mapeo. Perfiles sin estos campos: plan idéntico al anterior (comprobar con un test).
- CSV: añadir columnas al final, opcionales: `meta_grado_boulder`, `meta_grado_roca`, `encadenes_total`. No cambiar las existentes.

## 20. Auditoría fase 4: UX/UI, errores y seguridad (22-dic, a pedido de Angel)
Hallazgos verificados con Playwright a 360 px (modo local) y lectura del código y del schema. Mantener intactos almacenamiento, claves de `data`, ids de campos, schema y mapeo.

### 20.1 UX/UI
- U1 **Crear perfil es una página de ~6.600 px con 69 campos.** Convertir la creación en un asistente de 4 pasos con barra de progreso ("Paso 1 de 4") y botones Atrás/Siguiente: (1) Tú: nombre, peso, años, grados, foco; (2) Tu semana: días de gimnasio, frecuencia y días de roca, fecha de inicio; (3) Salud: lesiones por zona, flexibilidad; (4) Preferencias: estilo de boulder, dinámicos, fortalecimiento/lugar, movilidad, pie plano, peso, notas. Botón "Crear mi plan" desde el paso 2 (el resto con valores por defecto). Las listas avanzadas (salidas planificadas, paradas/sin muro, días que no puedo entrenar, meses de exámenes, autoevaluación, test de dedos, dominadas) NO van en la creación: en "Perfil" (edición) van como secciones plegables (`<details>`) con título claro, cerradas por defecto salvo que tengan datos.
- U2 **Validación lejos del campo:** el error "Indica un peso válido" aparece al final del formulario mientras el campo está arriba. Mostrar el error junto al campo (aria-describedby, `aria-invalid`), hacer scroll y foco al primer campo inválido; en el asistente, validar al pulsar Siguiente.
- U3 **El scroll no vuelve arriba** al cambiar de pestaña o tras guardar (queda en scrollY≈5.900 tras crear perfil). Al cambiar de ruta: `scrollTo(0,0)`; tras guardar perfil: ir a #plan arriba.
- U4 **Días pasados:** al crear un perfil a mitad de semana, el plan muestra sesiones en días anteriores a la fecha de inicio (incluido el test del lunes ya pasado). Días anteriores a la fecha de inicio: mostrar "Antes de empezar" sin sesión; el test del ciclo 1 va a la primera sesión de escalada en o después de la fecha de inicio. Ocultar "No puedo este día" en días pasados.
- U5 **Semana muy alta:** cada día tiene 1-3 botones secundarios a ancho completo. Sustituir por un botón pequeño "⋯" por día que abre un menú (No puedo este día, Mover a…, Añadir movilidad, Añadir fortalecimiento). Accesible (botón con aria-label "Opciones del lunes 21").
- U6 **Navegación en 2 líneas** (6 pestañas) a 360 px. En pantallas <600 px usar barra inferior fija con 5 entradas: Plan, Registro, Metas, Tests, Más (Más = Perfil, Cronómetros, Copia de seguridad, Ayuda). En escritorio puede seguir arriba. Respetar `env(safe-area-inset-bottom)` en iPhone.
- U7 **Plan de ~19.000 px.** Orden: tarjeta Hoy → semana → (plegables, cerrados por defecto) Diagnóstico, Leyenda de colores, Reglas de parada (esta última visible en una línea con enlace "ver"). Novedades siempre arriba mientras haya pendientes.
- U8 **Primera vez:** pantalla breve "Cómo funciona" en 3 pasos (Crea tu perfil → Cada día mira "Hoy" y pulsa Empezar sesión → Al terminar registra cómo te fue; el plan se ajusta) y botón "?" en la cabecera para volver a verla. Guardar `ayudaVista` en localStorage (no en el perfil).
- U9 **Login:** botón mostrar/ocultar contraseña; mínimo 8 caracteres (texto y validación); una línea de por qué se pide cuenta.
- U10 Revisar contraste de botones deshabilitados y que todos los botones tengan texto o aria-label. Toast no debe tapar botones: colocarlo encima de la barra inferior.

### 20.2 Seguridad (lo que se puede hacer desde el código)
- S1 **Librería al día y con integridad:** supabase-js 2.119.2 → 2.121.0 (última en npm), con `integrity="sha384-8iyj9fdzaHyaEbnrpV+/XO7DfQDpyCLUCXjvf8ZUSCdo2V6Tl2aFEkgp+PKsaN+p"` y `crossOrigin="anonymous"` en el `<script>` dinámico (hash calculado del archivo dist/umd/supabase.js del paquete npm). Si cambia la versión, recalcular.
- S2 **Cabeceras por meta:** `<meta http-equiv="Content-Security-Policy">` con: default-src 'self'; script-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net https://challenges.cloudflare.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data:; connect-src 'self' https://*.supabase.co wss://*.supabase.co; frame-src https://challenges.cloudflare.com; base-uri 'none'; form-action 'self'; object-src 'none'; upgrade-insecure-requests. Y `<meta name="referrer" content="no-referrer">`. Marcar la línea con el comentario `<!-- CSP-GITHUB-PAGES -->` en la misma línea (el artifact de Claude la quita al publicarse).
- S3 **Errores sin detalles internos:** `errMsg` y `authMsg` nunca devuelven el mensaje crudo del servidor; mensajes genéricos en español ("No se pudo guardar. Intenta de nuevo; si sigue, avisa al administrador del grupo."), detalle solo en `console.warn`. El mensaje de "faltan tablas" también genérico para el usuario.
- S4 **Límite de intentos de login (cliente, además del límite del servidor):** tras 5 fallos de entrar en 15 min en este navegador, bloquear el botón 1 min; cada bloqueo siguiente dobla (máx 15 min). Mostrar cuenta regresiva. Igual para "Olvidé mi contraseña" (máx 3 en 15 min). Guardar en localStorage `ep_auth_intentos`.
- S5 **Protección contra bots:** (a) campo trampa invisible (honeypot) en crear cuenta y recuperar contraseña: si viene lleno, no enviar y mostrar éxito falso; (b) si `PLAN_CONFIG.captchaSiteKey` existe, cargar Cloudflare Turnstile (https://challenges.cloudflare.com/turnstile/v0/api.js) y enviar `options.captchaToken` en signInWithPassword, signUp y resetPasswordForEmail; renovar el token tras cada intento. Sin la clave, todo funciona como hoy.
- S6 **Copia de seguridad del usuario:** en Más → "Copia de seguridad": "Descargar mis datos (JSON)" (perfiles y registros de la cuenta o del navegador, con fecha en el nombre) y "Restaurar desde archivo" (valida estructura, pide confirmación, no borra lo existente: añade o actualiza por id). Recordatorio suave en el plan si pasaron >30 días desde la última descarga (fecha en localStorage). En el artifact de Claude las descargas no funcionan: si `window.claude` existe, ocultar el botón de descargar o mostrar el JSON para copiar.
- S7 **Escapado:** revisar que todo texto ingresado por usuarios (nombres, notas, motivos, nombres de vías) pase por `esc()` en cada `innerHTML`, incluidos atributos. Añadir test que cree un perfil con `<img src=x onerror=alert(1)>` en nombre y notas y verifique que no se crea ningún `img`.
- S8 **Borrar lo que no se usa:** funciones, constantes, CSS y rutas sin referencias en index.html (verificar con grep antes de borrar; no tocar nada exportado a los tests). `config.example.js` se queda (documentación).
- S9 **Tests en el repositorio:** copiar los tests de lógica en node a `tests/` con rutas relativas (sin /tmp) y un `tests/run.sh`; workflow `.github/workflows/tests.yml` que los corre en cada PR (Node LTS, sin dependencias). Workflow `.github/workflows/backup.yml` semanal (y manual): si existen los secretos `SUPABASE_DB_URL` y `BACKUP_PASSPHRASE`, corre `pg_dump` (contenedor postgres:17) de las tablas `athletes` y `logs`, lo cifra con `gpg --symmetric --cipher-algo AES256` y lo sube como artifact con retención 30 días; si faltan secretos, termina con un aviso sin fallar. Nunca imprimir los secretos.
- S10 **schema.sql:** añadir `revoke all on public.athletes, public.logs, public.v_carga_semanal, public.v_tests_dedos from anon;` (explícito: sin sesión no hay acceso).

## 21. "Hoy estoy en roca" (añadido 28-dic a pedido de Angel)
- **Problema:** la tarjeta Hoy solo mostraba roca si el día estaba en el patrón (frecuencia + días de salida) o en "Salidas planificadas"; no había forma de marcarla el mismo día.
- **Uso:** botón "Hoy estoy en roca" en la tarjeta Hoy, para cualquier perfil (también en descanso, día bloqueado o parada). No aparece antes de la fecha de inicio ni el día del evento. Con roca, la tarjeta muestra la sugerencia con su motivo, qué hacer y tres objetivos: Proyecto / Volumen / Suave. Se puede quitar o deshacer.
- **Sugerencia (criterio del plan), la primera que aplique:**
  1. Suave: dolor > 3/10 registrado hoy o ayer, parada, dedos restringidos, evento en 2 días o semana de evento/puesta a punto, poco tiempo, reentrada, descarga, tercer día seguido de roca o más.
  2. Volumen: ayer hubo roca o sesión dura (manda lo registrado; sin registro, lo planificado salvo "No la hice").
  3. Proyecto: el resto.
- **Resto de la semana:** los días anteriores no cambian de sesión. La sesión de hoy se recoloca con las reglas de 14.4; con roca quedan máximo 2 sesiones de gimnasio (sección 11); al día siguiente no hay Fuerza ni pesas (48 h) ni otra sesión dura: se mueven o pasan a Técnica. La salida del patrón de esa semana se mantiene y, si es contigua, se renumera (día 2, día 3).
- **Datos:** `rocaHoy` (lista de {fecha, obj}) dentro de `data`; sin cambios de schema. Perfiles sin marcas: plan idéntico. `VERSION_CAMBIOS` = 8.

## 22. Cambiar un descanso por una sesión de muro (añadido 29-dic a pedido de Angel)
- **Problema:** un día de descanso solo permitía añadir movilidad o fortalecimiento, no una sesión de escalada.
- **Uso:** en la tarjeta Hoy y en el menú ⋯ de cualquier descanso de hoy en adelante: fuerza, resistencia o técnica en muro. "Volver a descanso" y "Deshacer" lo revierten. En un día sin muro se usa la sesión sin muro equivalente; en semanas de poco tiempo, la versión corta.
- **Carga de la semana:** los días anteriores no cambian de sesión. (1) Si más adelante hay una sesión igual, se adelanta y su día pasa a descanso. (2) Si no, y se superan 3 sesiones de escalada (2 con roca), sale la posterior de menor prioridad. (3) Si al día siguiente quedaba otra sesión dura, se mueve o baja a técnica (48 h). Lo que no se pueda resolver (ayer duro, víspera de roca, descarga, único descanso) se avisa sin impedirlo.
- **Datos:** `muro` (lista de {fecha, k}) dentro de `data`; sin cambios de schema. Perfiles sin marcas: plan idéntico. `VERSION_CAMBIOS` = 9.
