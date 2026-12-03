/**
 * ComeSano · Crea la encuesta HEART en Google Forms (persona que cocina en casa)
 * y una hoja de Google Sheets donde se guardan las respuestas.
 *
 * CÓMO USARLO
 * 1. Entra a https://script.google.com y toca «Nuevo proyecto».
 * 2. Borra todo lo que aparece y pega este código completo.
 * 3. Guarda (ícono de disquete). Arriba, elige la función «crearEncuesta» y presiona «Ejecutar».
 * 4. Acepta los permisos: «Revisar permisos» → tu cuenta → «Configuración avanzada»
 *    → «Ir a Proyecto sin título (no seguro)» → «Permitir».
 * 5. Abajo, en «Registro de ejecución», aparecen el link para responder,
 *    el link para editar y el link de la hoja de respuestas.
 */

var TITULO = "Encuesta ComeSano · Persona que cocina en casa";
var INTRO = "Gracias por probar ComeSano, una aplicación que sugiere recetas con los ingredientes que tienes en casa. Responde según tu experiencia. No hay respuestas correctas o incorrectas y tus respuestas son anónimas.";
var TAREA = "Imagina que en tu cocina tienes papa, huevo y otro ingrediente que tú elijas. Usa ComeSano para buscar recetas con esos ingredientes, abre la que más te guste, cámbiala para 4 personas y guárdala en Favoritos.";
var COMENTARIO = "¿Qué fue lo que más te gustó, qué te confundió y qué mejorarías de ComeSano?";

var CONSENTIMIENTO = [
  "Somos un equipo de estudiantes del curso Análisis y Diseño de Software de la Universidad Continental. Te invitamos a probar ComeSano, una aplicación de recetas, y a responder una encuesta corta (unos 10 minutos).",
  "Participar es voluntario. Puedes dejar la prueba en cualquier momento.",
  "La encuesta es anónima. No pedimos tu nombre, DNI ni teléfono.",
  "Tus respuestas y cualquier foto solo se usarán en la presentación del curso. No se publicarán en redes y se borrarán al terminar el ciclo."
];
var PREG_CONSENT = "¿Aceptas participar en esta encuesta?";
var OPC_CONSENT = [
  "Sí, acepto participar",
  "No acepto"
];
var PREG_FOTO = "¿Nos autorizas a tomar una foto mientras usas la aplicación?";
var OPC_FOTO = [
  "Sí, pero sin que se vea mi rostro (solo manos o pantalla)",
  "Sí, aunque se vea mi rostro",
  "No, prefiero que no me tomen fotos"
];
var ENCUESTADORES = [
  "Poul",
  "Nicol",
  "Kandy"
];
var MAX_PARTICIPANTES = 15;

var PERFIL = [
  [
    "Rango de edad",
    [
      "18 a 24 años",
      "25 a 34 años",
      "35 a 44 años",
      "45 a 59 años",
      "60 años o más"
    ]
  ],
  [
    "¿Con qué frecuencia cocinas en casa?",
    [
      "Todos los días",
      "Varias veces por semana",
      "Una vez por semana o menos",
      "Casi nunca"
    ]
  ],
  [
    "¿En qué dispositivo usaste la aplicación?",
    [
      "Celular",
      "Computadora o laptop",
      "Tablet"
    ]
  ]
];

// 15 preguntas HEART (3 por dimensión: Happiness, Engagement, Adoption, Retention, Task Success)
var PREGUNTAS = [
  "En general, estoy satisfecha(o) con las recetas que ComeSano me sugirió.",
  "Me gustó la forma en que se presenta cada receta.",
  "Me sentí cómoda(o) usando la aplicación.",
  "Las recetas sugeridas con mis ingredientes me parecieron interesantes para prepararlas.",
  "Guardar recetas en Favoritos me parece útil para consultarlas después.",
  "Usaría ComeSano al menos una vez por semana para decidir qué cocinar.",
  "Los globos de ayuda del inicio me ayudaron a empezar a usar la aplicación.",
  "Agregar mis ingredientes y buscar recetas fue fácil desde la primera vez.",
  "Entendí qué significan las porciones, las calorías y los gramos que muestra cada receta.",
  "Volvería a usar ComeSano la próxima vez que no sepa qué cocinar.",
  "Recomendaría ComeSano a otras familias.",
  "Volvería a consultar las recetas que guardé en Favoritos.",
  "Encontré sin dificultad una receta que podía preparar con mis ingredientes.",
  "Entendí con claridad qué ingredientes me faltaban para preparar cada receta.",
  "Los pasos de preparación de la receta fueron fáciles de seguir."
];

function crearEncuesta() {
  var form = FormApp.create(TITULO);
  form.setDescription(INTRO + '\n\nEscala: 1 = Muy en desacuerdo · 5 = Totalmente de acuerdo.');
  form.setProgressBar(true);
  form.setShowLinkToRespondAgain(false);

  // 1. Consentimiento (si no acepta, el formulario termina aquí)
  form.addSectionHeaderItem()
      .setTitle('Consentimiento')
      .setHelpText(CONSENTIMIENTO[0] + '\n\n• ' + CONSENTIMIENTO.slice(1).join('\n• '));
  var acepta = form.addMultipleChoiceItem();
  acepta.setTitle(PREG_CONSENT)
      .setChoices([
        acepta.createChoice(OPC_CONSENT[0], FormApp.PageNavigationType.CONTINUE),
        acepta.createChoice(OPC_CONSENT[1], FormApp.PageNavigationType.SUBMIT)
      ])
      .setRequired(true);

  // 2. Foto y datos generales
  form.addPageBreakItem()
      .setTitle('Datos generales')
      .setHelpText('Estas preguntas solo sirven para agrupar los resultados.');
  form.addMultipleChoiceItem().setTitle(PREG_FOTO).setChoiceValues(OPC_FOTO).setRequired(true);
  PERFIL.forEach(function (p) {
    form.addMultipleChoiceItem().setTitle(p[0]).setChoiceValues(p[1]).setRequired(true);
  });

  // 3. Preguntas HEART (escala 1 a 5)
  form.addPageBreakItem()
      .setTitle('Tu experiencia con ComeSano')
      .setHelpText('Indica qué tan de acuerdo estás con cada afirmación.');
  PREGUNTAS.forEach(function (texto, i) {
    form.addScaleItem()
        .setTitle('P' + (i + 1) + '. ' + texto)
        .setBounds(1, 5)
        .setLabels('Muy en desacuerdo', 'Totalmente de acuerdo')
        .setRequired(true);
  });

  // 4. Comentario abierto (insights)
  form.addParagraphTextItem()
      .setTitle(COMENTARIO)
      .setHelpText('Escribe al menos una idea. Tus comentarios nos ayudan a mejorar la aplicación.')
      .setRequired(true);

  // 5. Solo para el encuestador (al final)
  form.addPageBreakItem()
      .setTitle('Solo para el encuestador')
      .setHelpText('Gracias por tus respuestas. Devuelve el celular a la persona que te aplicó la encuesta para que complete esta última parte y envíe el formulario.\n\nTarea realizada en la app: ' + TAREA);
  form.addListItem()
      .setTitle('Encuestador')
      .setChoiceValues(ENCUESTADORES)
      .setRequired(true);
  var numeros = [];
  for (var n = 1; n <= MAX_PARTICIPANTES; n++) numeros.push(String(n));
  form.addListItem()
      .setTitle('N.º de participante de este encuestador')
      .setHelpText('Cada encuestador cuenta desde 1. Usa el mismo código para nombrar la foto, por ejemplo Kandy_07.jpg.')
      .setChoiceValues(numeros)
      .setRequired(true);
  form.addMultipleChoiceItem()
      .setTitle('¿La persona completó la tarea?')
      .setChoiceValues(['Sí, sin ayuda', 'Sí, con ayuda', 'No la completó'])
      .setRequired(true);
  var tiempo = form.addTextItem()
      .setTitle('Minutos que tardó en hacer la tarea en la app')
      .setHelpText('Desde que le leíste la tarea hasta que guardó la receta en Favoritos. No cuenta el tiempo de llenar la encuesta. Escribe solo el número, por ejemplo 3. Déjalo vacío si no completó la tarea.');
  tiempo.setValidation(FormApp.createTextValidation()
      .setHelpText('Escribe un número entre 0 y 30')
      .requireNumberBetween(0, 30)
      .build());
  tiempo.setRequired(false);

  // Hoja de respuestas
  var hoja = SpreadsheetApp.create(TITULO + ' (respuestas)');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, hoja.getId());

  var link = form.getPublishedUrl();
  try { link = form.shortenFormUrl(link); } catch (e) {}
  Logger.log('Link para responder: ' + link);
  Logger.log('Link para editar:    ' + form.getEditUrl());
  Logger.log('Hoja de respuestas:  ' + hoja.getUrl());
}
