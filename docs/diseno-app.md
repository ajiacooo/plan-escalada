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
