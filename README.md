# ComeSano v3.13.3 · Prototipo navegable de alta fidelidad

**Demo en línea:** https://comesano-arequipa.netlify.app/

**Curso:** Análisis y Diseño de Software · NRC 40441 · Universidad Continental · Docente: Cornejo Arismendi, Víctor Alfonzo  
**Integrantes:** Lima Chamorro, Poul Fernando · Mamani Canaza, Mirian Nicol · Vicente Machaca, Kandy Jennyfer

## Novedades de la v3.9

- 91 recetas (20 nuevas: aguadito, arroz tapado, cau cau, chairo, queso helado, picarones, humitas, chicha morada, bistec a lo pobre, entre otras).
- Fotos reales en 73 platos (en la v3.13.1 se quitaron las fotos cuyo archivo mostraba otro plato o una variante extranjera) (Wikimedia Commons, con autor y licencia en «Créditos de fotos y precios»).
- Precios de mercados de Arequipa con su fuente (mercado San Camilo, 22 de noviembre de 2026, en la v3.13.0) y carga de reportes SISAP-MIDAGRI en CSV.
- Recetas corregidas: ingredientes que faltaban en la lista (ajo, cebolla, pan, galletas, maní) y recetas tradicionales ajustadas (adobo con ají panca, ají de gallina con pan, ocopa con maní y galleta).
- Se quitaron ingredientes repetidos.

### Versión 3.13.3 (precios oficiales SISAP-MIDAGRI, sugerencia del docente)
- **46 productos con el precio oficial del SISAP-MIDAGRI**: promedio de los mercados minoristas de Arequipa del 2 de diciembre de 2026 (reporte «Min. Prec. Prom.», elaboración MINAGRI-DGESEP-DEIA). Incluye pollo, res, cerdo, huevo, leche evaporada, arroz, fideos, azúcar, menestras, papas, tubérculos, verduras y frutas.
- Cada precio muestra en *Mis precios* su fuente, la fecha y la variedad del reporte (por ejemplo, «Papa yungay» o «Ají escabeche»).
- Los productos que el SISAP no publica (especias, lácteos, embutidos, pescado, etc.) conservan el precio del mercado San Camilo o el de referencia.
- La fecha de los precios en resultados y fichas ahora dice «SISAP-MIDAGRI, 2 dic 2026».

### Versión 3.13.2 (revisión completa antes de la entrega)
- **144 recetas** (43 nuevas desde la 3.13.0): ahora **todos los ingredientes del buscador tienen al menos una receta** (antes 91 no tenían ninguna). Ejemplos: acelga con huevo, jugo de naranja y zanahoria, kiwicha y cañihua con leche, coliflor gratinada, queque de plátano, hamburguesa casera, salchipapa, seco de cordero, sardina con sarza, crema de poro, frejol negro y panamito, tofu saltado, mote con queso, granola casera, ensalada de frutas de estación.
- **Variantes de ingredientes**: elegir papa canchán, aceituna negra, ajo poro, lima o pasta de tomate cuenta como tener papa, aceituna, poro, limón o tomate.
- **Botón «Saltar guía» más grande** y opción **«Saltar e ir al buscador»** en la bienvenida.
- Señales de los pasos: «polvo de hornear» ya no se confunde con usar el horno.
- Se quitaron del buscador el bicarbonato y el caldo en cubo (ninguna receta los usa).

### Versión 3.13.1 (revisión del equipo antes del examen final)
- **Buscador protagonista**: el cartel de arriba ahora es una sola línea y el campo de búsqueda es más grande y está a la vista, también en laptop.
- **Textos desbordados**: el aviso «¡Listo para buscar!» heredaba letra espaciada y sin salto de línea de otra regla con el mismo nombre; corregido. Más espacio al final para que la barra verde no tape contenido.
- **Compras y costo en una sola sección**: antes había «Lista de compras» y «Costo» por separado y parecían repetidos.
- **Medidas caseras** junto a los gramos (tazas, unidades, dientes, atados, cucharadas) para quien no tiene balanza.
- **10 recetas nuevas** (101 en total): chicharrón de cerdo, de pollo y de pescado, sancochado, seco de pollo, huevos revueltos con tomate, tallarín saltado, arroz a la cubana, pepián de choclo y caldo de gallina.
- **Fotos revisadas**: se quitaron 8 fotos cuyo archivo de Wikimedia mostraba otro plato o una versión extranjera (cazuela chilena, ensalada rusa sin beterraga, tortilla de espinaca con pan, etc.).
- **Mi cuenta** con menos texto legal: privacidad y descarga de datos en una sección plegable.

### Versión 3.13.0 (retroalimentación del docente y de la encuesta HEART)
- **Precios con fuente**: papa, cebolla, zanahoria, camote, alverjas, pimiento, pollo, limón y frutas actualizados con el mercado San Camilo de Arequipa (22 nov 2026); cada precio indica su fuente en *Mis precios*.
- **SISAP-MIDAGRI** (sugerencia del docente): botón para abrir el portal oficial y opción para **subir el reporte en CSV**; la app reconoce los productos y actualiza los precios (con ajuste opcional de +35 % si son mayoristas).
- **Ficha de receta más corta** (3 personas dijeron que había mucha información): ingredientes y pasos a la vista; lista de compras, costo y nutrición en secciones plegables.
- **Pasos más claros** (P15 fue la más baja): cada paso indica el **fuego** y **cuándo está listo**; botón **Ver en YouTube**; **dificultad** al inicio; **Modo cocina** junto a la preparación.
- **Tiempo según personas**: al cocinar para más personas el tiempo estimado sube.
- **Nutrición en palabras simples** (P9): qué es 1 porción, % de la energía diaria y para qué sirve cada nutriente.
- **Guía inicial de 3 pasos** y bienvenida con menos texto (2 personas la sintieron larga).
- **Buscador más cerca**: los ingredientes elegidos aparecen justo debajo del campo y el cartel de arriba es más bajo en el celular.
- **Fotos**: se quitó la foto que no correspondía a la ensalada de beterraga; las recetas sin foto verificada muestran «Ilustración».
- **Mis datos en imagen**: además del JSON, se pueden descargar como imagen PNG.

### Versión 3.12.2 (consentimiento y encuestadores)
- La **encuesta de usuario** (en la app y en el Google Form) empieza con una página de **consentimiento**: si la persona elige «No acepto», no se guarda nada.
- Pregunta de **autorización de foto** (sin rostro / con rostro / no).
- Sección **Solo para el encuestador** con listas de **Encuestador** (Poul, Nicol, Kandy) y **N.º de participante** (1 a 15). El código, por ejemplo «Kandy 07», identifica la respuesta y la foto sin usar nombres; la app recuerda al encuestador y sugiere el siguiente número.

### Versión 3.12.1 (ajustes pedidos tras la prueba en celular)
- **Ayuda inicial**: vuelve a mostrarse en los dispositivos donde se había cerrado al empezar a escribir; si la persona escribe, el globo se oculta y la ayuda continúa cuando agrega el ingrediente.
- **Ruleta**: tonos pastel, sin nombres (8 recetas sorpresa) y con sonido (clic al pasar cada casilla y melodía al terminar); se puede apagar.
- **Recomendaciones rápidas** en lista vertical en el celular.
- **Estrellas de calificación** dibujadas en SVG (centradas en cualquier celular) con animación al calificar.

### Versión 3.12.0 (decidir, comprar y planificar)
- **¿Qué cocino hoy?**: ruleta interactiva (8 recetas) con modos *Con mis ingredientes*, *Cualquier receta*, *Rápidas* y *Económicas*; respeta «reducir movimiento».
- **Lista de compras marcable**: casilleros para tachar lo que ya compraste en el mercado (receta y menú), se guarda en el dispositivo.
- **Aviso de remojo**: las recetas que se remojan desde la noche anterior lo avisan al agregarlas al menú; eliges qué día la cocinarás, el menú muestra «Esta noche pon en remojo…» el día anterior y puedes crear el recordatorio en Google Calendar.
- **Vistas recientemente**: las últimas 5 recetas abiertas aparecen en *Favoritos*.
- **Encuesta HEART**: la P7 (Adoption) ahora mide la ayuda inicial: «Los globos de ayuda del inicio me ayudaron a empezar a usar la aplicación.» (se actualizó también el script del Google Form y los PDF de instrumentos).

### Versión 3.11.0 (comodidad y confianza)
- **Tema oscuro** opcional en *Mi cuenta* (se recuerda en el dispositivo; las fotos e ilustraciones mantienen su color).
- **Ayuda en la primera visita**: tres globos breves en el buscador (se pueden saltar y volver a ver desde *Mi cuenta*).
- **Deshacer** al quitar un ingrediente por error.
- **Temporizador visible** fuera del modo cocina: una barra muestra el tiempo restante y lleva de vuelta al paso; aviso si se intenta cerrar la página con el temporizador activo.
- **Más económicas esta semana**: fila en el buscador con las 6 recetas de menor costo por porción según los precios actuales (o los tuyos).
- **Compartir mi menú**: enlace de solo lectura con las recetas y la lista de compras; guardarlo en una cuenta requiere iniciar sesión.

### Versión 3.10.0 (más ayudas para el usuario)

- **Sustitutos de ingredientes**: si falta un ingrediente, la receta dice con qué reemplazarlo (alverjas → vainita o habas, arroz → quinua, culantro → perejil…). Si ya tienes el reemplazo entre tus ingredientes, lo destaca: «Puedes usar tu vainita en su lugar».
- **«¿La cocinaste?»**: calificación de 1 a 5 estrellas en cada receta, guardada en la cuenta. En Favoritos aparece «Recetas que cocinaste». Al terminar el modo cocina se invita a calificar.
- **Filtros en resultados**: costo por porción (hasta S/ 2, 3 o 5) y tiempo (hasta 30, 45 o 60 min), con el conteo «X de Y recetas» y un botón para quitar filtros.
- **Letra grande**: interruptor en Mi cuenta que agranda el texto y los botones de toda la app (sin desbordes en celulares de 360 px).
- **Repetir tu última búsqueda**: en Buscar aparece un acceso para volver a usar los ingredientes de la búsqueda anterior.
- «Reiniciar la app para el siguiente participante» también borra la última búsqueda, los filtros y la letra grande.

### Versión 3.9.10

- «Mi menú de la semana» ahora requiere iniciar sesión, igual que Favoritos: cada cuenta tiene su propio menú. Si alguien sin sesión toca «Agregar a mi menú», la app le pide crear su cuenta y después agrega la receta sola. El menú se mueve al cambiar de correo, se incluye al descargar los datos y se borra al eliminar la cuenta.
- El modo cocina y Mis precios siguen disponibles sin sesión.

### Versión 3.9.9 (nuevas funciones)

- **Mis precios** (Mi cuenta → Mis precios): cada persona puede escribir cuánto cuesta un ingrediente en su mercado. Se guarda en el dispositivo y recalcula costos, resultados y listas de compras; en la receta aparece «tu precio».
- **Buscar por nombre de plato**: al escribir «ají de gallina» o «rocoto» aparecen los platos con ese nombre. Los ingredientes siguen funcionando igual (Enter agrega el ingrediente; solo abre un plato si lo escrito es claramente su nombre).
- **Modo cocina**: un paso a la vez con letra grande, la pantalla se mantiene encendida y un botón de temporizador cuando el paso dice el tiempo (suena y vibra al terminar).
- **Mi menú de la semana** (Favoritos → Mi menú, con sesión iniciada desde la v3.9.10): se agregan varias recetas, cada una con sus personas, y se obtiene una sola lista de compras sumada, como se compra en el mercado, para copiar o enviar por WhatsApp.
- «Reiniciar la app para el siguiente participante» también borra los precios propios.

### Versión 3.9.8 (lista de compras realista)

- La Lista de compras muestra lo que pagarías en el mercado: se redondea a como se vende cada producto (1 cebolla, 1 atado de culantro, 1 lata de leche, ¼ kg de pollo) y cada producto cuesta como mínimo S/ 0.50, redondeado a 10 céntimos. También indica cuánto usa la receta.
- El «Costo referencial» de la receta aclara que es el costo de la cantidad que se usa.

### Versión 3.9.7 (precios)

- Precios actualizados con reportes de mercados de Arequipa del 14 al 29 de noviembre de 2026 (Diario Correo, Diario El Pueblo, Revelación) y Plaza Vea para envasados.
- Corregido el precio de la leche evaporada: estaba en S/ 4.50 por litro, pero una lata de 390 g ya cuesta cerca de S/ 4.50 (unos S/ 11 por litro). Afectaba a 23 recetas.

### Versión 3.9.6 (revisión completa)

- **Lista de compras** en cada receta: junta lo que te falta, con cantidad y costo, para copiarla o enviarla por WhatsApp.
- **Pasos que se pueden marcar**: al tocar un paso se tacha, para saber por dónde vas.
- **Tiempos y temperaturas** en 99 pasos de cocción (antes decían solo «cocina hasta que…»), y tiempo total corregido en 12 recetas para que coincida con sus pasos; si hay remojo o macerado, se indica junto al tiempo.
- **Resultados más compactos**: personas y orden en una sola fila (menú «Ordenar por»), así la primera receta se ve sin bajar tanto.
- **Búsqueda más corta**: recomendaciones rápidas en una fila deslizable en el celular.
- Texto claro: «Usa tus 3 ingredientes» (antes «Tienes 3 de tus 3», que chocaba con «Tienes 3 de 4»).
- **16 fotos más** verificadas una por una (82 de 91 platos).
- Datos: 12 ingredientes y 8 grupos de sinónimos estaban escritos dos veces y la segunda copia borraba la primera; se unieron y se recuperaron sinónimos como «anco», «papa criolla» o «tomate de ensalada».
- La app ya no queda en blanco si el navegador bloquea el almacenamiento; el modo sin conexión ya no guarda páginas con error.

### Revisión final (v3.9.5)

- Buscador: si escribes un ingrediente que ya agregaste y pulsas Enter, ya no agrega otro parecido («papa» → Papaya); con una sola letra no muestra mensajes; el aviso de despensa básica ya no sale al escribir «a».
- El costo de cada tarjeta de resultados ahora coincide al céntimo con el de la ficha de la receta.

- Cantidades legibles: menos de 1 kg o 1 L se muestran en gramos o mililitros (antes aparecía «0.00 kg» en especias) y el huevo indica también las unidades (¼, ½, ¾…; nunca «0 unid.»).
- Etiquetas corregidas: 6 recetas sin carne ahora salen en «Vegano / Vegetariano»; «Cena ligera» ya no incluye frituras ni platos de más de 450 kcal; la chicha morada ya no aparece como desayuno; el locro ya no figura como «Súper económico».
- Buscador: cada sinónimo lleva a un solo ingrediente, «tomte» sugiere Tomate, ya no aparecen sugerencias lejanas («galletas» → Pollo) y escribir sal o agua indica que ya están en la despensa básica.
- «Mayor coincidencia» baja las recetas a las que les faltan muchos ingredientes.
- Textos unificados: «Catálogo de prueba», «Costo referencial» y «Créditos de fotos y precios».

## Novedades de la v3.8

- 17 recetas nuevas (71 en total): lomo saltado, chupe de camarones, ceviche, seco de res con frejoles, trucha frita, cuy chactado, choros a la chalaca, escabeche y estofado de pollo, pollo al horno, sopa de res, sopa de habas, pastel de choclo, champiñones saltados, ensalada de frutas, mazamorra morada y arroz con leche.
- Fotos reales de 22 platos desde Wikimedia Commons (solo cuando la foto corresponde al plato). Sin conexión se muestra la ilustración.
- El contador de personas siempre empieza en 1 al abrir la app (se puede subir hasta 12).
- Página «Créditos de las fotos» (Manual de uso) con autor, licencia y enlace de cada foto.

## Novedades de la v3.7

- Guía paso a paso al abrir la app, con glosario (porción, calorías, gramos, proteínas, carbohidratos, grasas, hierro).
- Manual de uso permanente en **Mi cuenta**.
- Buscador con botón «Agregar» real; cada sugerencia indica «En N recetas» o «Aún sin recetas».
- Porciones ajustables (1 a 12 personas): cantidades y costo se recalculan.
- Compartir receta por **WhatsApp**.
- «¡Puedes hacerla ya!» para recetas con todos los ingredientes.
- Corazón animado al guardar en Favoritos.
- Diseño adaptable a celular y laptop.

PWA para familias de Arequipa: buscas recetas con los ingredientes que tienes en casa (de 3 a 5) y la app las ordena por coincidencia, faltantes o costo en soles, con su perfil nutricional por porción. Incluye la encuesta SUS de 10 preguntas para los participantes.

## Novedades de v3.6.0 (alineadas con el SDD v3.1)

- La búsqueda exige de 3 a 5 ingredientes (decisión del equipo para el prototipo; el SDD v3.1 define 1 a 5).
- Nueva pantalla «Recuperar contraseña» en 3 pasos con código OTP de 6 dígitos (simulado, vence en 15 min). Se abre desde «¿Olvidaste tu contraseña?» en Iniciar sesión.
- Nueva pantalla «Datos de acceso» (Mi cuenta): cambiar correo y cambiar contraseña con la contraseña actual.
- Aviso simulado de correo de confirmación al registrarse.
- Fecha de actualización de precios en resultados y fichas (configurable en `js/config.js` → `PRECIOS_FECHA`).
- Nota de referencia CENAN/INS y de validación por Auditor Nutricional en el perfil nutricional.

## Novedades de v3.5.10

- Validación visible del registro e inicio de sesión: correo, contraseña, aceptación de privacidad y mensajes junto al campo que requiere corrección.
- Las encuestas SUS y HEART indican las preguntas pendientes, muestran el avance y solicitan el grupo evaluado antes de registrar respuestas.
- Se evita guardar dos veces la misma receta en Favoritos y se informa cuando ya está guardada.
- Se ajustaron los mensajes para aclarar que cuentas, favoritos y respuestas se almacenan localmente en el dispositivo cuando no se configura Google Sheets.
- Se actualizó la caché de la PWA para que el navegador descargue esta versión.

## Novedades de v3.5.5

- Portada actualizada con la ilustración de plato proporcionada, conservando su fondo transparente. El plato gira con la animación existente y el texto ComeSano mantiene su entrada desde la derecha.

## Novedades de v3.5.4

- Portada simplificada: solo el plato realiza un giro completo y el nombre ComeSano entra desde la derecha hacia la izquierda.
- El buscador muestra el ingrediente principal y debajo el equivalente correspondiente al término escrito (por ejemplo, Palta / Equivalente a «aguacate»).
- Si el ingrediente ya fue agregado, la búsqueda informa que ya está seleccionado en lugar de indicar que no existe.
- Mi cuenta reúne el Manual de uso, la información de cuenta y privacidad y las encuestas de la prueba; la barra inferior conserva Buscar, Favoritos y Mi cuenta.

## Novedades de v3.5.3

- Catálogo ampliado a 91 recetas, con opciones de desayuno, almuerzo, cena, alternativas veganas y preparaciones con ingredientes habituales del Perú.
- Diccionario ampliado a 179 ingredientes, con nombres alternativos como palta/aguacate, choclo/maíz, frejol/frijol/poroto, olluco/papalisa, chuño/tunta y kion/jengibre.
- Las recomendaciones rápidas filtran el recetario por categoría; no sustituyen ni inventan ingredientes en la despensa.
- La búsqueda distingue mejor términos parecidos para reducir sugerencias incorrectas y reconoce plurales comunes.
- Nueva identidad gráfica con isotipo de cuenco y brotes, paleta verde esmeralda, terracota y fondos cálidos.
- La caché PWA se actualiza a v3.5.4 para evitar conservar los archivos anteriores.

## Qué incluye

| Función | Cómo funciona en esta versión |
|---|---|
| Buscador | Autocompletado con sinónimos regionales, variantes con y sin tilde, plurales y tolerancia prudente a errores de escritura. Máximo 5 ingredientes; la despensa básica no cuenta. |
| Resultados | 91 recetas. Se ordenan por mayor coincidencia, menos faltantes, menor costo o tiempo. |
| Ficha de receta | Ingredientes (los que tienes y los que te faltan), pasos, costo desglosado y perfil nutricional con hierro. |
| Cuentas | Registro e inicio de sesión locales con correo y contraseña (la contraseña se almacena como hash SHA-256); no existe servidor de cuentas en esta versión. El consentimiento de la Ley N.º 29733 es obligatorio y empieza **sin marcar**. |
| Favoritos | Se guardan por usuario. «Simular modo sin internet» permite probar el modo offline. Al quitar un favorito puedes deshacerlo. |
| Mi cuenta | Oposición al uso de datos analíticos, descarga real de tus datos en JSON, eliminación definitiva de la cuenta y cierre de sesión. |
| Encuesta SUS | Las 10 afirmaciones de la tabla de evaluación, con escala de 1 a 5. Calcula el puntaje SUS (0 a 100). |
| Panel del facilitador | En `…/#/panel` (clave en `js/config.js`): respuestas, SUS promedio, exportar CSV y reiniciar la app para el siguiente participante. |
| PWA | Se puede instalar en el celular y funciona sin internet una vez abierta (service worker). |

> **Nota sobre el catálogo:** las 6 recetas añadidas y sus datos de costo/nutrición son contenido de demostración para evaluar la experiencia. No están validados por un profesional nutricionista ni sustituyen una revisión de fuentes oficiales. Las etiquetas veganas se asignaron revisando los ingredientes declarados en cada receta.

> **Importante:** las cuentas y los favoritos se guardan en el navegador de cada dispositivo (`localStorage`). Es una simulación realista para la prueba, no un servidor. Los precios y valores nutricionales son **referenciales de demostración**; reemplázalos en `js/data.js` por los datos oficiales antes de la versión final.

## 1. Publicar en internet (gratis, en 2 minutos)

**Opción A · Netlify Drop (la más fácil)**
1. Entra a https://app.netlify.com/drop
2. Arrastra **la carpeta `comesano` completa** a la página.
3. Te da un enlace `https://algo.netlify.app`. Ese es el enlace para los participantes.

**Opción B · GitHub Pages**
1. Crea un repositorio y sube el contenido de la carpeta `comesano` (que `index.html` quede en la raíz).
2. Settings → Pages → Branch: `main` / carpeta `/root` → Save.

Debe publicarse con **https** para que funcionen el modo offline y la instalación como app.

## 2. Recibir las encuestas en Google Sheets (recomendado)

Sin este paso, cada respuesta queda solo en el celular de quien la respondió.

1. Crea una hoja nueva en https://sheets.new
2. **Extensiones → Apps Script**, borra lo que haya y pega el contenido de `google-sheets/Code.gs`. Guarda.
3. **Implementar → Nueva implementación → Aplicación web**
   - Ejecutar como: **Yo**
   - Quién tiene acceso: **Cualquier usuario**
4. Autoriza los permisos y copia la URL que termina en `/exec`.
5. Abre `js/config.js` y pégala en `SHEETS_URL: '...'`. Vuelve a publicar la carpeta.

Cada encuesta aparecerá como una fila nueva en la pestaña «Respuestas SUS», con P1 a P10, el puntaje SUS recalculado y su interpretación. Si alguien responde sin internet, la respuesta se envía sola cuando vuelve la conexión.

## Encuestas (marco HEART + SUS)

Ya no hay botón «Encuesta» en las pantallas. Comparte el enlace que corresponde a cada rol:

| Encuesta | Enlace | Preguntas |
|---|---|---|
| Usuario (familias / encargadas de cocina) | `tu-enlace/#/encuesta-usuario` | 15 · HEART |
| Nutricionista (especialista que valida) | `tu-enlace/#/encuesta-nutricionista` | 15 · HEART |
| SUS (usabilidad general) | `tu-enlace/#/encuesta` | 10 |

También están en **Mi Cuenta → Encuestas de la prueba**. Las encuestas HEART usan la escala 1 Muy en desacuerdo · 2 En desacuerdo · 3 Neutral · 4 De acuerdo · 5 Totalmente de acuerdo, con 3 preguntas por dimensión (H, E, A, R, T). El panel muestra el promedio por dimensión y la distribución rojo (1–2) / amarillo (3) / verde (4–5). En Google Sheets cada encuesta va a su propia pestaña.

## 3. Durante la prueba

- Comparte el enlace. La primera pantalla da la bienvenida y explica la prueba.
- Si varios participantes usan **el mismo celular**, entra a `#/panel` y toca «Reiniciar la app para el siguiente participante» entre uno y otro.

**Interpretación del SUS:** ≥ 85 Excelente · 71–84 Bueno · 51–70 Aceptable · < 51 Deficiente. El promedio de referencia es 68.

## Estructura

```
comesano/
├── index.html            Página principal
├── manifest.webmanifest  Datos para instalar la app
├── sw.js                 Service worker (modo sin conexión)
├── css/styles.css        Sistema de diseño
├── js/config.js          ← Configura aquí SHEETS_URL y la clave del panel
├── js/data.js            Recetas, ingredientes, precios y preguntas SUS
├── js/illustrations.js   Ilustraciones de cada plato (SVG)
├── js/app.js             Lógica de la app
├── icons/                Íconos de la app
└── google-sheets/Code.gs Script para recibir las encuestas
```


## Rediseño visual ComeSano 3.2

Esta edición incorpora una dirección visual editorial cálida, con una paleta verde bosque, crema y terracota; una portada de descubrimiento; tarjetas y formularios refinados; y distribuciones adaptables para móvil, tablet y escritorio.

También se amplió el vocabulario de ingredientes con equivalencias como palta/aguacate y camote/batata, y se añadieron dos recetas de demostración que utilizan esos ingredientes. Los valores nutricionales y precios añadidos siguen siendo referenciales y deben validarse antes de publicar.

### Publicación

- Para probar localmente, abre `index.html` mediante un servidor estático local (no directamente como archivo si deseas probar el modo offline).
- Para publicar la aplicación completa, sube la carpeta `comesano` a un hosting estático HTTPS (por ejemplo, GitHub Pages, Netlify o similar).
- En Google Sites, usa **Insertar → Incorporar → URL** y pega la dirección HTTPS de la aplicación ya publicada. Google Sites no sustituye el hosting de los archivos HTML/CSS/JS; funciona como página contenedora.
- El modo PWA/service worker requiere HTTPS y puede no operar dentro de un iframe de Google Sites. La app seguirá siendo accesible desde su URL publicada.

### Antes de producción

Los precios son referenciales (mercados de Arequipa, noviembre de 2026) y los perfiles nutricionales son de demostración. Validarlos con un nutricionista y revisar los textos legales, la política de privacidad y la integración de Google Sheets antes de recoger datos reales.


## Mejoras de experiencia v3.3
- Se incorporó un bloque de recomendaciones rápidas para orientar la búsqueda por momento u objetivo.
- Se amplió el vocabulario de ingredientes con nombres regionales y sinónimos; las equivalencias se limitan a términos que identifican el mismo alimento.
- Se añadió ordenamiento por menor tiempo para la recomendación de recetas rápidas.
- Se actualizaron los estilos adaptables de las recomendaciones para móvil, tablet y escritorio.


## Actualización visual y contenido
- Portada renovada con ilustración del plato en movimiento suave y marca ComeSano destacada.
- Se añadió una sección Manual para explicar el uso de la búsqueda, ingredientes, recetas y favoritos.
- Se amplió el vocabulario con variantes y nombres alternativos de ingredientes.
- Se incorporaron nuevas recetas caseras. Los costos y valores nutricionales siguen siendo referenciales y requieren validación antes de uso público.
