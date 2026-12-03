/* ComeSano v3.13.3 · Catálogo de recetas para familias de Arequipa.
   Precios en S/ por kg (o litro): 46 productos con el precio promedio minorista oficial de SISAP-MIDAGRI
   para Arequipa (02/12/2026); el resto, mercado San Camilo (22/11/2026) o referencia de mercado.
   Los valores nutricionales por porción son orientativos, no una validación profesional
   (referencia: Tablas Peruanas de Composición de Alimentos CENAN/INS). */

const PANTRY = ['agua', 'sal', 'aceite', 'aceite vegetal', 'pimienta'];

const INGREDIENTS = {
  pollo:     { n: 'Pollo',           p: 9.50,  u: 'kg', syn: ['gallina', 'pechuga', 'presa', 'pollo trozado', 'filete de pollo', 'muslo', 'encuentro'] },
  arroz:     { n: 'Arroz',           p: 4.00,  u: 'kg', syn: ['arroz blanco', 'arroz graneado', 'arroz largo'] },
  zanahoria: { n: 'Zanahoria',       p: 2.50,  u: 'kg', syn: ['zanahoria amarilla', 'carota'] },
  papa:      { n: 'Papa blanca',     p: 2.50,  u: 'kg', syn: ['patata', 'papa amarilla', 'papa canchan', 'papa yungay', 'papa huayro'] },
  cebolla:   { n: 'Cebolla roja',    p: 2.00,  u: 'kg', syn: ['cebolla', 'cebolla morada', 'cebolla colorada', 'cebolla paiteña'] },
  alverjas:  { n: 'Alverjas',        p: 6.00,  u: 'kg', syn: ['arvejas', 'guisantes', 'alverja', 'petit pois', 'chícharos', 'chicharos'] },
  culantro:  { n: 'Culantro',        p: 7.00,  u: 'kg', syn: ['cilantro', 'culantro fresco'] },
  apio:      { n: 'Apio',            p: 5.00,  u: 'kg', syn: ['apio verde', 'tallo de apio'] },
  zapallo:   { n: 'Zapallo',         p: 2.20,  u: 'kg', syn: ['calabaza', 'zapallo macre', 'auyama'] },
  aji:       { n: 'Ají amarillo',    p: 6.00,  u: 'kg', syn: ['aji', 'ají', 'ají escabeche', 'ají amarillo fresco'] },
  leche:     { n: 'Leche evaporada', p: 4.50,  u: 'L',  syn: ['leche', 'leche de tarro', 'leche en lata'] },
  huevo:     { n: 'Huevo',           p: 7.00,  u: 'kg', syn: ['huevos', 'huevo de gallina'] },
  queso:     { n: 'Queso fresco',    p: 18.00, u: 'kg', syn: ['queso', 'queso blanco', 'quesillo'] },
  choclo:    { n: 'Choclo',          p: 3.50,  u: 'kg', syn: ['maiz', 'maíz', 'elote', 'maíz tierno', 'choclo desgranado', 'jojoto'] },
  habas:     { n: 'Habas',           p: 5.00,  u: 'kg', syn: ['haba', 'habas verdes', 'haba verde'] },
  tomate:    { n: 'Tomate',          p: 3.00,  u: 'kg', syn: ['jitomate', 'tomate rojo'] },
  aceituna:  { n: 'Aceitunas',       p: 16.00, u: 'kg', syn: ['aceituna', 'olivas', 'aceitunas negras', 'aceitunas verdes'] },
  rocoto:    { n: 'Rocoto',          p: 5.00,  u: 'kg', syn: ['locoto', 'rocoto rojo'] },
  lentejas:  { n: 'Lentejas',        p: 7.00,  u: 'kg', syn: ['lenteja'] },
  fideos:    { n: 'Fideos',          p: 5.50,  u: 'kg', syn: ['tallarines', 'pasta', 'spaghetti', 'espagueti', 'fideo'] },
  huacatay:  { n: 'Huacatay',        p: 8.00,  u: 'kg', syn: ['wacatay', 'huacataya'] },
  quinua:    { n: 'Quinua',          p: 10.00, u: 'kg', syn: ['quinoa', 'quinua perlada'] },
  palta:     { n: 'Palta',           p: 8.00,  u: 'kg', syn: ['aguacate', 'avocado', 'palta hass', 'palta fuerte', 'palta madura'] },
  camote:    { n: 'Camote',          p: 3.50,  u: 'kg', syn: ['batata', 'boniato', 'camote amarillo', 'camote morado'] },
  limon:     { n: 'Limón',           p: 4.00,  u: 'kg', syn: ['limon', 'limón sutil', 'limón tahití'] },
  pepino:    { n: 'Pepino',          p: 2.80,  u: 'kg', syn: ['pepino cohombro', 'pepino para ensalada'] },
  ajo:       { n: 'Ajo',              p: 8.00,  u: 'kg', syn: ['ajos', 'diente de ajo', 'ajo molido'] },
  espinaca:  { n: 'Espinaca',         p: 5.00,  u: 'kg', syn: ['espinacas', 'espinaca fresca'] },
  acelga:    { n: 'Acelga',           p: 4.00,  u: 'kg', syn: ['acelgas'] },
  beterraga: { n: 'Beterraga',        p: 3.50,  u: 'kg', syn: ['betarraga', 'remolacha', 'betabel'] },
  vainita:   { n: 'Vainita',          p: 5.00,  u: 'kg', syn: ['vainitas', 'judia verde', 'ejote'] },
  brocoli:   { n: 'Brócoli',          p: 4.50,  u: 'kg', syn: ['brocoli', 'brócolis'] },
  col:       { n: 'Col',              p: 2.80,  u: 'kg', syn: ['repollo', 'col blanca', 'col verde'] },
  pimiento:  { n: 'Pimiento',         p: 5.50,  u: 'kg', syn: ['pimenton', 'pimentón', 'morrón', 'pimiento rojo', 'pimiento verde'] },
  yuca:      { n: 'Yuca',             p: 3.80,  u: 'kg', syn: ['mandioca', 'cassava'] },
  olluco:    { n: 'Olluco',           p: 4.00,  u: 'kg', syn: ['ollucos', 'papalisa'] },
  chuño:     { n: 'Chuño',            p: 8.00,  u: 'kg', syn: ['chuno', 'tunta', 'moraya', 'chuño negro'] },
  oca:       { n: 'Oca',              p: 4.00,  u: 'kg', syn: ['ocas'] },
  garbanzo:  { n: 'Garbanzo',         p: 8.00,  u: 'kg', syn: ['garbanzos'] },
  frejol:    { n: 'Frejol',           p: 7.00,  u: 'kg', syn: ['frijol', 'frijoles', 'poroto', 'frejoles', 'frejol canario', 'frijol canario', 'panamito'] },
  pallares:  { n: 'Pallares',         p: 8.00,  u: 'kg', syn: ['pallar', 'pallares verdes'] },
  avena:     { n: 'Avena',            p: 5.00,  u: 'kg', syn: ['avena en hojuelas', 'hojuelas de avena'] },
  platano:  { n: 'Plátano',          p: 3.50,  u: 'kg', syn: ['platano', 'banana', 'banano', 'plátano de seda'] },
  manzana:  { n: 'Manzana',          p: 4.50,  u: 'kg', syn: ['manzanas'] },
  naranja:  { n: 'Naranja',          p: 3.00,  u: 'kg', syn: ['naranjas'] },
  pescado:  { n: 'Pescado',          p: 12.00, u: 'kg', syn: ['pescado fresco', 'filete de pescado', 'jurel', 'bonito'] },
  atun:     { n: 'Atún',             p: 8.00,  u: 'kg', syn: ['atun', 'atun en lata', 'atún en conserva'] },
  res:      { n: 'Carne de res',     p: 16.00, u: 'kg', syn: ['carne de vacuno', 'carne molida', 'bistec', 'carne de vaca'] },
  higado:   { n: 'Hígado',            p: 9.00,  u: 'kg', syn: ['higado', 'higado de res', 'higadito'] },
  sangrecita:{n: 'Sangrecita',       p: 5.00,  u: 'kg', syn: ['sangre cocida', 'sangrecita de pollo'] },
  kion:     { n: 'Kion',             p: 10.00, u: 'kg', syn: ['jengibre', 'ginger'] },
  sillao:   { n: 'Sillao',           p: 10.00, u: 'L',  syn: ['salsa de soya', 'salsa de soja', 'soya liquida'] },
  perejil:  { n: 'Perejil',          p: 7.00,  u: 'kg', syn: ['perejil fresco'] },
  cebolla_china:{n:'Cebolla china',  p: 6.00,  u: 'kg', syn: ['cebollin', 'cebollita china', 'cebolla de verdeo', 'green onion'] },
  zapallito:{ n: 'Zapallito italiano',p: 4.00, u: 'kg', syn: ['zucchini', 'calabacin', 'calabacín', 'zapallo italiano'] },
  hierbabuena:{n:'Hierbabuena',      p: 6.00,  u: 'kg', syn: ['menta', 'menta verde', 'yerbabuena'] },
  tarwi:    { n: 'Tarwi',            p: 12.00, u: 'kg', syn: ['chocho', 'altramuz'] },
  cerdo:    { n: 'Carne de cerdo',    p: 15.00, u: 'kg', syn: ['chancho', 'puerco', 'carne de chancho'] },
  cañihua:  { n: 'Cañihua',          p: 11.00, u: 'kg', syn: ['kaniwa', 'kañiwa'] },
  kiwicha:  { n: 'Kiwicha',          p: 10.00, u: 'kg', syn: ['amaranto', 'alegria'] },
  coliflor: { n: 'Coliflor',         p: 4.50,  u: 'kg', syn: ['coliflores'] },
};


// Vocabulario ampliado: nombres cotidianos, regionales y variantes de escritura.
Object.assign(INGREDIENTS, {

  // Variantes frecuentes en distintos países de habla hispana.
  papa:{...INGREDIENTS.papa, syn:[...new Set([...INGREDIENTS.papa.syn,'patata','papa criolla','papa amarilla peruana'])]},
  palta:{...INGREDIENTS.palta, syn:[...new Set([...INGREDIENTS.palta.syn,'aguacate hass','cura','pagua'])]},
  choclo:{...INGREDIENTS.choclo, syn:[...new Set([...INGREDIENTS.choclo.syn,'elote','mazorca de maíz','jojoto','choclo peruano'])]},
  alverjas:{...INGREDIENTS.alverjas, syn:[...new Set([...INGREDIENTS.alverjas.syn,'guisantes','chícharos','arvejas verdes'])]},
  tomate:{...INGREDIENTS.tomate, syn:[...new Set([...INGREDIENTS.tomate.syn,'jitomate','tomate de ensalada'])]},
  zapallo:{...INGREDIENTS.zapallo, syn:[...new Set([...INGREDIENTS.zapallo.syn,'calabaza','auyama','anco'])]},
  frejol:{...INGREDIENTS.frejol, syn:[...new Set([...INGREDIENTS.frejol.syn,'frijol','poroto','habichuela seca'])]},
  camote:{...INGREDIENTS.camote, syn:[...new Set([...INGREDIENTS.camote.syn,'batata','boniato'])]},
  platano:{...INGREDIENTS.platano, syn:[...new Set([...INGREDIENTS.platano.syn,'banana','banano','guineo'])]},
  vainita:{...INGREDIENTS.vainita, syn:[...new Set([...INGREDIENTS.vainita.syn,'ejote','judía verde','chaucha'])]},
  yuca:{...INGREDIENTS.yuca, syn:[...new Set([...INGREDIENTS.yuca.syn,'mandioca','cassava'])]},
  culantro:{...INGREDIENTS.culantro, syn:[...new Set([...INGREDIENTS.culantro.syn,'cilantro','recao'])]},
});
// Segunda tanda: antes estaba en el mismo objeto y las claves repetidas (papa, choclo, tomate…) borraban la primera tanda de sinónimos.
Object.assign(INGREDIENTS, {
  papa:{...INGREDIENTS.papa, syn:[...new Set([...INGREDIENTS.papa.syn,'papa blanca','papa negra','papa peruanita','papa rosada','papa sancochada','papita','papas'])]},
  choclo:{...INGREDIENTS.choclo, syn:[...new Set([...INGREDIENTS.choclo.syn,'choclo arequipeño','choclo fresco','choclo en granos','maiz blanco','maíz blanco','mazorca'])]},
  aji:{...INGREDIENTS.aji, syn:[...new Set([...INGREDIENTS.aji.syn,'ají mirasol','aji mirasol','ají panca','pasta de ají amarillo','crema de ají'])]},
  tomate:{...INGREDIENTS.tomate, syn:[...new Set([...INGREDIENTS.tomate.syn,'tomate cherry','tomate italiano','tomates maduros'])]},
  cebolla:{...INGREDIENTS.cebolla, syn:[...new Set([...INGREDIENTS.cebolla.syn,'cebolla blanca','cebolla de cabeza','cebolla picada'])]},
  pollo:{...INGREDIENTS.pollo, syn:[...new Set([...INGREDIENTS.pollo.syn,'pollo entero','pollo deshuesado','pollo sancochado','pollo deshilachado','pierna de pollo','ala de pollo'])]},
  frejol:{...INGREDIENTS.frejol, syn:[...new Set([...INGREDIENTS.frejol.syn,'frijol negro','frejol negro','frejol rojo','frijol rojo','frejol panamito','porotos'])]},
  leche:{...INGREDIENTS.leche, syn:[...new Set([...INGREDIENTS.leche.syn,'leche fresca','leche descremada','leche entera','leche en polvo'])]},
  queso:{...INGREDIENTS.queso, syn:[...new Set([...INGREDIENTS.queso.syn,'queso paria','queso mantecoso','queso rallado','queso andino'])]},
  platano:{...INGREDIENTS.platano, syn:[...new Set([...INGREDIENTS.platano.syn,'plátano bellaco','platano bellaco','plátano maduro','banana madura','guineo'])]},
  pescado:{...INGREDIENTS.pescado, syn:[...new Set([...INGREDIENTS.pescado.syn,'pescado en filete','pescado azul','caballa','pejerrey'])]},
  res:{...INGREDIENTS.res, syn:[...new Set([...INGREDIENTS.res.syn,'res molida','molida','carne picada','pulpa de res'])]},
  zapallo:{...INGREDIENTS.zapallo, syn:[...new Set([...INGREDIENTS.zapallo.syn,'zapallo loche','zapallo criollo','pulpa de zapallo'])]},
  avena:{...INGREDIENTS.avena, syn:[...new Set([...INGREDIENTS.avena.syn,'avena instantánea','avena molida','hojuelas'])]},
  camote:{...INGREDIENTS.camote, syn:[...new Set([...INGREDIENTS.camote.syn,'camote sancochado','batata dulce'])]},
  tarwi:{...INGREDIENTS.tarwi, syn:[...new Set([...INGREDIENTS.tarwi.syn,'tarhui','tarwi pelado','chochos'])]},
  quinua:{...INGREDIENTS.quinua, syn:[...new Set([...INGREDIENTS.quinua.syn,'quinua blanca','quinua roja','quinua cocida'])]},
});


// Ampliación del catálogo de despensa: ingredientes cotidianos y productos
// habituales en mercados y supermercados peruanos. Precios referenciales de demostración.
Object.assign(INGREDIENTS, {
  maicena:       { n: 'Maicena', p: 8.00, u: 'kg', syn: ['fécula de maíz', 'fecula de maiz', 'almidón de maíz', 'almidon de maiz', 'harina fina de maíz', 'cornstarch'] },
  harina_trigo:  { n: 'Harina de trigo', p: 5.00, u: 'kg', syn: ['harina', 'harina sin preparar', 'harina preparada', 'harina pastelera', 'harina blanca', 'wheat flour'] },
  harina_maiz:   { n: 'Harina de maíz', p: 6.00, u: 'kg', syn: ['harina de choclo', 'harina de maiz', 'polenta', 'cornmeal'] },
  harina_arroz:  { n: 'Harina de arroz', p: 8.00, u: 'kg', syn: ['arroz molido'] },
  harina_yuca:   { n: 'Harina de yuca', p: 9.00, u: 'kg', syn: ['almidón de yuca', 'fecula de mandioca', 'tapioca'] },
  pan_molido:    { n: 'Pan molido', p: 8.00, u: 'kg', syn: ['pan rallado', 'miga de pan', 'breadcrumbs'] },
  polvo_hornear: { n: 'Polvo de hornear', p: 18.00, u: 'kg', syn: ['polvo para hornear', 'levadura química', 'royal'] },
  levadura:      { n: 'Levadura seca', p: 35.00, u: 'kg', syn: ['levadura', 'levadura de pan', 'levadura instantánea'] },
  bicarbonato:   { n: 'Bicarbonato', p: 12.00, u: 'kg', syn: ['bicarbonato de sodio', 'soda para hornear'] },
  azucar:        { n: 'Azúcar', p: 4.50, u: 'kg', syn: ['azucar blanca', 'azúcar blanca', 'azúcar granulada', 'azucar rubia clara'] },
  azucar_rubia:  { n: 'Azúcar rubia', p: 5.00, u: 'kg', syn: ['azucar morena', 'azúcar morena', 'azúcar de caña', 'panela granulada'] },
  panela:        { n: 'Panela', p: 7.00, u: 'kg', syn: ['chancaca', 'rapadura', 'piloncillo', 'papelón'] },
  miel:          { n: 'Miel', p: 22.00, u: 'kg', syn: ['miel de abeja', 'miel natural'] },
  cocoa:         { n: 'Cocoa', p: 24.00, u: 'kg', syn: ['cacao en polvo', 'cocoa en polvo', 'chocolate en polvo sin azúcar'] },
  chocolate:     { n: 'Chocolate para taza', p: 28.00, u: 'kg', syn: ['chocolate de taza', 'chocolate bitter', 'chocolate para derretir'] },
  vainilla:      { n: 'Esencia de vainilla', p: 25.00, u: 'L', syn: ['vainilla', 'extracto de vainilla'] },
  canela:        { n: 'Canela', p: 35.00, u: 'kg', syn: ['canela molida', 'canela en polvo', 'rama de canela'] },
  clavo:         { n: 'Clavo de olor', p: 45.00, u: 'kg', syn: ['clavo', 'clavito de olor'] },
  oregano:       { n: 'Orégano', p: 28.00, u: 'kg', syn: ['oregano seco', 'orégano seco'] },
  comino:        { n: 'Comino', p: 35.00, u: 'kg', syn: ['comino molido', 'comino en polvo'] },
  paprika:       { n: 'Páprika', p: 30.00, u: 'kg', syn: ['paprika', 'pimentón dulce', 'pimenton dulce'] },
  palillo:       { n: 'Palillo', p: 24.00, u: 'kg', syn: ['cúrcuma', 'curcuma', 'turmeric'] },
  mostaza:       { n: 'Mostaza', p: 18.00, u: 'kg', syn: ['mostaza amarilla', 'mostaza preparada'] },
  mayonesa:      { n: 'Mayonesa', p: 18.00, u: 'kg', syn: ['mayo', 'mayonesa casera'] },
  ketchup:       { n: 'Kétchup', p: 14.00, u: 'kg', syn: ['catsup', 'salsa de tomate'] },
  vinagre:       { n: 'Vinagre', p: 5.00, u: 'L', syn: ['vinagre blanco', 'vinagre tinto', 'vinagre de manzana'] },
  aceite_oliva:  { n: 'Aceite de oliva', p: 32.00, u: 'L', syn: ['oliva', 'aceite extra virgen', 'aceite de oliva extra virgen'] },
  aceite_sesamo: { n: 'Aceite de ajonjolí', p: 38.00, u: 'L', syn: ['aceite de sésamo', 'aceite sesamo'] },
  leche_cond:    { n: 'Leche condensada', p: 12.00, u: 'kg', syn: ['condensada', 'leche azucarada'] },
  crema_leche:   { n: 'Crema de leche', p: 16.00, u: 'L', syn: ['nata', 'nata para cocinar', 'crema para batir'] },
  mantequilla:   { n: 'Mantequilla', p: 24.00, u: 'kg', syn: ['mantequilla con sal', 'mantequilla sin sal'] },
  margarina:     { n: 'Margarina', p: 13.00, u: 'kg', syn: ['margarina vegetal'] },
  yogurt:        { n: 'Yogur natural', p: 9.00, u: 'L', syn: ['yogurt', 'yogur', 'yogurt natural', 'yogur griego'] },
  queso_parmesano:{ n: 'Queso parmesano', p: 48.00, u: 'kg', syn: ['parmesano', 'queso rallado parmesano'] },
  queso_mozzarella:{ n: 'Queso mozzarella', p: 28.00, u: 'kg', syn: ['mozzarella', 'queso mozarela'] },
  queso_edam:    { n: 'Queso edam', p: 32.00, u: 'kg', syn: ['queso holandés', 'queso amarillo edam'] },
  jamon:         { n: 'Jamón', p: 28.00, u: 'kg', syn: ['jamonada', 'jamón inglés', 'jamon ingles'] },
  hotdog:        { n: 'Hot dog', p: 18.00, u: 'kg', syn: ['salchicha', 'salchichas', 'vienesa'] },
  chorizo:       { n: 'Chorizo', p: 24.00, u: 'kg', syn: ['chorizos', 'chorizo parrillero'] },
  tocino:        { n: 'Tocino', p: 32.00, u: 'kg', syn: ['bacon', 'panceta ahumada'] },
  pavo:          { n: 'Pavo', p: 18.00, u: 'kg', syn: ['carne de pavo', 'pechuga de pavo'] },
  carne_cordero: { n: 'Carne de cordero', p: 22.00, u: 'kg', syn: ['cordero', 'carnero'] },
  cuy:           { n: 'Cuy', p: 28.00, u: 'kg', syn: ['cobayo', 'conejillo de indias'] },
  trucha:        { n: 'Trucha', p: 16.00, u: 'kg', syn: ['trucha fresca', 'filete de trucha'] },
  langostino:    { n: 'Langostino', p: 30.00, u: 'kg', syn: ['langostinos', 'camarón grande', 'gamba'] },
  choros:        { n: 'Choros', p: 10.00, u: 'kg', syn: ['mejillones', 'choros frescos'] },
  sardina:       { n: 'Sardina en lata', p: 10.00, u: 'kg', syn: ['sardinas', 'sardina en conserva'] },
  leche_coco:    { n: 'Leche de coco', p: 15.00, u: 'L', syn: ['crema de coco', 'coconut milk'] },
  coco:          { n: 'Coco', p: 8.00, u: 'kg', syn: ['coco rallado', 'pulpa de coco'] },
  champinones:   { n: 'Champiñones', p: 18.00, u: 'kg', syn: ['hongos', 'setas', 'champiñón'] },
  esparragos:    { n: 'Espárragos', p: 12.00, u: 'kg', syn: ['esparragos', 'espárrago verde'] },
  alcachofa:     { n: 'Alcachofa', p: 8.00, u: 'kg', syn: ['alcachofas'] },
  berenjena:     { n: 'Berenjena', p: 6.00, u: 'kg', syn: ['berenjenas', 'aubergine'] },
  lechuga:       { n: 'Lechuga', p: 3.00, u: 'kg', syn: ['lechuga americana', 'lechuga crespa', 'escarola'] },
  rabanito:      { n: 'Rabanito', p: 4.00, u: 'kg', syn: ['rábano', 'rabano', 'rábanos'] },
  nabo:          { n: 'Nabo', p: 3.50, u: 'kg', syn: ['nabos'] },
  poro:          { n: 'Poro', p: 5.00, u: 'kg', syn: ['puerro', 'poro fresco'] },
  ajo_por:       { n: 'Ajo poro', p: 5.00, u: 'kg', syn: ['ajo porro'] },
  kion_fresco:   { n: 'Kion fresco', p: 10.00, u: 'kg', syn: ['raíz fresca de jengibre'] },
  aji_panca:     { n: 'Ají panca', p: 8.00, u: 'kg', syn: ['aji panca', 'pasta de ají panca', 'ají colorado'] },
  aji_limo:      { n: 'Ají limo', p: 8.00, u: 'kg', syn: ['aji limo', 'ají limón'] },
  aji_rocoto_pasta:{ n: 'Pasta de rocoto', p: 12.00, u: 'kg', syn: ['rocoto molido', 'crema de rocoto'] },
  papa_huamantanga:{ n: 'Papa huamantanga', p: 4.00, u: 'kg', syn: ['huamantanga'] },
  papa_peruanita:{ n: 'Papa peruanita', p: 4.00, u: 'kg', syn: ['peruanita'] },
  papa_canchan:  { n: 'Papa canchán', p: 3.00, u: 'kg', syn: ['papa rosada', 'canchan'] },
  olluco_fresco: { n: 'Olluco fresco', p: 4.00, u: 'kg', syn: ['olluco'] },
  mashua:        { n: 'Mashua', p: 4.50, u: 'kg', syn: ['añu', 'isaño'] },
  yacon:         { n: 'Yacón', p: 5.00, u: 'kg', syn: ['yacon', 'llacón'] },
  arracacha:     { n: 'Arracacha', p: 5.00, u: 'kg', syn: ['racacha', 'zanahoria blanca'] },
  mani:          { n: 'Maní', p: 12.00, u: 'kg', syn: ['mani', 'cacahuate', 'cacahuetes', 'maní tostado'] },
  nuez:          { n: 'Nuez', p: 38.00, u: 'kg', syn: ['nueces', 'nuez de nogal'] },
  almendra:      { n: 'Almendras', p: 42.00, u: 'kg', syn: ['almendra', 'almendras laminadas'] },
  pasas:         { n: 'Pasas', p: 16.00, u: 'kg', syn: ['uva pasa', 'uvas pasas'] },
  pecana:        { n: 'Pecanas', p: 45.00, u: 'kg', syn: ['pecan', 'nuez pecana'] },
  chia:          { n: 'Chía', p: 18.00, u: 'kg', syn: ['chia', 'semillas de chía'] },
  linaza:        { n: 'Linaza', p: 12.00, u: 'kg', syn: ['semillas de lino', 'lino'] },
  ajonjoli:      { n: 'Ajonjolí', p: 16.00, u: 'kg', syn: ['sésamo', 'sesamo', 'semillas de ajonjolí'] },
  coco_rallado:  { n: 'Coco rallado', p: 18.00, u: 'kg', syn: ['coco seco rallado'] },
  mani_mantequilla:{ n: 'Mantequilla de maní', p: 24.00, u: 'kg', syn: ['crema de cacahuate', 'peanut butter'] },
  fresa:         { n: 'Fresa', p: 7.00, u: 'kg', syn: ['frutilla', 'fresas'] },
  papaya:        { n: 'Papaya', p: 3.50, u: 'kg', syn: ['papayas', 'papaya madura'] },
  piña:          { n: 'Piña', p: 3.50, u: 'kg', syn: ['ananá', 'anana', 'pineapple'] },
  mango:         { n: 'Mango', p: 5.00, u: 'kg', syn: ['mangos'] },
  uva:           { n: 'Uva', p: 8.00, u: 'kg', syn: ['uvas', 'uva verde', 'uva negra'] },
  pera:          { n: 'Pera', p: 5.00, u: 'kg', syn: ['peras'] },
  mandarina:     { n: 'Mandarina', p: 3.50, u: 'kg', syn: ['mandarinas'] },
  limon_naranja: { n: 'Lima', p: 4.00, u: 'kg', syn: ['lima', 'limón dulce'] },
  maracuya:      { n: 'Maracuyá', p: 5.00, u: 'kg', syn: ['maracuya', 'fruta de la pasión', 'parchita'] },
  granadilla:    { n: 'Granadilla', p: 6.00, u: 'kg', syn: ['granadillas'] },
  sandia:        { n: 'Sandía', p: 2.50, u: 'kg', syn: ['sandia', 'patilla'] },
  melon:         { n: 'Melón', p: 3.50, u: 'kg', syn: ['melon', 'melones'] },
  durazno:       { n: 'Durazno', p: 6.00, u: 'kg', syn: ['melocotón', 'melocoton', 'duraznos'] },
  ciruela:       { n: 'Ciruela', p: 7.00, u: 'kg', syn: ['ciruelas'] },
  arandano:      { n: 'Arándanos', p: 28.00, u: 'kg', syn: ['arándano', 'blueberry'] },
  kiwi:          { n: 'Kiwi', p: 12.00, u: 'kg', syn: ['kiwis'] },
  palmito:       { n: 'Palmito', p: 28.00, u: 'kg', syn: ['palmitos'] },
  aceituna_verde:{ n: 'Aceituna verde', p: 18.00, u: 'kg', syn: ['oliva verde', 'aceitunas verdes'] },
  aceituna_negra:{ n: 'Aceituna negra', p: 18.00, u: 'kg', syn: ['oliva negra', 'aceitunas negras'] },
  frejol_canario:{ n: 'Frejol canario', p: 8.00, u: 'kg', syn: ['frijol canario', 'canario'] },
  frejol_negro:  { n: 'Frejol negro', p: 8.00, u: 'kg', syn: ['frijol negro', 'poroto negro'] },
  frejol_panamito:{ n: 'Frejol panamito', p: 8.00, u: 'kg', syn: ['panamito', 'frijol blanco pequeño'] },
  arveja_seca:   { n: 'Arveja partida', p: 7.00, u: 'kg', syn: ['alverja partida', 'guisante seco'] },
  soya:          { n: 'Soya', p: 7.00, u: 'kg', syn: ['soja', 'frijol de soya', 'poroto de soja'] },
  tofu:          { n: 'Tofu', p: 18.00, u: 'kg', syn: ['queso de soya', 'queso de soja'] },
  atun_fresco:   { n: 'Atún fresco', p: 18.00, u: 'kg', syn: ['filete de atún', 'atun fresco'] },
  harina_quinua: { n: 'Harina de quinua', p: 16.00, u: 'kg', syn: ['quinua molida'] },
  maca:          { n: 'Maca', p: 22.00, u: 'kg', syn: ['maca en polvo', 'harina de maca'] },
  chuño_blanco:  { n: 'Chuño blanco', p: 9.00, u: 'kg', syn: ['tunta', 'moraya'] },
  maiz_morado:   { n: 'Maíz morado', p: 5.00, u: 'kg', syn: ['maiz morado', 'maíz para chicha'] },
  mote:          { n: 'Mote', p: 6.00, u: 'kg', syn: ['maíz mote', 'mote pelado', 'maiz pelado'] },
  cancha:        { n: 'Cancha', p: 8.00, u: 'kg', syn: ['maíz cancha', 'cancha serrana', 'maiz tostado'] },
  fideo_cabello: { n: 'Fideo cabello de ángel', p: 6.00, u: 'kg', syn: ['cabello de angel', 'fideo fino'] },
  pasta_tomate:  { n: 'Pasta de tomate', p: 12.00, u: 'kg', syn: ['concentrado de tomate', 'tomate concentrado'] },
  aceituna_pasta:{ n: 'Pasta de aceituna', p: 22.00, u: 'kg', syn: ['paté de aceituna', 'pate de oliva'] },
  caldo_cubito:  { n: 'Caldo en cubo', p: 35.00, u: 'kg', syn: ['cubito de caldo', 'caldo concentrado', 'consomé en cubo'] },
  gelatina:      { n: 'Gelatina', p: 18.00, u: 'kg', syn: ['gelatina en polvo'] },
  coco_leche:   { n: 'Leche de coco', p: 15.00, u: 'L', syn: ['coconut milk'] },
  aceituna_rellena:{ n: 'Aceituna rellena', p: 22.00, u: 'kg', syn: ['aceituna rellena de pimiento'] },
});

const POPULAR = ['papa', 'zapallo', 'cebolla', 'alverjas', 'habas', 'queso', 'choclo', 'huevo', 'palta', 'camote', 'quinua', 'tomate'];

/* items: [idIngrediente, cantidad, nota opcional]
   art: parámetros de la ilustración (ver illustrations.js) */
const RECIPES = [
  { id: 'arroz-con-pollo', t: 'Arroz con Pollo', min: 45, por: 4,
    desc: 'El clásico verde de culantro, ideal para el almuerzo familiar.',
    items: [['pollo', 0.80], ['arroz', 0.50], ['alverjas', 0.25], ['culantro', 0.20]],
    nut: { kcal: 520, prot: 32.0, gras: 15.0, carb: 64.0, fe: 2.8 },
    steps: ['Sazona el pollo con sal y pimienta. Dóralo en una olla con un poco de aceite, 4 minutos por lado, y resérvalo.',
            'En la misma olla, sofríe el culantro licuado con ½ taza de agua por 3 minutos. Agrega las alverjas, el pollo y 3 tazas de agua; cocina 15 minutos.',
            'Añade el arroz lavado, mezcla una sola vez y cocina tapado a fuego bajo por 20 minutos, hasta que quede graneado.'],
    art: { bg: '#E3F1E4', bed: 'greenRice', items: {chicken: 3, pea: 12, herb: 5} } },

  { id: 'pollo-guisado', t: 'Pollo Guisado con Zanahoria y Arroz', min: 50, por: 4,
    desc: 'Guiso casero y rendidor, con zanahoria y cebolla roja.',
    items: [['pollo', 0.80], ['zanahoria', 0.40], ['arroz', 0.40], ['cebolla', 0.30]],
    nut: { kcal: 480, prot: 30.0, gras: 13.0, carb: 58.0, fe: 2.5 },
    steps: ['Corta el pollo en presas, sazónalo con sal y pimienta y dóralo en aceite por 8 minutos.',
            'Agrega la cebolla roja picada y la zanahoria en rodajas; sofríe 5 minutos.',
            'Añade 2 tazas de agua, tapa y cocina a fuego medio por 25 minutos.',
            'Aparte, cocina el arroz con 2 tazas de agua y una pizca de sal. Sirve con el guiso.'],
    art: { bg: '#FBE7D6', bed: 'stew', side: 'rice', items: { chicken: 3, carrotSlice: 6, onion: 3 } } },

  { id: 'sopa-de-pollo', t: 'Sopa Casera de Pollo y Verduras', min: 45, por: 4,
    desc: 'Reconfortante, económica y perfecta para los días fríos.',
    items: [['pollo', 0.50], ['zanahoria', 0.30], ['arroz', 0.10], ['apio', 0.20], ['papa', 0.80]],
    nut: { kcal: 340, prot: 24.0, gras: 7.0, carb: 44.0, fe: 2.0 },
    steps: ['Hierve el pollo en 2 litros de agua con sal por 20 minutos, retirando la espuma.',
            'Agrega la papa en cubos y la zanahoria y el apio picados; cocina 15 minutos.',
            'Añade el arroz y cocina 10 minutos más, hasta que esté suave.',
            'Prueba la sal, agrega pimienta y sirve caliente.'],
    art: { bg: '#FFF1CF', bed: 'broth', bowl: true, items: { chicken: 2, carrot: 6, potato: 4, celery: 4 } } },

  { id: 'aji-de-gallina', t: 'Ají de Gallina', min: 60, por: 4,
    desc: 'Cremoso y amarillito, con papa, huevo y arroz.',
    items: [['pollo', 0.60], ['aji', 0.15], ['leche', 0.40], ['papa', 0.80], ['arroz', 0.40], ['huevo', 0.12, '2 unid.']],
    nut: { kcal: 610, prot: 34.0, gras: 24.0, carb: 62.0, fe: 2.4 },
    steps: ['Sancocha el pollo en agua con sal por 25 minutos y deshiláchalo. Guarda 1 taza del caldo.',
            'Licúa el ají amarillo con la leche evaporada y sofríe la mezcla en aceite por 5 minutos.',
            'Agrega el pollo y el caldo reservado; cocina 10 minutos, hasta que espese.',
            'Sirve sobre papas sancochadas, con arroz y huevo duro.'],
    art: { bg: '#FFF4CC', bed: 'yellowSauce', side: 'rice', items: {egg: 2, potatoSlice: 2} } },

  { id: 'locro-de-zapallo', t: 'Locro de Zapallo', min: 40, por: 4,
    desc: 'Guiso vegetariano y nutritivo, muy de casa.',
    items: [['zapallo', 1.00], ['papa', 0.60], ['queso', 0.15], ['leche', 0.20], ['choclo', 0.40], ['arroz', 0.40]],
    nut: { kcal: 450, prot: 15.0, gras: 13.0, carb: 70.0, fe: 2.1 },
    steps: ['Pela el zapallo y la papa, córtalos en trozos y cocínalos con 1 taza de agua por 20 minutos.',
            'Agrega el choclo en rodajas y aplasta ligeramente el zapallo con una cuchara.',
            'Incorpora la leche y el queso en cubos; cocina 3 minutos sin dejar que hierva.',
            'Sirve con arroz graneado.'],
    art: { bg: '#FDE3C8', bed: 'orangeStew', side: 'rice', items: { potato: 3, cheese: 4, corn: 8, herb: 2 } } },

  { id: 'solterito-arequipeno', t: 'Solterito Arequipeño', min: 30, por: 4,
    desc: 'Ensalada fresca y colorida, orgullo de Arequipa.',
    items: [['habas', 0.30], ['queso', 0.20], ['cebolla', 0.20], ['tomate', 0.30], ['choclo', 0.30], ['aceituna', 0.06], ['rocoto', 0.04]],
    nut: { kcal: 290, prot: 14.0, gras: 12.0, carb: 34.0, fe: 2.0 },
    steps: ['Sancocha las habas y el choclo por 15 minutos. Deja enfriar y desgrana el choclo.',
            'Corta en cubos el queso fresco y el tomate; corta la cebolla roja en pluma.',
            'Pica el rocoto sin venas ni pepas.',
            'Mezcla todo con aceite, sal y pimienta, y decora con las aceitunas.'],
    art: { bg: '#E6F2DA', bed: 'salad', items: { haba: 9, cheese: 6, tomato: 5, onion: 4, corn: 8, olive: 3 } } },

  { id: 'tortilla-de-verduras', t: 'Tortilla de Verduras', min: 25, por: 4,
    desc: 'Rápida, barata y perfecta para aprovechar sobras.',
    items: [['huevo', 0.36, '6 unid.'], ['zanahoria', 0.20], ['cebolla', 0.15], ['alverjas', 0.15], ['papa', 0.30]],
    nut: { kcal: 260, prot: 13.0, gras: 14.0, carb: 20.0, fe: 1.9 },
    steps: ['Pica la cebolla, ralla la zanahoria y corta la papa en cubos pequeños.',
            'Sancocha la papa y las alverjas por 10 minutos y escúrrelas.',
            'Bate los huevos con sal y pimienta y mézclalos con todas las verduras.',
            'Cocina en una sartén con aceite a fuego bajo, 5 minutos por lado.'],
    art: { bg: '#FFF0C2', bed: 'omelet', items: { carrot: 6, pea: 10, onion: 3, herb: 3 } } },

  { id: 'lentejas-con-arroz', t: 'Lentejas con Arroz', min: 45, por: 4,
    desc: 'Menestra rica en hierro, ideal para toda la familia.',
    items: [['lentejas', 0.40], ['arroz', 0.40], ['cebolla', 0.15], ['zanahoria', 0.15], ['tomate', 0.20]],
    nut: { kcal: 480, prot: 21.0, gras: 8.0, carb: 82.0, fe: 5.6 },
    steps: ['Lava las lentejas y cocínalas en 1.5 litros de agua por 25 minutos.',
            'Sofríe la cebolla, el tomate y la zanahoria picados en aceite por 5 minutos.',
            'Agrega el sofrito a las lentejas y cocina 10 minutos más; ajusta la sal.',
            'Cocina el arroz aparte y sirve juntos.'],
    art: { bg: '#F2E6D8', bed: 'lentils', side: 'rice', items: { carrot: 4, herb: 2 } } },

  { id: 'tallarines-rojos', t: 'Tallarines Rojos con Pollo', min: 40, por: 4,
    desc: 'La salsa de tomate casera que a todos les gusta.',
    items: [['fideos', 0.50], ['tomate', 0.60], ['pollo', 0.50], ['cebolla', 0.15], ['zanahoria', 0.10]],
    nut: { kcal: 560, prot: 31.0, gras: 14.0, carb: 76.0, fe: 2.6 },
    steps: ['Corta el pollo en trozos, sazónalo y dóralo en aceite por 8 minutos.',
            'Agrega la cebolla picada, la zanahoria rallada y el tomate licuado; cocina 15 minutos.',
            'Cocina los fideos en agua hirviendo con sal según el paquete y escúrrelos.',
            'Mezcla los fideos con la salsa y el pollo antes de servir.'],
    art: { bg: '#FCE0DA', bed: 'noodles', items: { chicken: 2, herb: 3 } } },

  { id: 'ocopa-arequipena', t: 'Ocopa Arequipeña', min: 35, por: 4,
    desc: 'Papas con crema de huacatay, sabor típico arequipeño.',
    items: [['papa', 1.00], ['queso', 0.20], ['huacatay', 0.05], ['aji', 0.10], ['leche', 0.15], ['huevo', 0.24, '4 unid.']],
    nut: { kcal: 410, prot: 16.0, gras: 19.0, carb: 44.0, fe: 1.8 },
    steps: ['Sancocha las papas y los huevos. Pela las papas y córtalas en rodajas.',
            'Sofríe el ají amarillo en aceite por 3 minutos.',
            'Licúa el ají, el huacatay, el queso fresco y la leche hasta obtener una crema espesa.',
            'Cubre las papas con la crema y decora con huevo duro.'],
    art: { bg: '#EEF0D2', bed: 'ocopa', items: {potatoSlice: 5, egg: 2, herb: 2} } },

  { id: 'guiso-de-quinua', t: 'Guiso de Quinua con Verduras', min: 40, por: 4,
    desc: 'Andino, nutritivo y con mucho hierro.',
    items: [['quinua', 0.30], ['papa', 0.40], ['zapallo', 0.30], ['zanahoria', 0.15], ['cebolla', 0.15], ['queso', 0.10]],
    nut: { kcal: 380, prot: 14.0, gras: 9.0, carb: 60.0, fe: 3.9 },
    steps: ['Lava bien la quinua frotándola con agua varias veces.',
            'Sofríe la cebolla y la zanahoria picadas; agrega la quinua y 3 tazas de agua.',
            'Añade la papa y el zapallo en cubos; cocina tapado por 20 minutos.',
            'Incorpora el queso fresco en cubos al final y sirve caliente.'],
    art: { bg: '#F4EBD9', bed: 'quinoa', items: { pumpkin: 4, carrot: 4, cheese: 3, herb: 2 } } },

  { id: 'arroz-chaufa', t: 'Arroz Chaufa de Pollo', min: 30, por: 4,
    desc: 'Salteado al wok, ideal para usar el arroz del día anterior.',
    items: [['arroz', 0.50], ['pollo', 0.40], ['huevo', 0.18, '3 unid.'], ['cebolla', 0.10], ['zanahoria', 0.10], ['alverjas', 0.10]],
    nut: { kcal: 540, prot: 28.0, gras: 16.0, carb: 70.0, fe: 2.2 },
    steps: ['Cocina el arroz y déjalo enfriar (mejor si es del día anterior).',
            'Bate los huevos y haz una tortilla delgada; córtala en tiras.',
            'Saltea el pollo en trozos con aceite; agrega la cebolla, la zanahoria y las alverjas por 4 minutos.',
            'Agrega el arroz y la tortilla y saltea a fuego alto por 3 minutos.'],
    art: { bg: '#FCEBD2', bed: 'friedRice', items: { chicken: 4, eggbit: 7, pea: 7, carrot: 4 } } },

  { id: 'ensalada-palta-choclo', validated: false, t: 'Ensalada de Palta y Choclo', min: 20, por: 2,
    desc: 'Fresca y sencilla, con ingredientes cotidianos y un toque de limón.',
    items: [['palta', 0.30], ['choclo', 0.25], ['tomate', 0.20], ['pepino', 0.20], ['limon', 0.05]],
    nut: { kcal: 310, prot: 7.0, gras: 18.0, carb: 34.0, fe: 1.7 },
    steps: ['Sancocha el choclo hasta que esté tierno, desgránalo y deja que se enfríe.',
            'Corta la palta, el tomate y el pepino en cubos medianos.',
            'Mezcla con el choclo y agrega jugo de limón, sal y pimienta al gusto.',
            'Sirve inmediatamente para disfrutar la palta fresca.'],
    art: { bg: '#E6F2DA', bed: 'salad', items: {tomato: 5, corn: 8, herb: 3} } },

  { id: 'camote-con-queso', validated: false, t: 'Camote Dorado con Queso Fresco', min: 35, por: 2,
    desc: 'Una combinación sencilla de dulce y salado para una comida ligera.',
    items: [['camote', 0.50], ['queso', 0.12], ['tomate', 0.15], ['huacatay', 0.02]],
    nut: { kcal: 360, prot: 11.0, gras: 9.0, carb: 58.0, fe: 1.8 },
    steps: ['Lava el camote y córtalo en rodajas gruesas.',
            'Cocínalo en agua hasta que esté tierno y escúrrelo bien.',
            'Dora las rodajas en una sartén con unas gotas de aceite.',
            'Sirve con queso fresco desmenuzado y tomate picado. Termina con huacatay.'],
    art: { bg: '#FBE7D6', bed: 'stew', items: { potato: 4, cheese: 4, tomato: 3, herb: 2 } } },

  { id: 'olluquito-con-carne', validated: false, t: 'Olluquito con Carne', min: 45, por: 4,
    desc: 'Guiso tradicional de olluco con carne y un aderezo casero.',
    items: [['olluco', 0.80], ['res', 0.35], ['cebolla', 0.15], ['tomate', 0.20], ['arroz', 0.35]],
    nut: { kcal: 470, prot: 26.0, gras: 12.0, carb: 64.0, fe: 4.0 },
    steps: ['Lava el olluco y córtalo en tiras delgadas. Pica la cebolla y el tomate.',
            'Dora la carne en una olla con un poco de aceite y resérvala.',
            'En la misma olla prepara un aderezo con cebolla y tomate. Incorpora el olluco y la carne.',
            'Agrega un poco de agua, tapa y cocina hasta que el olluco esté tierno. Sirve con arroz.'],
    art: { bg: '#F4E9D7', bed: 'stew', side: 'rice', items: {potato: 4, onion: 3, herb: 2} } },

  { id: 'sudado-pescado-yuca', validated: false, t: 'Sudado de Pescado con Yuca', min: 35, por: 4,
    desc: 'Pescado cocido con tomate, cebolla y un toque de limón.',
    items: [['pescado', 0.60], ['yuca', 0.50], ['tomate', 0.30], ['cebolla', 0.20], ['limon', 0.05]],
    nut: { kcal: 380, prot: 28.0, gras: 8.0, carb: 52.0, fe: 1.8 },
    steps: ['Pela la yuca, córtala en trozos y hiérvela hasta que esté suave.',
            'Corta el tomate y la cebolla en rodajas. Colócalos en una olla con un poco de agua.',
            'Añade el pescado, sal y pimienta. Tapa y cocina a fuego medio hasta que el pescado esté cocido.',
            'Termina con unas gotas de limón y sirve con la yuca sancochada.'],
    art: { bg: '#E4EFF0', bed: 'broth', bowl: true, items: {chicken: 2, tomato: 5, onion: 3, herb: 2} } },

  { id: 'avena-quinua-platano', validated: false, t: 'Avena con Quinua y Plátano', min: 20, por: 2,
    desc: 'Desayuno tibio y sencillo con cereales y fruta.',
    items: [['avena', 0.12], ['quinua', 0.08], ['platano', 0.20], ['leche', 0.30]],
    nut: { kcal: 320, prot: 11.0, gras: 7.0, carb: 56.0, fe: 2.2 },
    steps: ['Lava la quinua y cocínala en agua hasta que esté tierna.',
            'Agrega la avena y la leche. Cocina a fuego bajo, moviendo para que no se pegue.',
            'Añade el plátano en rodajas y cocina un par de minutos más.',
            'Sirve tibio. Puedes ajustar la textura con un poco de agua o leche.'],
    art: { bg: '#F8EBCF', bed: 'yellowSauce', items: {herb: 1} } },

  { id: 'guiso-frejol-camote', validated: false, t: 'Guiso de Frejoles con Camote', min: 50, por: 4,
    desc: 'Menestra casera y rendidora con camote y verduras.',
    items: [['frejol', 0.35], ['camote', 0.50], ['cebolla', 0.15], ['tomate', 0.20]],
    nut: { kcal: 430, prot: 17.0, gras: 6.0, carb: 78.0, fe: 4.8 },
    steps: ['Remoja los frejoles y cocínalos en agua hasta que estén suaves.',
            'Prepara un aderezo con cebolla y tomate picados.',
            'Agrega el aderezo y el camote en cubos a los frejoles. Cocina hasta que el camote esté tierno.',
            'Prueba la sal y sirve caliente.'],
    art: { bg: '#F5E6D6', bed: 'lentils', side: 'rice', items: {potato: 4, onion: 4, herb: 2} } },

  { id: 'ensalada-quinua-palta', validated: false, t: 'Ensalada de Quinua y Palta', min: 25, por: 2,
    desc: 'Ensalada fresca con quinua, palta y verduras de temporada.',
    items: [['quinua', 0.15], ['palta', 0.25], ['tomate', 0.20], ['pepino', 0.20], ['limon', 0.05]],
    nut: { kcal: 350, prot: 9.0, gras: 17.0, carb: 43.0, fe: 2.8 },
    steps: ['Lava la quinua y cocínala en agua hasta que esté suave. Déjala enfriar.',
            'Corta la palta, el tomate y el pepino en cubos.',
            'Mezcla las verduras con la quinua y agrega jugo de limón, sal y pimienta.',
            'Sirve inmediatamente.'],
    art: { bg: '#E6F2DA', bed: 'salad', items: {tomato: 5, herb: 3} } },

  { id: 'sangrecita-saltada', validated: false, t: 'Sangrecita Saltada con Arroz', min: 30, por: 4,
    desc: 'Preparación casera con sangrecita, cebolla y tomate.',
    items: [['sangrecita', 0.30], ['cebolla', 0.15], ['tomate', 0.15], ['papa', 0.40], ['arroz', 0.30]],
    nut: { kcal: 410, prot: 24.0, gras: 9.0, carb: 58.0, fe: 12.0 },
    steps: ['Cocina la sangrecita completamente y córtala en trozos pequeños.', 'Prepara un aderezo con cebolla y tomate picados.', 'Incorpora la sangrecita y cocina unos minutos más hasta integrar los sabores.', 'Sirve con papa sancochada y arroz.'],
    art: { bg: '#F5E1D9', bed: 'stew', side: 'rice', items: { chicken: 3, tomato: 4, onion: 3, herb: 2 } } },

  { id: 'rocoto-relleno', t: 'Rocoto Relleno Arequipeño', min: 75, por: 4, desc: 'Rocotos rellenos con carne, verduras y queso, al estilo arequipeño.',
    items: [['rocoto',0.60],['res',0.35],['cebolla',0.20],['aceituna',0.05],['huevo',0.12],['queso',0.15]], nut:{kcal:430,prot:25,gras:23,carb:30,fe:3.1},
    steps:['Limpia los rocotos retirando venas y semillas; blanquéalos varias veces en agua.','Sofríe cebolla y carne picada; incorpora aceitunas y huevo duro picado.','Rellena los rocotos, cúbrelos con queso y hornéalos hasta gratinar.','Sirve caliente.'], art:{bg:'#F9E5D9',bed:'stew',items:{tomato:3,cheese:3,herb:2}} },
  { id: 'pastel-papa', t: 'Pastel de Papa Arequipeño', min: 65, por: 6, desc: 'Capas de papa con leche, huevo y queso gratinado.',
    items:[['papa',1.20],['leche',0.35],['huevo',0.24],['queso',0.25]], nut:{kcal:390,prot:15,gras:18,carb:43,fe:1.8},
    steps:['Corta las papas en rodajas delgadas.','Bate la leche con los huevos, sal y pimienta.','Acomoda capas de papa y queso en una fuente y vierte la mezcla.','Hornea hasta que la papa esté suave y la superficie dorada.'], art:{bg:'#F7EBD5',bed:'stew',items:{potato:5,cheese:4}} },
  { id: 'adobo-arequipeno', t: 'Adobo Arequipeño', min: 90, por: 4, desc: 'Guiso tradicional de cerdo con ají y cebolla.',
    items:[['cerdo',0.70],['cebolla',0.45],['aji',0.12],['ajo',0.04]], nut:{kcal:510,prot:32,gras:28,carb:22,fe:3.0},
    steps:['Corta la carne en trozos y mézclala con ají, ajo, sal y pimienta.','Deja reposar la preparación para que tome sabor.','Cocina a fuego bajo con cebolla y un poco de agua hasta que la carne esté tierna.','Sirve caliente, tradicionalmente acompañado de pan.'], art:{bg:'#F5E3D8',bed:'stew',items:{chicken:4,onion:4,herb:2}} },
  { id: 'causa-atun', t: 'Causa de Atún', min: 35, por: 4, desc: 'Causa fría de papa amarilla con relleno de atún y palta.',
    items:[['papa',0.90],['atun',0.25],['palta',0.25],['limon',0.05],['aji',0.04]], nut:{kcal:360,prot:17,gras:14,carb:43,fe:2.0},
    steps:['Sancocha las papas, pélalas y prénsalas mientras estén calientes.','Mezcla la papa con limón, ají, sal y un poco de aceite.','Combina el atún con palta en cubos.','Forma capas de papa y relleno; refrigera antes de servir.'], art:{bg:'#F8E9CE',bed:'salad',items:{potato:5,herb:2}} },
  { id: 'papa-huancaina', t: 'Papa a la Huancaína', min: 30, por: 4, desc: 'Papas sancochadas con crema de ají amarillo y queso.',
    items:[['papa',0.90],['queso',0.18],['leche',0.15],['aji',0.10],['huevo',0.12]], nut:{kcal:370,prot:13,gras:19,carb:39,fe:1.7},
    steps:['Sancocha las papas y los huevos; corta las papas en rodajas.','Licúa queso, leche y ají amarillo hasta lograr una crema.','Ajusta la textura con un poco más de leche si hace falta.','Sirve la crema sobre las papas y acompaña con huevo duro.'], art:{bg:'#FFF0CC',bed:'yellowSauce',items:{potatoSlice:5,egg:2}} },
  { id: 'tacu-tacu', t: 'Tacu Tacu de Frejoles', min: 30, por: 3, desc: 'Tortita dorada para aprovechar frejoles y arroz cocidos.',
    items:[['frejol',0.30],['arroz',0.35],['cebolla',0.12],['ajo',0.03]], nut:{kcal:420,prot:16,gras:10,carb:68,fe:4.2},
    steps:['Aplasta ligeramente los frejoles cocidos.','Sofríe cebolla y ajo picados.','Mezcla con arroz cocido y forma una tortilla compacta.','Dora por ambos lados en una sartén con poco aceite.'], art:{bg:'#F1E5D6',bed:'lentils',items:{herb:2}} },
  { id: 'pallares-guisados', t: 'Pallares Guisados', min: 55, por: 4, desc: 'Menestra suave con aderezo de tomate y cebolla.',
    items:[['pallares',0.40],['tomate',0.25],['cebolla',0.15],['zanahoria',0.15]], nut:{kcal:390,prot:19,gras:8,carb:62,fe:4.0},
    steps:['Remoja los pallares y cocínalos en agua hasta que estén tiernos.','Prepara un aderezo con cebolla, tomate y zanahoria.','Añade los pallares con parte de su líquido y cocina unos minutos.','Rectifica la sazón y sirve.'], art:{bg:'#F3EAD8',bed:'lentils',items:{carrot:4,herb:2}} },
  { id: 'garbanzos-espinaca', t: 'Garbanzos con Espinaca', min: 40, por: 4, desc: 'Plato vegetal con legumbres y hojas verdes.',
    items:[['garbanzo',0.35],['espinaca',0.25],['tomate',0.20],['cebolla',0.12]], nut:{kcal:350,prot:17,gras:8,carb:54,fe:5.0},
    steps:['Cocina los garbanzos previamente remojados hasta que estén tiernos.','Sofríe cebolla y tomate picados.','Agrega los garbanzos y la espinaca troceada.','Cocina hasta que la espinaca se ablande y sirve.'], art:{bg:'#E7F0DF',bed:'salad',items:{herb:4,tomato:3}} },
  { id: 'ensalada-tarwi', t: 'Ensalada de Tarwi', min: 20, por: 3, desc: 'Ensalada andina fresca con tarwi, tomate y cebolla.',
    items:[['tarwi',0.30],['tomate',0.20],['cebolla',0.10],['limon',0.04],['perejil',0.03]], nut:{kcal:290,prot:18,gras:9,carb:32,fe:3.2},
    steps:['Enjuaga el tarwi desamargado y escúrrelo.','Corta tomate y cebolla en cubos pequeños.','Mezcla con el tarwi, perejil picado y jugo de limón.','Sazona y sirve fría.'], art:{bg:'#E8F1DF',bed:'salad',items:{tomato:4,herb:4}} },
  { id: 'quinua-desayuno', t: 'Quinua con Leche y Plátano', min: 25, por: 2, desc: 'Desayuno tibio de quinua cocida con leche y fruta.',
    items:[['quinua',0.12],['leche',0.30],['platano',0.15]], nut:{kcal:300,prot:11,gras:7,carb:50,fe:2.2},
    steps:['Lava la quinua y cocínala en agua hasta que esté suave.','Añade leche y cocina a fuego bajo unos minutos.','Sirve con plátano en rodajas y canela al gusto.'], art:{bg:'#F7EEDB',bed:'quinoa',items:{herb:2}} },
  { id: 'panqueques-avena', t: 'Panqueques de Avena y Plátano', min: 20, por: 2, desc: 'Panqueques sencillos para el desayuno, sin harina refinada.',
    items:[['avena',0.12],['platano',0.18],['huevo',0.12],['leche',0.08]], nut:{kcal:290,prot:11,gras:9,carb:40,fe:2.0},
    steps:['Aplasta el plátano y mézclalo con huevo, avena y leche.','Deja reposar la mezcla cinco minutos.','Vierte porciones pequeñas en una sartén antiadherente.','Dora por ambos lados y sirve.'], art:{bg:'#F8EBD8',bed:'omelet',items:{egg:2,herb:2}} },
  { id: 'tortilla-espinaca', t: 'Tortilla de Espinaca', min: 15, por: 2, desc: 'Cena sencilla con huevo y espinaca fresca.',
    items:[['huevo',0.18],['espinaca',0.15],['cebolla',0.08],['queso',0.06]], nut:{kcal:240,prot:16,gras:16,carb:7,fe:3.0},
    steps:['Lava y pica la espinaca.','Sofríe la cebolla y añade la espinaca hasta que reduzca.','Bate los huevos, incorpora el queso y mezcla con las verduras.','Cocina en sartén a fuego bajo hasta cuajar.'], art:{bg:'#EAF1DF',bed:'omelet',items:{herb:4,cheese:2}} },
  { id: 'saltado-verduras', t: 'Saltado de Verduras', min: 25, por: 3, desc: 'Salteado colorido de verduras con sillao.',
    items:[['brocoli',0.20],['zanahoria',0.15],['pimiento',0.15],['cebolla',0.12],['sillao',0.04]], nut:{kcal:210,prot:7,gras:8,carb:29,fe:2.1},
    steps:['Corta las verduras en piezas similares.','Calienta una sartén amplia y saltea cebolla, zanahoria y pimiento.','Añade el brócoli y sillao; cocina hasta que las verduras estén tiernas pero firmes.','Sirve solo o acompañado de arroz.'], art:{bg:'#E9F1E3',bed:'salad',items:{carrot:4,herb:4,tomato:2}} },
  { id: 'crema-zapallo', t: 'Crema de Zapallo', min: 30, por: 4, desc: 'Sopa cremosa y suave para una cena reconfortante.',
    items:[['zapallo',0.70],['papa',0.20],['cebolla',0.10],['leche',0.12]], nut:{kcal:190,prot:5,gras:6,carb:29,fe:1.4},
    steps:['Cocina zapallo, papa y cebolla en agua hasta que estén suaves.','Licúa con parte del líquido de cocción.','Regresa a la olla, añade leche y calienta sin dejar hervir.','Sazona y sirve.'], art:{bg:'#F9E7D4',bed:'orangeStew',items:{pumpkin:5,herb:2}} },
  { id: 'ensalada-beterraga', t: 'Ensalada de Beterraga', min: 25, por: 3, desc: 'Ensalada fresca de beterraga, zanahoria y limón.',
    items:[['beterraga',0.30],['zanahoria',0.15],['limon',0.04],['perejil',0.02]], nut:{kcal:130,prot:3,gras:4,carb:22,fe:1.2},
    steps:['Sancocha la beterraga hasta que esté tierna y deja enfriar.','Pélala y córtala en cubos o láminas.','Ralla la zanahoria y mezcla con la beterraga.','Aliña con limón, perejil, sal y pimienta.'], art:{bg:'#F5E4E2',bed:'salad',items:{carrot:4,herb:2}} },
  { id: 'yuca-huancaina', t: 'Yuca con Salsa de Huancaína', min: 30, por: 4, desc: 'Yuca sancochada acompañada de una crema suave de queso y ají.',
    items:[['yuca',0.70],['queso',0.15],['leche',0.12],['aji',0.08]], nut:{kcal:340,prot:9,gras:12,carb:49,fe:1.5},
    steps:['Pela la yuca, córtala y sancóchala hasta que esté suave.','Licúa queso, leche y ají amarillo hasta obtener una salsa.','Ajusta la sazón y la textura.','Sirve la yuca tibia con la salsa.'], art:{bg:'#F7EBD9',bed:'yellowSauce',items:{potato:5,cheese:3}} },
  { id: 'fideos-verduras', t: 'Fideos con Verduras', min: 25, por: 3, desc: 'Pasta sencilla con tomate, zanahoria y zapallito.',
    items:[['fideos',0.30],['tomate',0.25],['zanahoria',0.12],['zapallito',0.15],['cebolla',0.08]], nut:{kcal:370,prot:12,gras:8,carb:62,fe:2.2},
    steps:['Cocina los fideos en agua con sal y escúrrelos.','Sofríe cebolla, tomate, zanahoria y zapallito picados.','Cocina hasta que las verduras estén suaves.','Mezcla con los fideos y sirve.'], art:{bg:'#F8E3DA',bed:'noodles',items:{tomato:4,herb:2}} },
  { id: 'oca-horno', t: 'Oca al Horno con Hierbas', min: 35, por: 3, desc: 'Oca dorada al horno con ajo y hierbas.',
    items:[['oca',0.60],['ajo',0.03],['perejil',0.02]], nut:{kcal:220,prot:4,gras:5,carb:42,fe:1.5},
    steps:['Lava bien las ocas y córtalas por la mitad.','Mézclalas con ajo, aceite, sal y perejil.','Hornea hasta que estén tiernas y doradas.','Sirve como acompañamiento o plato sencillo.'], art:{bg:'#F5E9D9',bed:'stew',items:{potato:5,herb:3}} },
  { id: 'brocoli-huevo', t: 'Brócoli Salteado con Huevo', min: 20, por: 2, desc: 'Preparación práctica con brócoli y huevo.',
    items:[['brocoli',0.25],['huevo',0.18],['ajo',0.02],['cebolla',0.06]], nut:{kcal:230,prot:15,gras:13,carb:13,fe:2.0},
    steps:['Separa el brócoli en ramitos y cocínalo brevemente al vapor o en agua.','Sofríe ajo y cebolla picados.','Añade el brócoli y luego el huevo batido.','Remueve hasta que el huevo esté completamente cocido.'], art:{bg:'#E8F0E2',bed:'salad',items:{herb:4,egg:2}} },
  { id:'tortilla-verduras',t:'Tortilla de Espinaca y Zanahoria',min:20,por:2,desc:'Una opción sencilla para aprovechar verduras que quedan en la refrigeradora.',items:[['huevo',0.24],['espinaca',0.12],['zanahoria',0.10],['cebolla',0.08]],nut:{kcal:260,prot:17,gras:15,carb:13,fe:2.8},steps:['Lava y pica la espinaca, la zanahoria y la cebolla.','Sofríe las verduras con unas gotas de aceite hasta que estén tiernas.','Bate los huevos, vierte sobre las verduras y cocina a fuego bajo.','Voltea con cuidado y termina de cocinar antes de servir.'],art:{bg:'#E9F1DF',bed:'salad',items:{egg:3,herb:4,carrot:3}}},
  { id:'avena-quinua-manzana',t:'Avena de Quinua con Manzana',min:20,por:2,desc:'Desayuno tibio y rendidor con cereal andino y fruta.',items:[['quinua',0.10],['avena',0.08],['leche',0.35],['manzana',0.20]],nut:{kcal:290,prot:11,gras:7,carb:48,fe:2.4},steps:['Enjuaga la quinua y cocínala en agua durante 12 minutos.','Agrega la avena y la leche; remueve a fuego bajo.','Incorpora la manzana picada y cocina hasta que esté suave.','Sirve tibio. Puedes añadir canela si tienes.'],art:{bg:'#F7EBD9',bed:'porridge',items:{apple:4,herb:2}}},
  { id:'ensalada-lentejas',t:'Ensalada de Lentejas',min:25,por:3,desc:'Una ensalada fresca que también funciona como plato principal.',items:[['lentejas',0.25],['tomate',0.20],['cebolla',0.08],['pepino',0.15],['limon',0.04]],nut:{kcal:310,prot:17,gras:5,carb:48,fe:4.2},steps:['Cocina las lentejas en agua hasta que estén suaves, sin deshacerse.','Escurre y deja enfriar.','Pica tomate, pepino y cebolla en cubos pequeños.','Mezcla todo y aliña con limón, aceite, sal y pimienta.'],art:{bg:'#E8F1E4',bed:'salad',items:{tomato:4,haba:6,herb:3}}},
  { id:'papa-rellena-casera',t:'Papa Rellena Casera',min:50,por:4,desc:'Papa dorada con un relleno sencillo de carne y verduras.',items:[['papa',0.90],['res',0.25],['cebolla',0.12],['huevo',0.12]],nut:{kcal:390,prot:18,gras:13,carb:49,fe:3.1},steps:['Sancocha las papas, pélalas y prénsalas mientras estén tibias.','Sofríe cebolla y carne molida hasta que la carne esté bien cocida; agrega el huevo duro picado.','Forma porciones de papa, coloca el relleno y cierra.','Dora en sartén con poco aceite por todos los lados.'],art:{bg:'#F6E5D2',bed:'stew',items:{potato:7,onion:2}}},
  { id:'salteado-verduras-arroz',t:'Saltado de Verduras con Arroz',min:25,por:3,desc:'Salteado colorido para combinar verduras disponibles.',items:[['arroz',0.30],['zapallito',0.18],['pimiento',0.12],['zanahoria',0.10],['sillao',0.04]],nut:{kcal:340,prot:8,gras:7,carb:61,fe:2.2},steps:['Cocina el arroz y reserva.','Corta las verduras en tiras delgadas.','Saltea primero la zanahoria y luego agrega zapallito y pimiento.','Añade un poco de sillao, mezcla con el arroz y sirve caliente.'],art:{bg:'#F7E8D9',bed:'friedRice',items:{carrot:4,tomato:3}}},
  { id:'pure-zapallo',t:'Puré de Zapallo y Papa',min:30,por:3,desc:'Acompañamiento suave, económico y fácil de preparar.',items:[['zapallo',0.35],['papa',0.35],['leche',0.10],['queso',0.08]],nut:{kcal:220,prot:7,gras:6,carb:36,fe:1.7},steps:['Pela y corta el zapallo y la papa en cubos.','Cocina en agua hasta que ambos estén muy suaves.','Escurre y aplasta hasta formar un puré.','Agrega leche y queso, mezcla y ajusta la sal.'],art:{bg:'#F8E8D3',bed:'yellowSauce',items:{pumpkin:6,cheese:3}}},
  { id:'garbanzos-guisados',t:'Garbanzos Guisados',min:45,por:4,desc:'Legumbres con tomate y zanahoria para un almuerzo que rinde.',items:[['garbanzo',0.30],['tomate',0.20],['cebolla',0.12],['zanahoria',0.12],['papa',0.20]],nut:{kcal:390,prot:18,gras:7,carb:63,fe:4.5},steps:['Remoja los garbanzos desde la noche anterior y cocínalos hasta que estén tiernos.','Prepara un aderezo con cebolla y tomate.','Agrega zanahoria, papa y los garbanzos con un poco de su caldo.','Cocina hasta que las verduras estén suaves y sirve.'],art:{bg:'#F2E8D8',bed:'stew',items:{haba:8,carrot:4,potato:3}}},
  { id:'pescado-sudado',t:'Pescado Sudado con Tomate',min:30,por:2,desc:'Pescado cocido con verduras en su propio jugo.',items:[['pescado',0.35],['tomate',0.20],['cebolla',0.12],['pimiento',0.10],['limon',0.03]],nut:{kcal:280,prot:29,gras:9,carb:18,fe:1.8},steps:['Sazona el pescado con limón, sal y pimienta.','Coloca cebolla, tomate y pimiento en una olla.','Pon el pescado encima, tapa y cocina a fuego medio hasta que esté bien cocido.','Sirve con arroz o papa sancochada si tienes.'],art:{bg:'#E7F0E8',bed:'stew',items:{tomato:5,herb:3}}},
  { id:'camote-huevo',t:'Camote Sancochado con Huevo',min:25,por:2,desc:'Desayuno o cena sencilla con ingredientes accesibles.',items:[['camote',0.35],['huevo',0.18]],nut:{kcal:300,prot:11,gras:7,carb:51,fe:1.7},steps:['Lava y pela el camote; córtalo en trozos medianos.','Cocina en agua hasta que esté suave.','Sancocha los huevos hasta que estén firmes.','Sirve el camote con el huevo y una pizca de sal.'],art:{bg:'#F8E9D7',bed:'stew',items:{potato:5,egg:2}}},
  { id:'ensalada-garbanzos',t:'Ensalada de Garbanzos y Palta',min:15,por:2,desc:'Ensalada fresca con legumbres ya cocidas.',items:[['garbanzo',0.20],['palta',0.18],['tomate',0.15],['limon',0.03]],nut:{kcal:350,prot:12,gras:17,carb:39,fe:3.6},steps:['Usa garbanzos previamente cocidos y escurridos.','Corta la palta y el tomate en cubos.','Mezcla con los garbanzos con cuidado.','Aliña con limón, sal y pimienta.'],art:{bg:'#E8F1E4',bed:'salad',items:{tomato:4,herb:4,haba:5}}},
  { id:'sopa-quinua',t:'Sopa de Quinua y Verduras',min:35,por:4,desc:'Sopa casera con quinua, papa y verduras.',items:[['quinua',0.18],['papa',0.30],['zanahoria',0.12],['apio',0.10],['zapallo',0.18]],nut:{kcal:260,prot:9,gras:5,carb:44,fe:2.8},steps:['Lava la quinua varias veces.','Hierve agua y agrega la quinua con la zanahoria y el apio.','Añade papa y zapallo en cubos.','Cocina hasta que todo esté suave y rectifica la sal.'],art:{bg:'#F7EBD9',bed:'broth',items:{carrot:4,potato:4,pumpkin:3}}},
  { id:'tortitas-atun',t:'Tortitas de Atún y Papa',min:30,por:3,desc:'Una forma práctica de aprovechar una lata de atún.',items:[['atun',0.16],['papa',0.35],['huevo',0.12],['cebolla',0.06]],nut:{kcal:310,prot:20,gras:9,carb:35,fe:2.0},steps:['Sancocha la papa y prénsala.','Escurre el atún y mézclalo con papa, cebolla picada y huevo.','Forma tortitas pequeñas.','Dóralas en sartén con poco aceite hasta que estén firmes por ambos lados.'],art:{bg:'#F6E8D8',bed:'stew',items:{potato:5,egg:2,herb:2}}},
  { id:'salteado-higado',t:'Hígado Encebollado',min:25,por:2,desc:'Preparación rica en hierro; acompaña con arroz o papa.',items:[['higado',0.25],['cebolla',0.15],['tomate',0.10],['pimiento',0.08]],nut:{kcal:290,prot:27,gras:12,carb:17,fe:8.5},steps:['Limpia el hígado y córtalo en tiras.','Sofríe la cebolla y el pimiento.','Agrega el hígado y cocina completamente, evitando que quede crudo.','Añade tomate, ajusta la sazón y sirve caliente.'],art:{bg:'#F4E3D8',bed:'stew',items:{tomato:3,onion:4,herb:2}}},
  { id:'mazamorra-avena',t:'Mazamorra de Avena y Plátano',min:15,por:2,desc:'Preparación dulce sencilla para desayuno o merienda.',items:[['avena',0.10],['platano',0.18],['leche',0.25]],nut:{kcal:280,prot:9,gras:6,carb:49,fe:1.8},steps:['Coloca la avena y la leche en una olla pequeña.','Cocina a fuego bajo removiendo para que no se pegue.','Agrega el plátano aplastado y mezcla.','Retira cuando espese y sirve tibio.'],art:{bg:'#F8EBD9',bed:'porridge',items:{banana:4,herb:2}}},
  { id:'frejoles-arroz',t:'Frejoles con Arroz',min:40,por:4,desc:'Plato rendidor de legumbres, ideal para cocinar en cantidad.',items:[['frejol',0.30],['arroz',0.35],['cebolla',0.12],['tomate',0.12]],nut:{kcal:430,prot:17,gras:6,carb:77,fe:4.6},steps:['Remoja los frejoles y cocínalos hasta que estén tiernos.','Prepara un aderezo con cebolla y tomate.','Agrega los frejoles con parte de su caldo y cocina unos minutos.','Sirve acompañado de arroz graneado.'],art:{bg:'#F1E6D9',bed:'stew',side:'rice',items:{haba:7,herb:2}}}

];

/* Etiquetas de exploración: sirven para las recomendaciones rápidas.
   Las categorías se asignan según los ingredientes y la preparación descrita. */
const RECIPE_TAGS = {
  'arroz-con-pollo': ['almuerzo', 'hierro'],
  'pollo-guisado': ['almuerzo', 'economico'],
  'sopa-de-pollo': ['almuerzo', 'cena', 'economico'],
  'aji-de-gallina': ['almuerzo'],
  'locro-de-zapallo': ['almuerzo', 'cena', 'vegetariano', 'economico'],
  'solterito-arequipeno': ['almuerzo', 'cena', 'vegetariano', 'tiempo', 'economico'],
  'tortilla-de-verduras': ['desayuno', 'cena', 'vegetariano', 'tiempo', 'economico'],
  'lentejas-con-arroz': ['almuerzo', 'cena', 'vegano', 'hierro', 'economico'],
  'tallarines-rojos': ['almuerzo'],
  'ocopa-arequipena': ['almuerzo', 'vegetariano'],
  'guiso-de-quinua': ['almuerzo', 'cena', 'vegetariano', 'hierro'],
  'arroz-chaufa': ['almuerzo', 'tiempo'],
  'ensalada-palta-choclo': ['desayuno', 'cena', 'vegano', 'vegetariano', 'tiempo'],
  'camote-con-queso': ['desayuno', 'cena', 'vegetariano'],
  'olluquito-con-carne': ['almuerzo', 'hierro'],
  'sudado-pescado-yuca': ['almuerzo', 'cena'],
  'avena-quinua-platano': ['desayuno', 'economico'],
  'guiso-frejol-camote': ['almuerzo', 'cena', 'vegano', 'hierro', 'economico'],
  'ensalada-quinua-palta': ['desayuno', 'cena', 'vegano', 'vegetariano', 'tiempo'],
  'sangrecita-saltada': ['almuerzo', 'hierro', 'economico'],
  'rocoto-relleno': ['almuerzo', 'hierro'], 'pastel-papa': ['almuerzo', 'cena', 'vegetariano'],
  'adobo-arequipeno': ['almuerzo', 'hierro'], 'causa-atun': ['almuerzo', 'cena'],
  'papa-huancaina': ['almuerzo', 'vegetariano', 'tiempo'], 'tacu-tacu': ['almuerzo', 'vegano', 'hierro', 'economico'],
  'pallares-guisados': ['almuerzo', 'vegano', 'hierro', 'economico'], 'garbanzos-espinaca': ['almuerzo', 'cena', 'vegano', 'hierro'],
  'ensalada-tarwi': ['almuerzo', 'cena', 'vegano', 'vegetariano', 'tiempo'], 'quinua-desayuno': ['desayuno', 'vegetariano'],
  'panqueques-avena': ['desayuno', 'vegetariano', 'tiempo'], 'tortilla-espinaca': ['desayuno', 'cena', 'vegetariano', 'tiempo'],
  'saltado-verduras': ['almuerzo', 'cena', 'vegano', 'vegetariano', 'tiempo'], 'crema-zapallo': ['cena', 'vegetariano', 'economico'],
  'ensalada-beterraga': ['cena', 'vegano', 'vegetariano', 'tiempo', 'economico'], 'yuca-huancaina': ['almuerzo', 'vegetariano'],
  'fideos-verduras': ['almuerzo', 'vegano', 'vegetariano', 'tiempo', 'economico'], 'oca-horno': ['cena', 'vegano', 'vegetariano', 'economico'],
  'brocoli-huevo': ['desayuno', 'cena', 'vegetariano', 'tiempo'],
};
RECIPES.forEach(recipe => { recipe.tags = RECIPE_TAGS[recipe.id] || []; });

/* Cuestionario SUS (System Usability Scale), tal como figura en la tabla de evaluación */
const SUS_ITEMS = [
  'Creo que me gustaría utilizar este software con frecuencia.',
  'Encontré el software innecesariamente complejo.',
  'Pensé que el software era fácil de usar.',
  'Creo que necesitaría el apoyo de un técnico para poder utilizar este software.',
  'Encontré que las diversas funciones de este software estaban bien integradas.',
  'Pensé que había demasiada inconsistencia en este software.',
  'Imagino que la mayoría de la gente aprendería a usar este software muy rápidamente.',
  'Encontré el software muy incómodo o engorroso de usar.',
  'Me sentí muy seguro al utilizar el software.',
  'Necesité aprender muchas cosas antes de poder empezar a usar este software de manera efectiva.',
];

/* Encuestas de satisfacción y usabilidad · marco HEART (Semana 16)
   Escala: 1 Muy en desacuerdo · 2 En desacuerdo · 3 Neutral · 4 De acuerdo · 5 Totalmente de acuerdo
   Incorporan la retroalimentación de la SUS: comprensión de conceptos de nutrición
   (porciones e indicadores), facilidad de uso y sensación de seguridad. */
const HEART_DIMS = {
  H: 'Happiness · Felicidad / Satisfacción',
  E: 'Engagement · Compromiso',
  A: 'Adoption · Adopción',
  R: 'Retention · Retención',
  T: 'Task Success · Éxito en la tarea',
};
const HEART_SCALE = ['Muy en desacuerdo', 'En desacuerdo', 'Ni de acuerdo ni en desacuerdo', 'De acuerdo', 'Totalmente de acuerdo'];
const HEART_SURVEYS = {
  usuario: {
    title: 'Encuesta para el usuario',
    who: 'Personas que cocinan en casa',
    intro: "Gracias por probar ComeSano, una aplicación que sugiere recetas con los ingredientes que tienes en casa. Responde según tu experiencia. No hay respuestas correctas o incorrectas y tus respuestas son anónimas.",
    items: [
      ['H', "En general, estoy satisfecha(o) con las recetas que ComeSano me sugirió."],
      ['H', "Me gustó la forma en que se presenta cada receta."],
      ['H', "Me sentí cómoda(o) usando la aplicación."],
      ['E', "Las recetas sugeridas con mis ingredientes me parecieron interesantes para prepararlas."],
      ['E', "Guardar recetas en Favoritos me parece útil para consultarlas después."],
      ['E', "Usaría ComeSano al menos una vez por semana para decidir qué cocinar."],
      ['A', "Los globos de ayuda del inicio me ayudaron a empezar a usar la aplicación."],
      ['A', "Agregar mis ingredientes y buscar recetas fue fácil desde la primera vez."],
      ['A', "Entendí qué significan las porciones, las calorías y los gramos que muestra cada receta."],
      ['R', "Volvería a usar ComeSano la próxima vez que no sepa qué cocinar."],
      ['R', "Recomendaría ComeSano a otras familias."],
      ['R', "Volvería a consultar las recetas que guardé en Favoritos."],
      ['T', "Encontré sin dificultad una receta que podía preparar con mis ingredientes."],
      ['T', "Entendí con claridad qué ingredientes me faltaban para preparar cada receta."],
      ['T', "Los pasos de preparación de la receta fueron fáciles de seguir."],
    ],
  },
  nutricionista: {
    title: "Encuesta para el especialista",
    who: "Nutricionistas, estudiantes de nutrición y profesionales de salud",
    intro: "Gracias por revisar ComeSano, una aplicación que sugiere recetas con los ingredientes disponibles en casa y muestra su información nutricional. Responde desde tu formación en nutrición o salud. Tus respuestas son anónimas. Los valores nutricionales del prototipo son referenciales.",
    items: [
      ['H', "En general, estoy satisfecha(o) con la calidad nutricional de las recetas que revisé."],
      ['H', "La información nutricional de cada receta se presenta de forma clara y ordenada."],
      ['H', "Confiaría en las recetas de ComeSano para orientar la alimentación de una familia."],
      ['E', "Revisaría con frecuencia las recetas de ComeSano si se agregaran nuevas."],
      ['E', "Destacar el contenido de hierro en cada receta es útil para prevenir la anemia."],
      ['E', "Mostrar el costo por porción es útil para orientar a familias con poco presupuesto."],
      ['A', "Ubiqué la información nutricional de una receta sin necesidad de ayuda."],
      ['A', "Entendí rápidamente cómo se ajustan las cantidades según el número de personas."],
      ['A', "Los indicadores nutricionales (calorías, proteínas, grasas, carbohidratos y hierro) pueden ser entendidos por una persona sin formación en nutrición."],
      ['R', "Volvería a usar ComeSano como apoyo para orientar la alimentación de las familias."],
      ['R', "Si la aplicación dejara de existir, extrañaría tenerla como herramienta de apoyo."],
      ['R', "Recomendaría ComeSano a otros profesionales o estudiantes de salud."],
      ['T', "Pude revisar los ingredientes, las cantidades y las porciones de una receta sin dificultad."],
      ['T', "Los valores nutricionales por porción me parecen coherentes con los ingredientes de la receta."],
      ['T', "Al cambiar el número de personas, las cantidades se ajustaron de forma correcta."],
    ],
  },
};

/* Guía paso a paso que aparece al abrir la app (integrada desde la v3.4).
   El paso 1 responde al hallazgo de la SUS: el usuario no traía los conceptos de porciones y nutrientes. */
const ONBOARDING_STEPS = [
  { step: 1, color: 'amber', badge: 'Paso 1', title: 'Elige lo que tienes en casa',
    desc: 'Escribe o toca de 3 a 5 ingredientes.',
    tip: 'Prueba con pollo + arroz + zanahoria.' },
  { step: 2, color: 'coral', badge: 'Paso 2', title: 'Abre una receta',
    desc: 'Verás qué te falta, cuánto cuesta y los pasos para prepararla.',
    tip: 'Guarda tus favoritas: se pueden ver sin internet.' },
  { step: 3, color: 'indigo', badge: 'Paso 3', title: '¿Dudas? Mira el manual',
    desc: 'Está en Mi cuenta → Manual de uso, junto con el glosario.',
    tip: 'Evaluamos la app, no a ti.' },
];

/* v3.7 · Sinónimos e ingredientes que la gente busca (revisión del buscador) */
(function () {
  const addSyn = (id, list) => { if (INGREDIENTS[id]) INGREDIENTS[id].syn = [...new Set([...(INGREDIENTS[id].syn || []), ...list])]; };
  addSyn('pollo', ['alitas', 'alas', 'ala', 'pierna', 'piernas', 'pechugas', 'menudencia']);
  addSyn('res', ['lomo', 'lomo fino', 'bife', 'asado', 'res', 'carne', 'carne roja', 'sancochado']);
  addSyn('cerdo', ['chuleta', 'costilla', 'panceta']);
  const nuevos = {
    mondongo: { n: 'Mondongo', p: 14.00, u: 'kg', syn: ['panza', 'callos'] },
    lucuma:   { n: 'Lúcuma', p: 8.00, u: 'kg', syn: ['lucuma'] },
    chirimoya:{ n: 'Chirimoya', p: 7.00, u: 'kg', syn: [] },
    cafe:     { n: 'Café', p: 40.00, u: 'kg', syn: ['cafe', 'café pasado', 'café molido'] },
    te:       { n: 'Té', p: 30.00, u: 'kg', syn: ['te', 'infusión', 'manzanilla', 'anís'] },
    cebada:   { n: 'Cebada', p: 5.00, u: 'kg', syn: ['morón', 'moron', 'trigo morón'] },
  };
  for (const [k, v] of Object.entries(nuevos)) if (!INGREDIENTS[k]) INGREDIENTS[k] = v;
})();

/* Glosario de conceptos (guía paso a paso y manual) */
const GLOSARIO = [
  ['Porción', 'La cantidad de comida que le toca a 1 persona. Una receta «para 4» rinde 4 platos.'],
  ['Calorías (kcal)', 'La energía que te da la comida para moverte durante el día. Un adulto necesita alrededor de 2000 kcal al día.'],
  ['Gramos (g)', 'La unidad de peso de los nutrientes. 1 kg = 1000 g; 0.25 kg es un cuarto de kilo (250 g).'],
  ['Proteínas', 'Forman y reparan los músculos. Están en el pollo, el huevo, el pescado, el queso y las menestras.'],
  ['Carbohidratos', 'La principal fuente de energía: arroz, papa, fideos, pan y quinua.'],
  ['Grasas', 'Dan energía y ayudan a absorber vitaminas. Mejor si vienen del aceite vegetal, la palta o el pescado.'],
  ['Hierro (mg)', 'Ayuda a prevenir la anemia. Se mide en miligramos (mg): 1 g = 1000 mg. Lo tienen la sangrecita, el hígado, las lentejas y la quinua.'],
];

/* v3.8 · Recetas adicionales (platos peruanos y arequipeños de uso familiar).
   Valores nutricionales aproximados de demostración, pendientes de validación por nutricionista. */
(function () {
  const T = (o) => Object.assign({ validated: false }, o);
  const nuevas = [
    T({ id:'lomo-saltado', t:'Lomo Saltado', min:30, por:4, desc:'Clásico salteado de carne con cebolla, tomate y papas.',
      items:[['res',0.50],['cebolla',0.30],['tomate',0.30],['papa',0.60],['aji',0.05],['sillao',0.03],['vinagre',0.02],['arroz',0.40]],
      nut:{kcal:560,prot:31,gras:19,carb:66,fe:4.2},
      steps:['Corta la carne en tiras y sazónala con sal, pimienta y ajo.','Corta las papas en bastones y dóralas en poco aceite o al horno.','Saltea la carne a fuego alto hasta que esté bien cocida y retírala.','Saltea la cebolla y el tomate en gajos con el ají en tiras; agrega sillao y vinagre.','Junta la carne con las verduras, mezcla con las papas y sirve con arroz.'],
      art:{bg:'#F5E3D6',bed:'stew',side:'rice',items:{tomato:4,onion:4,potatoSlice:4}}, tags:['almuerzo','hierro'] }),
    T({ id:'chupe-camarones', t:'Chupe de Camarones', min:60, por:4, desc:'Sopa arequipeña espesa con mariscos, papa, choclo, leche y huevo.',
      items:[['langostino',0.40],['papa',0.50],['choclo',0.30],['habas',0.15],['zapallo',0.15],['leche',0.20],['huevo',0.24],['queso',0.10],['aji_panca',0.03],['arroz',0.08]],
      nut:{kcal:480,prot:30,gras:15,carb:56,fe:3.0},
      steps:['Prepara un aderezo con cebolla, ajo y ají panca.','Agrega agua, la papa en trozos, el choclo, las habas, el zapallo y el arroz; cocina 20 minutos.','Añade los langostinos limpios y cocina hasta que cambien de color (unos 5 minutos).','Baja el fuego, agrega la leche y el queso en cubos.','Rompe los huevos dentro de la sopa sin batir y deja que cuajen antes de servir.'],
      art:{bg:'#F8E1CF',bed:'orangeStew',items:{corn:3,potato:4,haba:3,eggbit:3,cheese:2}}, tags:['almuerzo'] }),
    T({ id:'trucha-frita', t:'Trucha Frita con Papas', min:30, por:2, desc:'Trucha andina dorada con papa sancochada, arroz y limón.',
      items:[['trucha',0.60],['papa',0.40],['arroz',0.20],['limon',0.05],['cebolla',0.08]],
      nut:{kcal:520,prot:36,gras:18,carb:52,fe:1.6},
      steps:['Limpia la trucha, sécala y sazónala con sal, ajo y limón.','Sancocha las papas y cocina el arroz.','Pasa la trucha por un poco de harina y dórala en sartén con poco aceite, 4 a 5 minutos por lado.','Sirve con papa, arroz, una ensalada de cebolla y limón.'],
      art:{bg:'#E6EFEA',bed:'stew',side:'rice',items:{potato:4,onion:2,herb:3}}, tags:['almuerzo','cena'] }),
    T({ id:'cuy-chactado', t:'Cuy Chactado', min:50, por:2, desc:'Plato andino de cuy dorado, servido con papa y ensalada.',
      items:[['cuy',0.90],['papa',0.50],['ajo',0.02],['comino',0.005],['harina_maiz',0.05],['lechuga',0.10]],
      nut:{kcal:610,prot:42,gras:30,carb:40,fe:3.5},
      steps:['Limpia el cuy y sazónalo con ajo, comino y sal; deja reposar 30 minutos.','Pásalo por harina de maíz.','Dóralo en sartén con aceite, aplastándolo con una piedra o peso, hasta que esté bien cocido por dentro.','Sirve con papa sancochada y ensalada de lechuga.'],
      art:{bg:'#F3E2D3',bed:'stew',items:{potato:5,herb:2}}, tags:['almuerzo','hierro'] }),
    T({ id:'choros-chalaca', t:'Choros a la Chalaca', min:25, por:4, desc:'Choros con una sarza fresca de cebolla, tomate, choclo y limón.',
      items:[['choros',0.80],['cebolla',0.20],['tomate',0.20],['choclo',0.25],['limon',0.10],['aji',0.03],['culantro',0.02]],
      nut:{kcal:230,prot:20,gras:4,carb:28,fe:5.5},
      steps:['Lava muy bien los choros y cocínalos al vapor hasta que se abran; descarta los que no abran.','Pica cebolla, tomate, ají y culantro en cubitos; desgrana el choclo cocido.','Mezcla las verduras con jugo de limón y sal.','Coloca la sarza encima de cada choro y sirve frío.'],
      art:{bg:'#E9EFE6',bed:'salad',items:{tomato:4,onion:4,corn:4,herb:2}}, tags:['almuerzo','cena','hierro','tiempo'] }),
    T({ id:'champinones-saltados', t:'Champiñones Saltados con Arroz', min:20, por:3, desc:'Versión vegetariana del saltado, rápida y sabrosa.',
      items:[['champinones',0.40],['cebolla',0.20],['tomate',0.20],['pimiento',0.10],['sillao',0.03],['arroz',0.30]],
      nut:{kcal:330,prot:10,gras:7,carb:57,fe:2.4},
      steps:['Cocina el arroz.','Limpia los champiñones con un paño y córtalos en láminas.','Saltéalos a fuego alto hasta que doren.','Agrega cebolla, tomate y pimiento en tiras, y un chorrito de sillao.','Sirve caliente con el arroz.'],
      art:{bg:'#F1E8DC',bed:'friedRice',items:{tomato:3,onion:3,herb:3}}, tags:['almuerzo','cena','vegano','vegetariano','tiempo'] }),
    T({ id:'ensalada-frutas', t:'Ensalada de Frutas', min:10, por:4, desc:'Frutas de estación picadas; ideal para el desayuno o la lonchera.',
      items:[['papaya',0.40],['mango',0.30],['piña',0.30],['platano',0.24],['manzana',0.20]],
      nut:{kcal:160,prot:2,gras:1,carb:39,fe:0.6},
      steps:['Lava bien todas las frutas.','Pela y corta la papaya, el mango, la piña y el plátano en cubos.','Corta la manzana al final para que no se oscurezca.','Mezcla con cuidado y sirve frío (puedes añadir unas gotas de limón).'],
      art:{bg:'#FBEBD6',bed:'salad',items:{apple:4,banana:3,pumpkin:2}}, tags:['desayuno','vegano','vegetariano','tiempo','economico'] }),
    T({ id:'mazamorra-morada', t:'Mazamorra Morada', min:60, por:6, desc:'Postre peruano de maíz morado con frutas y canela.',
      items:[['maiz_morado',0.50],['piña',0.25],['manzana',0.20],['ciruela',0.10],['azucar',0.20],['maicena',0.08],['canela',0.005],['clavo',0.002]],
      nut:{kcal:210,prot:1,gras:0,carb:52,fe:0.8},
      steps:['Hierve el maíz morado con la cáscara de piña, canela y clavo por 40 minutos; cuela.','Agrega al líquido la piña, la manzana y las ciruelas picadas con el azúcar.','Disuelve la maicena en un poco de agua fría y añádela removiendo.','Cocina a fuego bajo hasta que espese y sirve tibia o fría con canela.'],
      art:{bg:'#EBDDEB',bed:'porridge',items:{apple:4,herb:1}}, tags:['desayuno','vegano','vegetariano'] }),
    T({ id:'estofado-pollo', t:'Estofado de Pollo', min:50, por:4, desc:'Pollo guisado en salsa de tomate con papas, zanahoria y alverjas.',
      items:[['pollo',0.90],['papa',0.50],['zanahoria',0.20],['alverjas',0.15],['tomate',0.30],['cebolla',0.20],['ajo',0.02]],
      nut:{kcal:430,prot:33,gras:14,carb:40,fe:2.4},
      steps:['Dora las presas de pollo y resérvalas.','En la misma olla prepara un aderezo de cebolla, ajo y tomate licuado.','Regresa el pollo, añade un poco de agua y cocina 20 minutos.','Agrega papa, zanahoria y alverjas; cocina hasta que todo esté tierno.','Sirve con arroz si deseas.'],
      art:{bg:'#F8E3D2',bed:'orangeStew',items:{chicken:4,potato:4,carrot:3,pea:5}}, tags:['almuerzo','cena','economico'] }),
    T({ id:'escabeche-pollo', t:'Escabeche de Pollo', min:60, por:4, desc:'Pollo con cebolla en vinagre y ají panca, camote, huevo y aceituna.',
      items:[['pollo',0.80],['cebolla',0.60],['aji_panca',0.05],['vinagre',0.08],['camote',0.40],['huevo',0.24],['aceituna',0.05],['ajo',0.02]],
      nut:{kcal:470,prot:34,gras:16,carb:44,fe:2.6},
      steps:['Cocina las presas de pollo en agua con sal y reserva el caldo.','Corta la cebolla en tiras gruesas y blanquéala con vinagre.','Prepara un aderezo con ajo y ají panca; agrega la cebolla, un poco de caldo y el pollo.','Cocina 10 minutos.','Sirve con camote sancochado, huevo duro y aceitunas.'],
      art:{bg:'#F5E1D5',bed:'stew',items:{chicken:3,onion:6,egg:2,olive:3}}, tags:['almuerzo'] }),
    T({ id:'seco-res-frejoles', t:'Seco de Res con Frejoles', min:90, por:4, desc:'Guiso de carne al culantro con frejoles y arroz.',
      items:[['res',0.70],['culantro',0.08],['cebolla',0.20],['alverjas',0.10],['zanahoria',0.10],['frejol_canario',0.30],['arroz',0.40],['ajo',0.02]],
      nut:{kcal:620,prot:38,gras:17,carb:76,fe:6.0},
      steps:['Remoja los frejoles desde la noche anterior y cocínalos hasta que estén tiernos.','Dora la carne en trozos y retírala.','Licúa el culantro con un poco de agua y prepara un aderezo con cebolla y ajo.','Agrega el culantro licuado, la carne y agua; cocina a fuego bajo hasta que la carne esté suave.','Añade alverjas y zanahoria y sirve con frejoles y arroz.'],
      art:{bg:'#E9EEDC',bed:'stew',side:'rice',items:{pea:6,carrot:3,herb:4}}, tags:['almuerzo','hierro'] }),
    T({ id:'ceviche-pescado', t:'Ceviche de Pescado', min:25, por:4, desc:'Pescado fresco en jugo de limón con cebolla, camote y choclo.',
      items:[['pescado',0.70],['limon',0.40],['cebolla',0.25],['aji_limo',0.02],['culantro',0.02],['camote',0.40],['choclo',0.30]],
      nut:{kcal:320,prot:30,gras:4,carb:41,fe:1.5},
      steps:['Usa pescado muy fresco; córtalo en cubos y sazónalo con sal.','Exprime los limones y corta la cebolla en pluma.','Mezcla el pescado con el limón, el ají limo picado y el culantro; deja reposar 5 minutos.','Agrega la cebolla y sirve de inmediato con camote y choclo sancochados.'],
      art:{bg:'#E5F0EC',bed:'salad',items:{onion:5,corn:3,potatoSlice:3,herb:2}}, tags:['almuerzo','tiempo'] }),
    T({ id:'pollo-horno', t:'Pollo al Horno con Papas', min:70, por:4, desc:'Presas marinadas y horneadas junto con papas doradas.',
      items:[['pollo',1.00],['papa',0.80],['ajo',0.03],['comino',0.005],['limon',0.05],['aji_panca',0.03]],
      nut:{kcal:520,prot:38,gras:20,carb:42,fe:2.0},
      steps:['Marina el pollo con ajo, comino, ají panca, limón y sal por al menos 30 minutos.','Corta las papas en gajos y colócalas en una bandeja con el pollo.','Hornea a 200 °C por 50 a 60 minutos, volteando a la mitad.','Verifica que el pollo esté bien cocido por dentro y sirve con ensalada.'],
      art:{bg:'#F7E4D0',bed:'stew',items:{chicken:4,potatoSlice:5,herb:2}}, tags:['almuerzo','cena'] }),
    T({ id:'sopa-res-verduras', t:'Sopa de Res con Verduras', min:70, por:6, desc:'Caldo casero de carne con papa, zanahoria, apio y fideos.',
      items:[['res',0.50],['papa',0.60],['zanahoria',0.20],['apio',0.10],['fideos',0.15],['choclo',0.30],['cebolla',0.10]],
      nut:{kcal:340,prot:20,gras:8,carb:47,fe:3.2},
      steps:['Hierve la carne en agua con cebolla y sal por 40 minutos; retira la espuma.','Agrega papa, zanahoria, apio y choclo en trozos.','Cuando las verduras estén casi tiernas, añade los fideos.','Cocina 8 minutos más y sirve con culantro o perejil picado.'],
      art:{bg:'#F5E9D9',bed:'broth',items:{carrot:4,potato:4,corn:2,celery:3}}, tags:['almuerzo','cena','hierro','economico'] }),
    T({ id:'arroz-con-leche', t:'Arroz con Leche', min:40, por:6, desc:'Postre casero de arroz cocido en leche con canela.',
      items:[['arroz',0.25],['leche',0.80],['azucar',0.15],['canela',0.005],['clavo',0.002]],
      nut:{kcal:260,prot:7,gras:6,carb:44,fe:0.4},
      steps:['Cocina el arroz en agua con canela y clavo hasta que esté suave.','Agrega la leche y el azúcar.','Cocina a fuego bajo removiendo hasta que espese.','Sirve tibio o frío con canela en polvo.'],
      art:{bg:'#F8EEDD',bed:'porridge',items:{herb:1}}, tags:['desayuno','vegetariano','economico'] }),
    T({ id:'pastel-choclo', t:'Pastel de Choclo', min:60, por:6, desc:'Horneado suave de choclo molido con huevo, leche y queso.',
      items:[['choclo',1.00],['huevo',0.24],['leche',0.20],['queso',0.15],['azucar',0.05],['mantequilla',0.05]],
      nut:{kcal:330,prot:12,gras:13,carb:43,fe:1.2},
      steps:['Desgrana el choclo y lícualo con la leche.','Bate los huevos y mézclalos con el choclo, el azúcar y la mantequilla derretida.','Vierte la mitad en un molde, coloca el queso en tajadas y cubre con el resto.','Hornea a 180 °C por 40 a 45 minutos, hasta que esté firme y dorado.'],
      art:{bg:'#FAEBCB',bed:'omelet',items:{corn:6,cheese:3}}, tags:['almuerzo','cena','vegetariano'] }),
    T({ id:'sopa-habas', t:'Sopa de Habas', min:45, por:4, desc:'Sopa serrana con habas, papa y queso fresco.',
      items:[['habas',0.40],['papa',0.40],['cebolla',0.10],['queso',0.10],['leche',0.10],['huacatay',0.02]],
      nut:{kcal:290,prot:14,gras:7,carb:43,fe:2.9},
      steps:['Prepara un aderezo de cebolla y ajo.','Agrega agua, las habas peladas y la papa en cubos.','Cocina hasta que las habas estén muy suaves y licúa la mitad para espesar.','Añade leche, queso en cubos y un poco de huacatay; sirve caliente.'],
      art:{bg:'#ECEFD8',bed:'broth',items:{haba:6,potato:3,cheese:2}}, tags:['almuerzo','cena','vegetariano','economico'] }),
  ];
  for (const r of nuevas) if (!RECIPES.some(x => x.id === r.id)) RECIPES.push(r);
  /* Etiquetas para recetas que no las tenían */
  const extra = {
    'tortilla-verduras':['desayuno','cena','vegetariano','tiempo'], 'avena-quinua-manzana':['desayuno','vegetariano','economico'],
    'ensalada-lentejas':['almuerzo','cena','vegano','vegetariano','hierro'], 'papa-rellena-casera':['almuerzo','cena'],
    'salteado-verduras-arroz':['almuerzo','cena','vegano','vegetariano','tiempo'], 'pure-zapallo':['cena','vegetariano','economico'],
    'garbanzos-guisados':['almuerzo','vegano','vegetariano','hierro','economico'], 'pescado-sudado':['almuerzo','cena','tiempo'],
    'camote-huevo':['desayuno','cena','vegetariano','economico'], 'ensalada-garbanzos':['cena','vegano','vegetariano','tiempo'],
    'sopa-quinua':['almuerzo','cena','vegano','vegetariano','hierro','economico'], 'tortitas-atun':['almuerzo','cena','economico'],
    'salteado-higado':['almuerzo','hierro','tiempo'], 'mazamorra-avena':['desayuno','vegetariano','tiempo','economico'],
    'frejoles-arroz':['almuerzo','vegano','vegetariano','hierro','economico'],
  };
  for (const r of RECIPES) if (!r.tags || !r.tags.length) r.tags = extra[r.id] || [];
})();

/* v3.9 · Precios referenciales actualizados a noviembre de 2026 (mercados de Arequipa).
   Fuentes: El Búho (mercado San Camilo, 22/11/2026), Diario El Pueblo (29/11/2026),
   Diario Correo y HBA Noticias (mercado Metropolitano, oct.–nov. 2026). */
(function () {
  const P = {
    pollo: 10.5, res: 20, cerdo: 14, higado: 10, cuy: 30, carne_cordero: 22.5, pavo: 18,
    papa: 3.5, papa_peruanita: 7, papa_canchan: 4, papa_huamantanga: 5, camote: 3.8, yuca: 4, olluco: 4.5, oca: 4.5,
    cebolla: 3.5, zanahoria: 5, tomate: 4, choclo: 7, alverjas: 8, zapallo: 5.5, pimiento: 9, beterraga: 4,
    vainita: 6, brocoli: 4, coliflor: 4, lechuga: 3, rocoto: 10, ajo: 18, aji: 8, kion: 8, kion_fresco: 8,
    limon: 5.5, palta: 14, manzana: 6.5, platano: 4.5, papaya: 5.5, piña: 5, mango: 6, naranja: 9,
    mandarina: 7, uva: 8, durazno: 10, sandia: 2, melon: 2,
    trucha: 20, langostino: 32, pescado: 14, quinua: 10, arroz: 3.8, huevo: 7, chuño: 6,
  };
  for (const [k, v] of Object.entries(P)) if (INGREDIENTS[k]) INGREDIENTS[k].p = v;
})();

/* v3.9 · Correcciones de recetas: ingredientes que se usaban en los pasos pero no estaban
   en la lista, y recetas tradicionales ajustadas a su preparación habitual. */
(function () {
  Object.assign(INGREDIENTS, {
    pan: { n: 'Pan francés', p: 7, u: 'kg', syn: ['pan', 'pan de molde', 'pan del día', 'pan tres puntas', 'marraqueta'] },
    galleta: { n: 'Galleta de soda', p: 12, u: 'kg', syn: ['galletas', 'galleta soda', 'galletas de soda', 'galleta salada'] },
  });
  const R = id => RECIPES.find(r => r.id === id);
  const add = (id, ...items) => { const r = R(id); if (!r) return; for (const it of items) if (!r.items.some(x => x[0] === it[0])) r.items.push(it); };
  const set = (id, o) => { const r = R(id); if (r) Object.assign(r, o); };

  set('adobo-arequipeno', {
    desc: 'Plato tradicional de los domingos en Arequipa: cerdo macerado en ají panca y cocido a fuego lento.',
    items: [['cerdo', 0.70], ['cebolla', 0.45], ['aji_panca', 0.10], ['ajo', 0.04], ['vinagre', 0.05], ['comino', 0.005], ['pan', 0.30]],
    steps: ['Licúa el ají panca con el ajo, el comino, el vinagre, sal y un poco de agua.',
      'Corta el cerdo en trozos grandes y cúbrelo con esa mezcla; déjalo macerar al menos 2 horas (mejor toda la noche).',
      'Coloca la carne en una olla con la cebolla en trozos grandes y una taza de agua.',
      'Cocina tapado a fuego bajo durante 1 hora y media, hasta que la carne esté tierna.',
      'Sirve caliente con pan para acompañar el jugo.'] });
  set('aji-de-gallina', {
    items: [['pollo', 0.60], ['aji', 0.15], ['leche', 0.40], ['pan', 0.15], ['cebolla', 0.20], ['ajo', 0.02], ['papa', 0.80], ['arroz', 0.40], ['huevo', 0.12, '2 unid.'], ['aceituna', 0.04]],
    steps: ['Sancocha el pollo en agua con sal por 25 minutos y deshiláchalo. Guarda 2 tazas del caldo.',
      'Remoja el pan en la leche evaporada y lícualo hasta obtener una mezcla suave.',
      'Prepara un aderezo con cebolla picada, ajo y ají amarillo licuado; cocina 5 minutos.',
      'Agrega el pan licuado y el caldo; cocina a fuego bajo, removiendo, hasta que espese. Incorpora el pollo.',
      'Sirve sobre papas sancochadas, con arroz, huevo duro y aceitunas.'] });
  set('ocopa-arequipena', {
    items: [['papa', 1.00], ['queso', 0.20], ['huacatay', 0.05], ['aji', 0.10], ['mani', 0.05], ['galleta', 0.05], ['cebolla', 0.10], ['ajo', 0.02], ['leche', 0.15], ['huevo', 0.24, '4 unid.']],
    steps: ['Sancocha las papas y los huevos. Pela las papas y córtalas en rodajas.',
      'Dora en un poco de aceite el ají amarillo, la cebolla y el ajo por 5 minutos.',
      'Licúa lo dorado con el huacatay, el maní tostado, las galletas, el queso fresco y la leche hasta obtener una crema espesa.',
      'Cubre las papas con la crema y decora con huevo duro.'] });
  set('papa-huancaina', {
    items: [['papa', 0.90], ['queso', 0.18], ['leche', 0.15], ['aji', 0.10], ['galleta', 0.04], ['huevo', 0.12, '2 unid.'], ['aceituna', 0.03]],
    steps: ['Sancocha las papas y los huevos; corta las papas en rodajas.',
      'Licúa el queso, la leche, el ají amarillo y las galletas hasta lograr una crema.',
      'Ajusta la textura con un poco más de leche si hace falta.',
      'Sirve la crema sobre las papas y acompaña con huevo duro y aceitunas.'] });
  set('arroz-con-pollo', {
    items: [['pollo', 0.80], ['arroz', 0.50], ['culantro', 0.20], ['alverjas', 0.20], ['zanahoria', 0.10], ['cebolla', 0.20], ['ajo', 0.02], ['aji', 0.05]],
    steps: ['Sazona el pollo con sal y pimienta. Dóralo en una olla con un poco de aceite, 4 minutos por lado, y resérvalo.',
      'En la misma olla prepara un aderezo con cebolla picada, ajo y ají amarillo; agrega el culantro licuado con ½ taza de agua y cocina 3 minutos.',
      'Incorpora el pollo, las alverjas, la zanahoria en cubos y 3 tazas de agua; cocina 15 minutos.',
      'Añade el arroz lavado, mezcla una sola vez y cocina tapado a fuego bajo por 20 minutos, hasta que quede graneado.'] });
  add('locro-de-zapallo', ['cebolla', 0.15], ['ajo', 0.02], ['aji', 0.03]);
  set('locro-de-zapallo', { steps: ['Prepara un aderezo con cebolla picada, ajo y ají amarillo.',
    'Agrega el zapallo y la papa en trozos con 1 taza de agua; cocina 20 minutos.',
    'Añade el choclo en rodajas y aplasta ligeramente el zapallo con una cuchara.',
    'Incorpora la leche y el queso en cubos; cocina 3 minutos sin dejar que hierva.',
    'Sirve con arroz graneado.'] });
  add('olluquito-con-carne', ['ajo', 0.02], ['aji_panca', 0.02]);
  set('olluquito-con-carne', { steps: ['Lava el olluco y córtalo en tiras delgadas. Pica la cebolla y el tomate.',
    'Dora la carne en una olla con un poco de aceite y resérvala.',
    'En la misma olla prepara un aderezo con cebolla, ajo, ají panca y tomate. Incorpora el olluco y la carne.',
    'Agrega un poco de agua, tapa y cocina hasta que el olluco esté tierno. Sirve con arroz.'] });
  add('rocoto-relleno', ['ajo', 0.02], ['mani', 0.03], ['leche', 0.10]);
  set('rocoto-relleno', { steps: ['Limpia los rocotos retirando venas y semillas; blanquéalos 3 veces en agua hirviendo para quitarles el picor.',
    'Sofríe cebolla, ajo y la carne picada; agrega el maní molido, las aceitunas y el huevo duro picado.',
    'Rellena los rocotos, cúbrelos con una tajada de queso y un chorrito de leche.',
    'Hornea a 180 °C por 20 minutos, hasta gratinar, y sirve caliente.'] });
  add('papa-rellena-casera', ['aceituna', 0.04], ['ajo', 0.01]);
  set('papa-rellena-casera', { steps: ['Sancocha las papas, pélalas y prénsalas mientras estén tibias.',
    'Sofríe cebolla, ajo y carne molida hasta que la carne esté bien cocida; agrega el huevo duro y las aceitunas picadas.',
    'Forma porciones de papa, coloca el relleno al centro y cierra.',
    'Dora en sartén con poco aceite por todos los lados.'] });
  add('lomo-saltado', ['ajo', 0.02]);
  add('chupe-camarones', ['cebolla', 0.20], ['ajo', 0.02]);
  add('trucha-frita', ['ajo', 0.02], ['harina_trigo', 0.05]);
  add('sopa-habas', ['ajo', 0.02]);
})();

/* v3.9 · Se quitan ingredientes repetidos (mismo producto con dos nombres). */
(function () {
  const dup = { coco_leche: 'leche_coco', olluco_fresco: 'olluco', kion_fresco: 'kion' };
  for (const [d, keep] of Object.entries(dup)) {
    if (!INGREDIENTS[d] || !INGREDIENTS[keep]) continue;
    const s = new Set([...(INGREDIENTS[keep].syn || []), ...(INGREDIENTS[d].syn || []), INGREDIENTS[d].n.toLowerCase()]);
    s.delete(INGREDIENTS[keep].n.toLowerCase());
    INGREDIENTS[keep].syn = [...s];
    delete INGREDIENTS[d];
  }
})();

/* v3.9 · 20 recetas nuevas de cocina peruana y arequipeña para el día a día.
   Valores nutricionales aproximados por porción, pendientes de validación por nutricionista. */
(function () {
  if (!INGREDIENTS.albahaca) INGREDIENTS.albahaca = { n: 'Albahaca', p: 10, u: 'kg', syn: ['albaca', 'hojas de albahaca'] };
  const T = o => Object.assign({ validated: false }, o);
  const nuevas = [
    T({ id: 'aguadito-pollo', t: 'Aguadito de Pollo', min: 50, por: 4, desc: 'Sopa espesa de arroz al culantro con pollo y verduras; reconfortante y económica.',
      items: [['pollo', 0.70], ['arroz', 0.25], ['culantro', 0.15], ['alverjas', 0.15], ['zanahoria', 0.15], ['choclo', 0.30], ['cebolla', 0.15], ['ajo', 0.02], ['aji', 0.04]],
      nut: { kcal: 420, prot: 30, gras: 11, carb: 50, fe: 2.6 },
      steps: ['Licúa el culantro con media taza de agua.', 'Prepara un aderezo con cebolla, ajo y ají amarillo; agrega el pollo en presas y dóralo.',
        'Añade 6 tazas de agua y cocina 20 minutos.', 'Incorpora el arroz, la zanahoria, el choclo, las alverjas y el culantro licuado; cocina 20 minutos más hasta que el arroz esté suave.'],
      art: { bg: '#E4EFD9', bed: 'greenRice', items: { chicken: 3, pea: 5, carrot: 3, corn: 2 } }, tags: ['almuerzo', 'cena', 'economico'] }),
    T({ id: 'arroz-tapado', t: 'Arroz Tapado', min: 40, por: 4, desc: 'Arroz moldeado relleno de carne molida, huevo y aceitunas.',
      items: [['arroz', 0.40], ['res', 0.35], ['cebolla', 0.20], ['tomate', 0.15], ['huevo', 0.12, '2 unid.'], ['aceituna', 0.04], ['pasas', 0.03], ['ajo', 0.02]],
      nut: { kcal: 540, prot: 26, gras: 18, carb: 68, fe: 3.4 },
      steps: ['Cocina el arroz graneado.', 'Prepara un aderezo con cebolla, ajo y tomate; agrega la carne molida y cocina hasta que esté bien cocida.',
        'Añade el huevo duro picado, las aceitunas y las pasas.', 'En un tazón engrasado coloca una capa de arroz, luego el relleno y cubre con más arroz; presiona y voltea sobre el plato.'],
      art: { bg: '#F5E9D8', bed: 'rice', items: { egg: 2, olive: 3, tomato: 2, herb: 1 } }, tags: ['almuerzo', 'hierro'] }),
    T({ id: 'sopa-minuta', t: 'Sopa a la Minuta', min: 25, por: 4, desc: 'Sopa rápida de carne molida, fideo cabello de ángel y leche.',
      items: [['res', 0.25], ['fideo_cabello', 0.15], ['leche', 0.20], ['tomate', 0.20], ['cebolla', 0.15], ['huevo', 0.12, '2 unid.'], ['ajo', 0.02], ['oregano', 0.003]],
      nut: { kcal: 360, prot: 21, gras: 13, carb: 38, fe: 2.6 },
      steps: ['Prepara un aderezo con cebolla, ajo y tomate picado; agrega la carne molida.', 'Añade 5 tazas de agua y deja hervir 10 minutos.',
        'Incorpora el fideo cabello de ángel y cocina 4 minutos.', 'Baja el fuego, agrega la leche y los huevos batidos removiendo; termina con orégano.'],
      art: { bg: '#F7E6D2', bed: 'broth', items: { tomato: 3, eggbit: 3, herb: 2 } }, tags: ['cena', 'tiempo', 'economico'] }),
    T({ id: 'cau-cau', t: 'Cau Cau', min: 90, por: 4, desc: 'Guiso criollo de mondongo con papa amarilla, palillo y hierbabuena.',
      items: [['mondongo', 0.60], ['papa', 0.60], ['cebolla', 0.20], ['aji', 0.06], ['palillo', 0.005], ['hierbabuena', 0.02], ['ajo', 0.02], ['arroz', 0.40]],
      nut: { kcal: 470, prot: 24, gras: 12, carb: 64, fe: 3.0 },
      steps: ['Lava muy bien el mondongo y cocínalo en agua con sal hasta que esté suave (unos 60 minutos). Córtalo en cubos.',
        'Prepara un aderezo con cebolla, ajo, ají amarillo y palillo.', 'Agrega el mondongo, la papa en cubos y un poco del caldo; cocina hasta que la papa esté tierna.',
        'Termina con hierbabuena picada y sirve con arroz.'], art: { bg: '#F6E3B9', bed: 'yellowSauce', items: { potato: 6, herb: 3 } }, tags: ['almuerzo'] }),
    T({ id: 'ensalada-rusa', t: 'Ensalada Rusa', min: 30, por: 4, desc: 'Ensalada fría de papa, beterraga, zanahoria y alverjas.',
      items: [['papa', 0.50], ['beterraga', 0.30], ['zanahoria', 0.20], ['alverjas', 0.15], ['mayonesa', 0.08], ['limon', 0.03]],
      nut: { kcal: 230, prot: 5, gras: 9, carb: 32, fe: 1.3 },
      steps: ['Sancocha por separado la papa, la beterraga, la zanahoria y las alverjas.', 'Deja enfriar y corta todo en cubos pequeños.',
        'Mezcla con la mayonesa, unas gotas de limón y sal.', 'Sirve frío como acompañamiento.'],
      art: { bg: '#F4DDE3', bed: 'salad', items: { potato: 4, carrot: 4, pea: 6 } }, tags: ['almuerzo', 'cena', 'vegetariano', 'economico'] }),
    T({ id: 'tallarines-verdes', t: 'Tallarines Verdes', min: 30, por: 4, desc: 'Fideos con salsa de albahaca, espinaca y queso fresco.',
      items: [['fideos', 0.50], ['albahaca', 0.08], ['espinaca', 0.15], ['queso', 0.15], ['leche', 0.20], ['cebolla', 0.10], ['ajo', 0.02]],
      nut: { kcal: 520, prot: 20, gras: 14, carb: 78, fe: 3.6 },
      steps: ['Cocina los fideos en agua con sal según el paquete.', 'Blanquea la albahaca y la espinaca 1 minuto en agua hirviendo.',
        'Licúa las hojas con el queso fresco, la leche, la cebolla y el ajo previamente dorados.', 'Calienta la salsa 3 minutos y mézclala con los fideos.'],
      art: { bg: '#E3EFD8', bed: 'noodles', items: { herb: 6, cheese: 3 } }, tags: ['almuerzo', 'cena', 'vegetariano', 'hierro'] }),
    T({ id: 'saltado-pollo', t: 'Pollo Saltado', min: 30, por: 4, desc: 'Versión de pollo del saltado, con cebolla, tomate y papas.',
      items: [['pollo', 0.60], ['cebolla', 0.30], ['tomate', 0.30], ['papa', 0.60], ['aji', 0.04], ['sillao', 0.03], ['vinagre', 0.02], ['ajo', 0.02], ['arroz', 0.40]],
      nut: { kcal: 520, prot: 33, gras: 14, carb: 66, fe: 2.2 },
      steps: ['Corta el pollo en tiras y sazónalo con sal, pimienta y ajo.', 'Corta las papas en bastones y dóralas en poco aceite o al horno.',
        'Saltea el pollo a fuego alto hasta que esté bien cocido y resérvalo.', 'Saltea la cebolla y el tomate en gajos con el ají; agrega sillao y vinagre.',
        'Junta el pollo con las verduras y las papas; sirve con arroz.'], art: { bg: '#F5E3D6', bed: 'stew', side: 'rice', items: { chicken: 3, tomato: 3, onion: 3, potatoSlice: 3 } }, tags: ['almuerzo'] }),
    T({ id: 'bistec-pobre', t: 'Bistec a lo Pobre', min: 30, por: 2, desc: 'Bistec con arroz, papas, plátano frito y huevo frito.',
      items: [['res', 0.35], ['arroz', 0.20], ['papa', 0.40], ['platano', 0.30], ['huevo', 0.12, '2 unid.'], ['ajo', 0.01]],
      nut: { kcal: 780, prot: 42, gras: 28, carb: 90, fe: 4.8 },
      steps: ['Sazona los bistecs con sal, pimienta y ajo.', 'Cocina el arroz y fríe o dora las papas en bastones.',
        'Dora el plátano en rodajas y fríe los huevos.', 'Cocina los bistecs a fuego alto 3 minutos por lado y sirve todo junto.'],
      art: { bg: '#F4E2CF', bed: 'stew', side: 'rice', items: { egg: 2, banana: 2, potatoSlice: 3 } }, tags: ['almuerzo', 'hierro'] }),
    T({ id: 'chicha-morada', t: 'Chicha Morada', min: 60, por: 8, desc: 'Bebida tradicional de maíz morado con piña, manzana y canela.',
      items: [['maiz_morado', 0.50], ['piña', 0.30], ['manzana', 0.20], ['limon', 0.05], ['azucar', 0.20], ['canela', 0.005], ['clavo', 0.002]],
      nut: { kcal: 110, prot: 1, gras: 0, carb: 27, fe: 0.4 },
      steps: ['Hierve el maíz morado con la cáscara de piña, la canela y el clavo en 3 litros de agua por 45 minutos.', 'Cuela y deja enfriar.',
        'Endulza con azúcar y agrega jugo de limón al gusto.', 'Sirve frío con trocitos de piña y manzana.'],
      art: { bg: '#E9DBEA', bed: 'porridge', items: { apple: 4 } }, tags: ['desayuno', 'vegano', 'vegetariano', 'economico'] }),
    T({ id: 'queso-helado', t: 'Queso Helado Arequipeño', min: 40, por: 6, desc: 'Postre emblemático de Arequipa a base de leche, canela y coco.',
      items: [['leche', 0.80], ['leche_cond', 0.40], ['coco_rallado', 0.05], ['canela', 0.005], ['clavo', 0.002], ['huevo', 0.06, '1 unid.']],
      nut: { kcal: 290, prot: 9, gras: 10, carb: 41, fe: 0.4 },
      steps: ['Hierve la leche evaporada con la canela y el clavo por 10 minutos; retira las especias.', 'Agrega la leche condensada y la yema batida, removiendo a fuego bajo hasta que espese un poco.',
        'Deja enfriar, coloca en un molde y lleva al congelador, removiendo cada 30 minutos para que no se formen cristales.', 'Sirve en rebanadas con canela en polvo y coco rallado.'],
      art: { bg: '#F7EEDD', bed: 'porridge', items: { cheese: 3 } }, tags: ['vegetariano'] }),
    T({ id: 'humitas', t: 'Humitas de Choclo', min: 70, por: 6, desc: 'Masa de choclo molido envuelta en panca y cocida al vapor.',
      items: [['choclo', 1.20], ['mantequilla', 0.08], ['azucar', 0.06], ['leche', 0.10], ['queso', 0.15]],
      nut: { kcal: 280, prot: 8, gras: 11, carb: 40, fe: 0.9 },
      steps: ['Desgrana el choclo, reserva las pancas y muele los granos.', 'Mezcla el choclo molido con la mantequilla derretida, la leche, el azúcar y una pizca de sal.',
        'Coloca porciones de masa en las pancas con un trozo de queso y ciérralas.', 'Cocina al vapor por 45 minutos.'],
      art: { bg: '#FAEBC8', bed: 'omelet', items: { corn: 6, cheese: 2 } }, tags: ['desayuno', 'vegetariano'] }),
    T({ id: 'picarones', t: 'Picarones', min: 120, por: 6, desc: 'Buñuelos de camote y zapallo con miel de panela.',
      items: [['camote', 0.30], ['zapallo', 0.30], ['harina_trigo', 0.50], ['levadura', 0.01], ['panela', 0.30], ['canela', 0.005], ['clavo', 0.002]],
      nut: { kcal: 380, prot: 6, gras: 9, carb: 70, fe: 1.8 },
      steps: ['Sancocha el camote y el zapallo y prénsalos; guarda un poco del agua de cocción.', 'Mezcla el puré tibio con la levadura disuelta y la harina; amasa y deja reposar 1 hora.',
        'Prepara la miel hirviendo la panela con canela, clavo y un poco de agua hasta que espese.', 'Forma anillos y fríelos en aceite caliente hasta dorar; sirve con la miel.'],
      art: { bg: '#F6E0C4', bed: 'orangeStew', items: { pumpkin: 4 } }, tags: ['vegano', 'vegetariano'] }),
    T({ id: 'chairo', t: 'Chairo', min: 120, por: 6, desc: 'Sopa andina de carne, chuño, habas y verduras, típica del sur del Perú.',
      items: [['res', 0.50], ['chuño', 0.20], ['papa', 0.50], ['habas', 0.20], ['zanahoria', 0.15], ['cebada', 0.10], ['cebolla', 0.15], ['hierbabuena', 0.01]],
      nut: { kcal: 410, prot: 25, gras: 9, carb: 57, fe: 4.2 },
      steps: ['Remoja el chuño desde la noche anterior, pélalo y desmenúzalo.', 'Hierve la carne con la cebolla en 3 litros de agua por 1 hora.',
        'Agrega la cebada, el chuño, las habas, la zanahoria y la papa en cubos; cocina 40 minutos.', 'Sirve caliente con hierbabuena picada.'],
      art: { bg: '#EFE3D0', bed: 'broth', items: { haba: 4, potato: 4, carrot: 3, herb: 2 } }, tags: ['almuerzo', 'hierro'] }),
    T({ id: 'ensalada-pollo', t: 'Ensalada de Pollo', min: 25, por: 2, desc: 'Ensalada fresca con pollo sancochado, lechuga, tomate y zanahoria.',
      items: [['pollo', 0.30], ['lechuga', 0.20], ['tomate', 0.20], ['zanahoria', 0.10], ['palta', 0.15], ['limon', 0.04]],
      nut: { kcal: 330, prot: 30, gras: 17, carb: 15, fe: 1.8 },
      steps: ['Sancocha el pollo 20 minutos en agua con sal y deshiláchalo.', 'Lava y corta la lechuga, el tomate y la palta; ralla la zanahoria.',
        'Mezcla todo con jugo de limón, sal y un chorrito de aceite.'], art: { bg: '#E6F0DC', bed: 'salad', items: { chicken: 2, tomato: 3, carrot: 3 } }, tags: ['cena', 'tiempo'] }),
    T({ id: 'pescado-frito-sarza', t: 'Pescado Frito con Sarza', min: 30, por: 4, desc: 'Filetes de pescado dorados con sarza criolla y arroz.',
      items: [['pescado', 0.80], ['cebolla', 0.30], ['limon', 0.08], ['aji', 0.03], ['harina_trigo', 0.08], ['arroz', 0.40], ['ajo', 0.02]],
      nut: { kcal: 480, prot: 36, gras: 14, carb: 50, fe: 1.6 },
      steps: ['Sazona el pescado con sal, ajo y limón.', 'Pásalo por harina y dóralo en sartén con poco aceite, 3 a 4 minutos por lado.',
        'Prepara la sarza con cebolla en pluma, ají en tiras, limón y sal.', 'Sirve el pescado con la sarza y arroz.'],
      art: { bg: '#E5EEF0', bed: 'stew', side: 'rice', items: { onion: 5, herb: 2 } }, tags: ['almuerzo', 'tiempo'] }),
    T({ id: 'chancho-horno', t: 'Chancho al Horno con Camote', min: 120, por: 4, desc: 'Cerdo macerado y horneado, acompañado de camote.',
      items: [['cerdo', 0.90], ['camote', 0.60], ['ajo', 0.03], ['comino', 0.005], ['aji_panca', 0.04], ['vinagre', 0.03], ['cebolla', 0.15]],
      nut: { kcal: 650, prot: 38, gras: 34, carb: 46, fe: 2.6 },
      steps: ['Macera el cerdo con ajo, comino, ají panca, vinagre y sal por al menos 2 horas.', 'Colócalo en una fuente con la cebolla y un poco de agua.',
        'Hornea a 180 °C por 1 hora y media, bañándolo con su jugo.', 'En los últimos 40 minutos agrega el camote en trozos y sirve todo junto.'],
      art: { bg: '#F4DECF', bed: 'stew', items: { potatoSlice: 5, onion: 2, herb: 2 } }, tags: ['almuerzo'] }),
    T({ id: 'pure-papa-pollo', t: 'Puré de Papa con Pollo a la Plancha', min: 35, por: 4, desc: 'Pechuga a la plancha con puré de papa casero.',
      items: [['pollo', 0.60], ['papa', 1.00], ['leche', 0.20], ['mantequilla', 0.04], ['ajo', 0.01], ['lechuga', 0.15]],
      nut: { kcal: 470, prot: 36, gras: 13, carb: 52, fe: 1.9 },
      steps: ['Sancocha las papas, pélalas y prénsalas con la leche caliente, la mantequilla y sal.', 'Sazona los filetes de pollo con sal, pimienta y ajo.',
        'Cocínalos en una sartén caliente con unas gotas de aceite, 5 minutos por lado.', 'Sirve con el puré y una ensalada de lechuga.'],
      art: { bg: '#F2EBDC', bed: 'porridge', items: { chicken: 3, herb: 3 } }, tags: ['almuerzo', 'cena'] }),
    T({ id: 'choclo-queso', t: 'Choclo con Queso', min: 20, por: 4, desc: 'Choclo sancochado con queso fresco: el clásico piqueo arequipeño.',
      items: [['choclo', 1.00], ['queso', 0.25], ['aji', 0.02], ['huacatay', 0.01]],
      nut: { kcal: 300, prot: 13, gras: 11, carb: 40, fe: 1.0 },
      steps: ['Sancocha los choclos en agua con un poco de azúcar por 15 minutos (sin sal para que no se endurezcan).', 'Corta el queso fresco en tajadas.',
        'Si deseas, prepara una uchucuta licuando ají y huacatay.', 'Sirve el choclo caliente con el queso.'],
      art: { bg: '#FAEED0', bed: 'omelet', items: { corn: 6, cheese: 4 } }, tags: ['desayuno', 'cena', 'vegetariano', 'tiempo'] }),
    T({ id: 'sopa-verduras', t: 'Sopa de Verduras', min: 35, por: 4, desc: 'Sopa ligera de verduras de estación con fideos.',
      items: [['zanahoria', 0.20], ['zapallo', 0.25], ['papa', 0.40], ['vainita', 0.15], ['apio', 0.10], ['fideos', 0.10], ['cebolla', 0.15]],
      nut: { kcal: 220, prot: 6, gras: 3, carb: 42, fe: 1.8 },
      steps: ['Prepara un aderezo ligero con la cebolla.', 'Agrega 6 tazas de agua, la papa, la zanahoria, el zapallo, la vainita y el apio en cubos; cocina 20 minutos.',
        'Añade los fideos y cocina 8 minutos más.', 'Sirve caliente con perejil o culantro picado si tienes.'],
      art: { bg: '#F2EAD4', bed: 'broth', items: { carrot: 4, pumpkin: 3, celery: 3, potato: 2 } }, tags: ['cena', 'vegano', 'vegetariano', 'economico'] }),
    T({ id: 'pollo-plancha-ensalada', t: 'Pollo a la Plancha con Ensalada', min: 25, por: 2, desc: 'Plato ligero y rápido con pechuga, ensalada fresca y camote.',
      items: [['pollo', 0.35], ['lechuga', 0.15], ['tomate', 0.20], ['pepino', 0.15], ['camote', 0.30], ['limon', 0.03]],
      nut: { kcal: 390, prot: 36, gras: 8, carb: 42, fe: 1.7 },
      steps: ['Sancocha el camote en rodajas.', 'Sazona el pollo y cocínalo en sartén caliente con unas gotas de aceite, 5 minutos por lado.',
        'Corta la lechuga, el tomate y el pepino; aliña con limón y sal.', 'Sirve el pollo con la ensalada y el camote.'],
      art: { bg: '#E6F0DC', bed: 'salad', items: { chicken: 3, tomato: 3, potatoSlice: 2 } }, tags: ['almuerzo', 'cena', 'tiempo'] }),
  ];
  for (const r of nuevas) if (!RECIPES.some(x => x.id === r.id)) RECIPES.push(r);
})();

/* v3.9 · Ajustes de etiquetas y sinónimos detectados en la revisión. */
(function () {
  const R = id => RECIPES.find(r => r.id === id);
  const tag = (id, ...t) => { const r = R(id); if (r) r.tags = [...new Set([...(r.tags || []), ...t])]; };
  const untag = (id, t) => { const r = R(id); if (r) r.tags = (r.tags || []).filter(x => x !== t); };
  ['lentejas-con-arroz', 'guiso-frejol-camote', 'tacu-tacu', 'pallares-guisados', 'garbanzos-espinaca'].forEach(id => tag(id, 'vegetariano', 'vegano'));
  tag('avena-quinua-platano', 'vegetariano');
  untag('locro-de-zapallo', 'economico');
  // «Cena ligera» promete platos suaves: se quitan los fritos y los de más de 450 kcal por porción.
  ['trucha-frita', 'pollo-horno', 'tallarines-verdes', 'lentejas-con-arroz', 'papa-rellena-casera'].forEach(id => untag(id, 'cena'));
  untag('chicha-morada', 'desayuno'); // es una bebida, no un desayuno
  // Un sinónimo no debe apuntar a dos ingredientes distintos.
  const quitar = { aji: ['ají panca', 'aji panca'], frejol: ['frejol canario', 'frijol canario', 'panamito', 'frijol negro', 'frejol negro', 'frejol panamito'],
    aceituna: ['aceitunas negras', 'aceitunas verdes'], papa: ['papa peruanita', 'papa rosada'], chuño: ['tunta', 'moraya'], coco: ['coco rallado'] };
  for (const [id, list] of Object.entries(quitar)) if (INGREDIENTS[id]) INGREDIENTS[id].syn = (INGREDIENTS[id].syn || []).filter(s => !list.includes(s.toLowerCase()));
})();

/* v3.10.0 · Tiempos y temperaturas en los pasos de cocción (antes decían solo «cocina hasta que…»).
   Se reemplaza el texto exacto; si un paso cambió, se deja como está. */
(function () {
  const T = {
 "pollo-guisado": [
  [
   "Aparte, cocina el arroz con 2 tazas de agua y una pizca de sal. Sirve con el guiso.",
   "Aparte, cocina el arroz con 2 tazas de agua y una pizca de sal: 20 minutos a fuego bajo con la olla tapada. Sirve con el guiso."
  ]
 ],
 "aji-de-gallina": [
  [
   "Remoja el pan en la leche evaporada y lícualo hasta obtener una mezcla suave.",
   "Remoja el pan en la leche evaporada por 5 minutos y lícualo hasta obtener una mezcla suave."
  ],
  [
   "Agrega el pan licuado y el caldo; cocina a fuego bajo, removiendo, hasta que espese. Incorpora el pollo.",
   "Agrega el pan licuado y el caldo; cocina a fuego bajo de 8 a 10 minutos, removiendo, hasta que espese. Incorpora el pollo."
  ]
 ],
 "lentejas-con-arroz": [
  [
   "Cocina el arroz aparte y sirve juntos.",
   "Cocina el arroz aparte (unos 20 minutos a fuego bajo, tapado) y sirve juntos."
  ]
 ],
 "tallarines-rojos": [
  [
   "Cocina los fideos en agua hirviendo con sal según el paquete y escúrrelos.",
   "Cocina los fideos en agua hirviendo con sal de 8 a 10 minutos (o según el paquete) y escúrrelos."
  ]
 ],
 "ocopa-arequipena": [
  [
   "Sancocha las papas y los huevos. Pela las papas y córtalas en rodajas.",
   "Sancocha las papas de 20 a 25 minutos y los huevos 10 minutos. Pela las papas y córtalas en rodajas."
  ]
 ],
 "guiso-de-quinua": [
  [
   "Sofríe la cebolla y la zanahoria picadas; agrega la quinua y 3 tazas de agua.",
   "Sofríe la cebolla y la zanahoria picadas por 5 minutos; agrega la quinua y 3 tazas de agua."
  ]
 ],
 "arroz-chaufa": [
  [
   "Cocina el arroz y déjalo enfriar (mejor si es del día anterior).",
   "Usa arroz ya cocido y frío, mejor si es del día anterior (si no tienes, cocínalo 20 minutos y déjalo enfriar 1 hora antes de empezar)."
  ]
 ],
 "ensalada-palta-choclo": [
  [
   "Sancocha el choclo hasta que esté tierno, desgránalo y deja que se enfríe.",
   "Sancocha el choclo de 15 a 20 minutos hasta que esté tierno, desgránalo y deja que se enfríe."
  ]
 ],
 "camote-con-queso": [
  [
   "Dora las rodajas en una sartén con unas gotas de aceite.",
   "Dora las rodajas en una sartén con unas gotas de aceite, 3 minutos por cada lado."
  ]
 ],
 "olluquito-con-carne": [
  [
   "Dora la carne en una olla con un poco de aceite y resérvala.",
   "Dora la carne en una olla con un poco de aceite por 5 minutos y resérvala."
  ],
  [
   "Agrega un poco de agua, tapa y cocina hasta que el olluco esté tierno. Sirve con arroz.",
   "Agrega media taza de agua, tapa y cocina a fuego bajo de 15 a 20 minutos, hasta que el olluco esté tierno. Sirve con arroz."
  ]
 ],
 "sudado-pescado-yuca": [
  [
   "Añade el pescado, sal y pimienta. Tapa y cocina a fuego medio hasta que el pescado esté cocido.",
   "Añade el pescado, sal y pimienta. Tapa y cocina a fuego medio de 8 a 10 minutos, hasta que el pescado esté cocido."
  ]
 ],
 "avena-quinua-platano": [
  [
   "Agrega la avena y la leche. Cocina a fuego bajo, moviendo para que no se pegue.",
   "Agrega la avena y la leche. Cocina a fuego bajo de 5 a 7 minutos, moviendo para que no se pegue."
  ]
 ],
 "guiso-frejol-camote": [
  [
   "Remoja los frejoles y cocínalos en agua hasta que estén suaves.",
   "Remoja los frejoles desde la noche anterior (8 horas) y cocínalos en agua de 60 a 90 minutos, hasta que estén suaves."
  ],
  [
   "Agrega el aderezo y el camote en cubos a los frejoles. Cocina hasta que el camote esté tierno.",
   "Agrega el aderezo y el camote en cubos a los frejoles. Cocina de 15 a 20 minutos, hasta que el camote esté tierno."
  ]
 ],
 "ensalada-quinua-palta": [
  [
   "Lava la quinua y cocínala en agua hasta que esté suave. Déjala enfriar.",
   "Lava la quinua y cocínala en el doble de agua por 15 minutos, hasta que esté suave. Déjala enfriar."
  ]
 ],
 "sangrecita-saltada": [
  [
   "Cocina la sangrecita completamente y córtala en trozos pequeños.",
   "Cocina la sangrecita en agua hirviendo por 10 minutos, hasta que esté completamente cocida, y córtala en trozos pequeños."
  ],
  [
   "Incorpora la sangrecita y cocina unos minutos más hasta integrar los sabores.",
   "Incorpora la sangrecita y cocina de 3 a 5 minutos más para integrar los sabores."
  ]
 ],
 "rocoto-relleno": [
  [
   "Sofríe cebolla, ajo y la carne picada; agrega el maní molido, las aceitunas y el huevo duro picado.",
   "Sofríe cebolla, ajo y la carne picada por 10 minutos; agrega el maní molido, las aceitunas y el huevo duro picado."
  ]
 ],
 "pastel-papa": [
  [
   "Hornea hasta que la papa esté suave y la superficie dorada.",
   "Hornea a 180 °C de 35 a 40 minutos, hasta que la papa esté suave y la superficie dorada."
  ]
 ],
 "causa-atun": [
  [
   "Sancocha las papas, pélalas y prénsalas mientras estén calientes.",
   "Sancocha las papas de 20 a 25 minutos, pélalas y prénsalas mientras estén calientes."
  ],
  [
   "Forma capas de papa y relleno; refrigera antes de servir.",
   "Forma capas de papa y relleno; refrigera al menos 30 minutos antes de servir."
  ]
 ],
 "papa-huancaina": [
  [
   "Sancocha las papas y los huevos; corta las papas en rodajas.",
   "Sancocha las papas de 20 a 25 minutos y los huevos 10 minutos; corta las papas en rodajas."
  ]
 ],
 "tacu-tacu": [
  [
   "Sofríe cebolla y ajo picados.",
   "Sofríe cebolla y ajo picados por 5 minutos."
  ],
  [
   "Dora por ambos lados en una sartén con poco aceite.",
   "Dora por ambos lados en una sartén con poco aceite, de 3 a 4 minutos por lado."
  ]
 ],
 "pallares-guisados": [
  [
   "Remoja los pallares y cocínalos en agua hasta que estén tiernos.",
   "Remoja los pallares desde la noche anterior (8 horas) y cocínalos en agua de 60 a 90 minutos, hasta que estén tiernos."
  ],
  [
   "Añade los pallares con parte de su líquido y cocina unos minutos.",
   "Añade los pallares con parte de su líquido y cocina de 10 a 15 minutos."
  ]
 ],
 "garbanzos-espinaca": [
  [
   "Cocina los garbanzos previamente remojados hasta que estén tiernos.",
   "Cocina los garbanzos, remojados desde la noche anterior, de 60 a 90 minutos hasta que estén tiernos."
  ],
  [
   "Sofríe cebolla y tomate picados.",
   "Sofríe cebolla y tomate picados por 5 minutos."
  ],
  [
   "Cocina hasta que la espinaca se ablande y sirve.",
   "Cocina de 3 a 5 minutos, hasta que la espinaca se ablande, y sirve."
  ]
 ],
 "quinua-desayuno": [
  [
   "Añade leche y cocina a fuego bajo unos minutos.",
   "Añade la leche y cocina a fuego bajo por 5 minutos."
  ]
 ],
 "panqueques-avena": [
  [
   "Dora por ambos lados y sirve.",
   "Dora por ambos lados, unos 2 minutos por lado, y sirve."
  ]
 ],
 "tortilla-espinaca": [
  [
   "Sofríe la cebolla y añade la espinaca hasta que reduzca.",
   "Sofríe la cebolla por 3 minutos y añade la espinaca hasta que reduzca (1 a 2 minutos)."
  ],
  [
   "Cocina en sartén a fuego bajo hasta cuajar.",
   "Cocina en sartén a fuego bajo de 5 a 7 minutos, hasta cuajar."
  ]
 ],
 "saltado-verduras": [
  [
   "Calienta una sartén amplia y saltea cebolla, zanahoria y pimiento.",
   "Calienta una sartén amplia y saltea a fuego alto cebolla, zanahoria y pimiento por 3 minutos."
  ],
  [
   "Añade el brócoli y sillao; cocina hasta que las verduras estén tiernas pero firmes.",
   "Añade el brócoli y el sillao; cocina de 3 a 4 minutos, hasta que las verduras estén tiernas pero firmes."
  ]
 ],
 "crema-zapallo": [
  [
   "Cocina zapallo, papa y cebolla en agua hasta que estén suaves.",
   "Cocina zapallo, papa y cebolla en agua de 20 a 25 minutos, hasta que estén suaves."
  ],
  [
   "Regresa a la olla, añade leche y calienta sin dejar hervir.",
   "Regresa a la olla, añade la leche y calienta 3 minutos sin dejar hervir."
  ]
 ],
 "ensalada-beterraga": [
  [
   "Sancocha la beterraga hasta que esté tierna y deja enfriar.",
   "Sancocha la beterraga de 40 a 50 minutos, hasta que esté tierna, y deja enfriar."
  ]
 ],
 "fideos-verduras": [
  [
   "Cocina los fideos en agua con sal y escúrrelos.",
   "Cocina los fideos en agua con sal de 8 a 10 minutos y escúrrelos."
  ],
  [
   "Sofríe cebolla, tomate, zanahoria y zapallito picados.",
   "Sofríe cebolla, tomate, zanahoria y zapallito picados por 5 minutos."
  ],
  [
   "Cocina hasta que las verduras estén suaves.",
   "Cocina de 5 a 8 minutos más, hasta que las verduras estén suaves."
  ]
 ],
 "oca-horno": [
  [
   "Hornea hasta que estén tiernas y doradas.",
   "Hornea a 200 °C de 30 a 35 minutos, hasta que estén tiernas y doradas."
  ]
 ],
 "brocoli-huevo": [
  [
   "Sofríe ajo y cebolla picados.",
   "Sofríe ajo y cebolla picados por 3 minutos."
  ]
 ],
 "tortilla-verduras": [
  [
   "Sofríe las verduras con unas gotas de aceite hasta que estén tiernas.",
   "Sofríe las verduras con unas gotas de aceite de 5 a 7 minutos, hasta que estén tiernas."
  ],
  [
   "Bate los huevos, vierte sobre las verduras y cocina a fuego bajo.",
   "Bate los huevos, vierte sobre las verduras y cocina a fuego bajo de 4 a 5 minutos."
  ],
  [
   "Voltea con cuidado y termina de cocinar antes de servir.",
   "Voltea con cuidado y cocina 2 minutos más antes de servir."
  ]
 ],
 "avena-quinua-manzana": [
  [
   "Incorpora la manzana picada y cocina hasta que esté suave.",
   "Incorpora la manzana picada y cocina de 3 a 5 minutos, hasta que esté suave."
  ]
 ],
 "ensalada-lentejas": [
  [
   "Cocina las lentejas en agua hasta que estén suaves, sin deshacerse.",
   "Cocina las lentejas en agua de 20 a 25 minutos, hasta que estén suaves sin deshacerse."
  ]
 ],
 "papa-rellena-casera": [
  [
   "Sancocha las papas, pélalas y prénsalas mientras estén tibias.",
   "Sancocha las papas de 20 a 25 minutos, pélalas y prénsalas mientras estén tibias."
  ],
  [
   "Sofríe cebolla, ajo y carne molida hasta que la carne esté bien cocida; agrega el huevo duro y las aceitunas picadas.",
   "Sofríe cebolla, ajo y carne molida de 10 a 12 minutos, hasta que la carne esté bien cocida; agrega el huevo duro y las aceitunas picadas."
  ],
  [
   "Dora en sartén con poco aceite por todos los lados.",
   "Dora en sartén con poco aceite por todos los lados, de 2 a 3 minutos por lado."
  ]
 ],
 "salteado-verduras-arroz": [
  [
   "Cocina el arroz y reserva.",
   "Cocina el arroz (unos 20 minutos a fuego bajo, tapado) y reserva."
  ],
  [
   "Saltea primero la zanahoria y luego agrega zapallito y pimiento.",
   "Saltea primero la zanahoria por 3 minutos y luego agrega zapallito y pimiento por 3 minutos más."
  ]
 ],
 "pure-zapallo": [
  [
   "Cocina en agua hasta que ambos estén muy suaves.",
   "Cocina en agua de 20 a 25 minutos, hasta que ambos estén muy suaves."
  ]
 ],
 "garbanzos-guisados": [
  [
   "Remoja los garbanzos desde la noche anterior y cocínalos hasta que estén tiernos.",
   "Remoja los garbanzos desde la noche anterior (8 horas) y cocínalos de 60 a 90 minutos, hasta que estén tiernos."
  ],
  [
   "Cocina hasta que las verduras estén suaves y sirve.",
   "Cocina de 10 a 15 minutos, hasta que las verduras estén suaves, y sirve."
  ]
 ],
 "pescado-sudado": [
  [
   "Pon el pescado encima, tapa y cocina a fuego medio hasta que esté bien cocido.",
   "Pon el pescado encima, tapa y cocina a fuego medio de 8 a 10 minutos, hasta que esté bien cocido."
  ]
 ],
 "camote-huevo": [
  [
   "Cocina en agua hasta que esté suave.",
   "Cocina en agua de 20 a 25 minutos, hasta que esté suave."
  ],
  [
   "Sancocha los huevos hasta que estén firmes.",
   "Sancocha los huevos por 10 minutos, hasta que estén firmes."
  ]
 ],
 "sopa-quinua": [
  [
   "Hierve agua y agrega la quinua con la zanahoria y el apio.",
   "Hierve 6 tazas de agua y agrega la quinua con la zanahoria y el apio."
  ],
  [
   "Cocina hasta que todo esté suave y rectifica la sal.",
   "Cocina de 15 a 20 minutos, hasta que todo esté suave, y rectifica la sal."
  ]
 ],
 "tortitas-atun": [
  [
   "Sancocha la papa y prénsala.",
   "Sancocha la papa de 20 a 25 minutos y prénsala."
  ]
 ],
 "salteado-higado": [
  [
   "Sofríe la cebolla y el pimiento.",
   "Sofríe la cebolla y el pimiento por 3 minutos."
  ],
  [
   "Agrega el hígado y cocina completamente, evitando que quede crudo.",
   "Agrega el hígado y cocina de 5 a 7 minutos, hasta que no quede crudo por dentro."
  ]
 ],
 "mazamorra-avena": [
  [
   "Cocina a fuego bajo removiendo para que no se pegue.",
   "Cocina a fuego bajo de 8 a 10 minutos, removiendo para que no se pegue."
  ]
 ],
 "frejoles-arroz": [
  [
   "Remoja los frejoles y cocínalos hasta que estén tiernos.",
   "Remoja los frejoles desde la noche anterior (8 horas) y cocínalos de 60 a 90 minutos, hasta que estén tiernos."
  ],
  [
   "Agrega los frejoles con parte de su caldo y cocina unos minutos.",
   "Agrega los frejoles con parte de su caldo y cocina de 10 a 15 minutos."
  ]
 ],
 "lomo-saltado": [
  [
   "Saltea la carne a fuego alto hasta que esté bien cocida y retírala.",
   "Saltea la carne a fuego alto de 3 a 4 minutos, hasta que esté bien cocida, y retírala."
  ],
  [
   "Saltea la cebolla y el tomate en gajos con el ají en tiras; agrega sillao y vinagre.",
   "Saltea 2 minutos la cebolla y el tomate en gajos con el ají en tiras; agrega sillao y vinagre."
  ]
 ],
 "trucha-frita": [
  [
   "Sancocha las papas y cocina el arroz.",
   "Sancocha las papas de 20 a 25 minutos y cocina el arroz (unos 20 minutos)."
  ]
 ],
 "champinones-saltados": [
  [
   "Cocina el arroz.",
   "Cocina el arroz (unos 20 minutos a fuego bajo, tapado)."
  ]
 ],
 "mazamorra-morada": [
  [
   "Cocina a fuego bajo hasta que espese y sirve tibia o fría con canela.",
   "Cocina a fuego bajo de 10 a 15 minutos, hasta que espese, y sirve tibia o fría con canela."
  ]
 ],
 "estofado-pollo": [
  [
   "Dora las presas de pollo y resérvalas.",
   "Dora las presas de pollo por 5 minutos y resérvalas."
  ],
  [
   "Agrega papa, zanahoria y alverjas; cocina hasta que todo esté tierno.",
   "Agrega papa, zanahoria y alverjas; cocina de 20 a 25 minutos, hasta que todo esté tierno."
  ]
 ],
 "escabeche-pollo": [
  [
   "Cocina las presas de pollo en agua con sal y reserva el caldo.",
   "Cocina las presas de pollo en agua con sal por 25 minutos y reserva el caldo."
  ]
 ],
 "seco-res-frejoles": [
  [
   "Remoja los frejoles desde la noche anterior y cocínalos hasta que estén tiernos.",
   "Remoja los frejoles desde la noche anterior (8 horas) y cocínalos de 60 a 90 minutos, hasta que estén tiernos."
  ],
  [
   "Dora la carne en trozos y retírala.",
   "Dora la carne en trozos por 5 minutos y retírala."
  ],
  [
   "Agrega el culantro licuado, la carne y agua; cocina a fuego bajo hasta que la carne esté suave.",
   "Agrega el culantro licuado, la carne y agua; cocina a fuego bajo de 60 a 90 minutos, hasta que la carne esté suave."
  ]
 ],
 "arroz-con-leche": [
  [
   "Cocina el arroz en agua con canela y clavo hasta que esté suave.",
   "Cocina el arroz en agua con canela y clavo de 20 a 25 minutos, hasta que esté suave."
  ],
  [
   "Cocina a fuego bajo removiendo hasta que espese.",
   "Cocina a fuego bajo de 10 a 15 minutos, removiendo, hasta que espese."
  ]
 ],
 "sopa-habas": [
  [
   "Cocina hasta que las habas estén muy suaves y licúa la mitad para espesar.",
   "Cocina de 20 a 25 minutos, hasta que las habas estén muy suaves, y licúa la mitad para espesar."
  ]
 ],
 "arroz-tapado": [
  [
   "Cocina el arroz graneado.",
   "Cocina el arroz graneado (unos 20 minutos a fuego bajo, tapado)."
  ],
  [
   "Prepara un aderezo con cebolla, ajo y tomate; agrega la carne molida y cocina hasta que esté bien cocida.",
   "Prepara un aderezo con cebolla, ajo y tomate (5 minutos); agrega la carne molida y cocina de 10 a 12 minutos, hasta que esté bien cocida."
  ]
 ],
 "cau-cau": [
  [
   "Agrega el mondongo, la papa en cubos y un poco del caldo; cocina hasta que la papa esté tierna.",
   "Agrega el mondongo, la papa en cubos y un poco del caldo; cocina de 15 a 20 minutos, hasta que la papa esté tierna."
  ]
 ],
 "ensalada-rusa": [
  [
   "Sancocha por separado la papa, la beterraga, la zanahoria y las alverjas.",
   "Sancocha por separado la papa (20 minutos), la beterraga (40 minutos), la zanahoria (15 minutos) y las alverjas (10 minutos)."
  ],
  [
   "Deja enfriar y corta todo en cubos pequeños.",
   "Deja enfriar unos 20 minutos y corta todo en cubos pequeños."
  ]
 ],
 "tallarines-verdes": [
  [
   "Cocina los fideos en agua con sal según el paquete.",
   "Cocina los fideos en agua con sal de 8 a 10 minutos (o según el paquete)."
  ]
 ],
 "saltado-pollo": [
  [
   "Saltea el pollo a fuego alto hasta que esté bien cocido y resérvalo.",
   "Saltea el pollo a fuego alto de 5 a 6 minutos, hasta que esté bien cocido, y resérvalo."
  ],
  [
   "Saltea la cebolla y el tomate en gajos con el ají; agrega sillao y vinagre.",
   "Saltea 2 minutos la cebolla y el tomate en gajos con el ají; agrega sillao y vinagre."
  ]
 ],
 "bistec-pobre": [
  [
   "Cocina el arroz y fríe o dora las papas en bastones.",
   "Cocina el arroz (unos 20 minutos) y fríe las papas en bastones de 8 a 10 minutos, hasta dorar."
  ],
  [
   "Dora el plátano en rodajas y fríe los huevos.",
   "Dora el plátano en rodajas 2 minutos por lado y fríe los huevos de 2 a 3 minutos."
  ]
 ],
 "chicha-morada": [
  [
   "Cuela y deja enfriar.",
   "Cuela y deja enfriar al menos 30 minutos."
  ]
 ],
 "picarones": [
  [
   "Sancocha el camote y el zapallo y prénsalos; guarda un poco del agua de cocción.",
   "Sancocha el camote y el zapallo de 20 a 25 minutos y prénsalos; guarda un poco del agua de cocción."
  ],
  [
   "Forma anillos y fríelos en aceite caliente hasta dorar; sirve con la miel.",
   "Forma anillos y fríelos en aceite caliente de 2 a 3 minutos por lado, hasta dorar; sirve con la miel."
  ]
 ],
 "chairo": [
  [
   "Remoja el chuño desde la noche anterior, pélalo y desmenúzalo.",
   "Remoja el chuño desde la noche anterior (8 horas), pélalo y desmenúzalo."
  ]
 ],
 "pollo-plancha-ensalada": [["Sancocha el camote en rodajas.", "Sancocha el camote en rodajas de 12 a 15 minutos."]],
 "pure-papa-pollo": [
  [
   "Sancocha las papas, pélalas y prénsalas con la leche caliente, la mantequilla y sal.",
   "Sancocha las papas de 20 a 25 minutos, pélalas y prénsalas con la leche caliente, la mantequilla y sal."
  ]
 ]
};
  for (const [id, list] of Object.entries(T)) {
    const r = RECIPES.find(x => x.id === id); if (!r) continue;
    for (const [a, b] of list) { const i = r.steps.indexOf(a); if (i >= 0) r.steps[i] = b; }
  }
})();

/* v3.10.0 · Tiempo total coherente con los pasos (sin contar el remojo ni el macerado de una noche). */
(function () {
  const MIN = { 'guiso-frejol-camote': 110, 'pallares-guisados': 110, 'garbanzos-espinaca': 100, 'garbanzos-guisados': 110, 'frejoles-arroz': 105,
    'seco-res-frejoles': 120, 'causa-atun': 55, 'ensalada-beterraga': 60, 'trucha-frita': 40, 'ensalada-rusa': 60, 'bistec-pobre': 35, 'chicha-morada': 75 };
  for (const [id, m] of Object.entries(MIN)) { const r = RECIPES.find(x => x.id === id); if (!r) continue; r.min = m; if (m > 30) r.tags = r.tags.filter(t => t !== 'tiempo'); }
})();

/* v3.10.0 · Precios actualizados con reportes de mercados de Arequipa del 14 al 29 de noviembre de 2026
   (Diario Correo: Mi Mercado y Nueva Esperanza; Diario El Pueblo; Revelación) y, para envasados, Plaza Vea.
   Corrección importante: la leche evaporada estaba en S/ 4.50 por litro, pero una lata de 390 g ya cuesta cerca de S/ 4.50. */
(function () {
  const P = {
    // Verduras y tubérculos (mercados de la plataforma Andrés Avelino Cáceres y Feria Altiplano)
    tomate: 3.50, cebolla: 3.00, zanahoria: 4.50, papa: 3.50, camote: 3.50, choclo: 6.00, alverjas: 7.00, vainita: 7.00,
    habas: 3.50, pepino: 3.00, pimiento: 8.00, limon: 6.00, zapallo: 5.50, yuca: 4.00, beterraga: 4.00, brocoli: 4.00,
    ajo: 18.00, aji: 8.00, chuño: 5.00, quinua: 10.00,
    // Frutas
    platano: 4.00, manzana: 7.00, piña: 3.00, mango: 12.00, palta: 15.00,
    // Carnes y pescados
    pollo: 10.50, res: 20.00, cerdo: 15.00, pescado: 14.00, trucha: 20.00, langostino: 32.00,
    // Abarrotes y envasados
    arroz: 3.00, azucar: 3.00, leche: 11.00, leche_cond: 15.50, queso: 20.00, pan: 9.50,
    frejol: 9.00, frejol_canario: 10.00, lentejas: 6.00,
  };
  for (const [k, v] of Object.entries(P)) if (INGREDIENTS[k]) INGREDIENTS[k].p = v;
})();

/* v3.10.0 · Cómo se compra cada ingrediente en el mercado (para la Lista de compras).
   [kg por unidad de compra, nombre singular, plural]. Lo que no está aquí se compra por cuarto de kilo.
   En el mercado no venden 25 g de cebolla: se compra 1 cebolla, 1 atado de culantro o ¼ kg de alverjas,
   y por cada producto se cobra un mínimo (BUY_MIN). */
const BUY_MIN = 0.50;
const BUY = {
  cebolla: [0.2, 'unidad', 'unidades'], zanahoria: [0.12, 'unidad', 'unidades'], tomate: [0.15, 'unidad', 'unidades'],
  limon: [0.04, 'unidad', 'unidades'], ajo: [0.04, 'cabeza', 'cabezas'], palta: [0.2, 'unidad', 'unidades'],
  platano: [0.15, 'unidad', 'unidades'], manzana: [0.18, 'unidad', 'unidades'], pepino: [0.3, 'unidad', 'unidades'],
  pimiento: [0.15, 'unidad', 'unidades'], rocoto: [0.1, 'unidad', 'unidades'], lechuga: [0.3, 'unidad', 'unidades'],
  brocoli: [0.4, 'unidad', 'unidades'], camote: [0.3, 'unidad', 'unidades'], beterraga: [0.2, 'unidad', 'unidades'],
  zapallito: [0.25, 'unidad', 'unidades'], mango: [0.3, 'unidad', 'unidades'], piña: [1.5, 'unidad', 'unidades'],
  papaya: [1.5, 'unidad', 'unidades'], choclo: [0.3, 'mazorca', 'mazorcas'], huevo: [0.06, 'unidad', 'unidades'],
  pan: [0.035, 'unidad', 'unidades'], aji: [0.05, 'unidad', 'unidades'], aji_limo: [0.02, 'unidad', 'unidades'],
  apio: [0.3, 'atado', 'atados'], culantro: [0.1, 'atado', 'atados'], perejil: [0.1, 'atado', 'atados'],
  huacatay: [0.1, 'atado', 'atados'], hierbabuena: [0.1, 'atado', 'atados'], albahaca: [0.1, 'atado', 'atados'],
  espinaca: [0.3, 'atado', 'atados'],
  leche: [0.39, 'lata', 'latas'], leche_cond: [0.393, 'lata', 'latas'], atun: [0.17, 'lata', 'latas'],
  fideos: [0.5, 'bolsa', 'bolsas'], fideo_cabello: [0.25, 'bolsa', 'bolsas'], avena: [0.45, 'bolsa', 'bolsas'],
  sillao: [0.16, 'botella', 'botellas'], vinagre: [0.5, 'botella', 'botellas'], mayonesa: [0.1, 'sobre', 'sobres'],
  maicena: [0.2, 'caja', 'cajas'], levadura: [0.01, 'sobre', 'sobres'], galleta: [0.035, 'paquete', 'paquetes'],
  mantequilla: [0.1, 'barra', 'barras'], comino: [0.02, 'sobre', 'sobres'], canela: [0.01, 'sobre', 'sobres'],
  clavo: [0.01, 'sobre', 'sobres'], oregano: [0.01, 'sobre', 'sobres'], palillo: [0.02, 'sobre', 'sobres'],
  arroz: [0.5, 'medio kilo', 'medios kilos'], azucar: [0.5, 'medio kilo', 'medios kilos'], papa: [0.5, 'medio kilo', 'medios kilos'],
  harina_trigo: [0.5, 'medio kilo', 'medios kilos'], yuca: [0.5, 'medio kilo', 'medios kilos'],
};

/* v3.10 · Sustitutos razonables para cuando falta un ingrediente (se muestran en la receta). */
const SUBS = {
  alverjas: ['vainita', 'habas'], vainita: ['alverjas'], habas: ['alverjas'],
  papa: ['camote', 'yuca'], camote: ['papa'], yuca: ['papa'],
  arroz: ['quinua'], quinua: ['arroz'], avena: ['quinua'],
  fideos: ['fideo_cabello'], fideo_cabello: ['fideos'],
  perejil: ['culantro'], culantro: ['perejil'],
  lentejas: ['frejol', 'garbanzo'], frejol: ['lentejas', 'frejol_canario'], frejol_canario: ['frejol'], garbanzo: ['frejol'], pallares: ['frejol'],
  galleta: ['pan'], pan: ['galleta'],
  platano: ['manzana'], manzana: ['platano'],
  trucha: ['pescado'], pescado: ['trucha'],
  aji_limo: ['rocoto', 'aji'], rocoto: ['aji_limo'],
  limon: ['vinagre'], vinagre: ['limon'], zapallito: ['zapallo'],
};
const SUBS_TXT = { mantequilla: 'un poco de aceite de tu despensa', leche_cond: 'leche evaporada con azúcar' };


/* v3.13 · Precios actualizados con fuente (mercado San Camilo, Arequipa, 22 nov 2026) */
const PRICE_SRC = {};
(function () {
  const sanCamilo = { cebolla: 4, zanahoria: 5, alverjas: 8, pimiento: 10, camote: 4, papa: 4, papa_canchan: 4, pollo: 11, limon: 5, platano: 5, manzana: 6, zapallo: 5.5, beterraga: 4, mandarina: 7, papaya: 5.5, sandia: 2, melon: 2 };
  for (const [k, v] of Object.entries(sanCamilo)) if (INGREDIENTS[k]) { INGREDIENTS[k].p = v; PRICE_SRC[k] = 'Mercado San Camilo, 22 nov 2026'; }
})();

/* v3.13.3 · Precios oficiales SISAP-MIDAGRI (sugerencia del docente).
   Fuente: SISAP-MIDAGRI, «Mercados minoristas de Arequipa: Min. Prec. Prom.», reporte del 02/12/2026
   (elaboración MINAGRI-DGESEP-DEIA, Área de Comercio). Precio promedio minorista en S/ por kg o litro.
   Cuando el SISAP trae varias variedades, se usa la más común en las recetas y se indica cuál. Los
   productos que el SISAP no publica conservan el precio del mercado San Camilo o el de referencia. */
const SISAP_FECHA = '2 dic 2026';
const SISAP_AQP = {
  pollo: [10.35, 'Carne de pollo eviscerado'], res: [22.00, 'Carne fresca de vacuno'], cerdo: [15.50, 'Carne de porcino'],
  carne_cordero: [26.00, 'Carne de oveja'], huevo: [9.00, 'Huevos rosados'], leche: [10.89, 'Leche evaporada, lata 395 g a S/ 4.30'],
  arroz: [5.20, 'Arroz superior'], fideos: [7.25, 'Fideos tallarín'], azucar: [5.40, 'Azúcar blanca a granel'], azucar_rubia: [5.40, 'Azúcar rubia a granel'],
  lentejas: [8.25, 'Lenteja'], garbanzo: [9.25, 'Garbanzo'], frejol_canario: [11.90, 'Frijol canario'], pallares: [10.00, 'Pallar'],
  papa: [3.90, 'Papa yungay'], papa_canchan: [5.63, 'Papa canchán'], papa_peruanita: [5.50, 'Papa peruanita'], camote: [3.65, 'Camote morado'],
  yuca: [4.00, 'Yuca blanca'], olluco: [4.80, 'Olluco largo'], cebolla: [2.90, 'Cebolla cabeza roja'], tomate: [4.00, 'Tomate'],
  zanahoria: [6.00, 'Zanahoria'], zapallo: [4.00, 'Zapallo crespo'], choclo: [7.50, 'Choclo tipo Cusco'], alverjas: [7.00, 'Arveja verde blanca serrana'],
  habas: [4.00, 'Haba verde serrana'], vainita: [7.00, 'Vainita americana'], aji: [10.25, 'Ají escabeche'], rocoto: [10.50, 'Ají rocoto'],
  ajo: [12.00, 'Ajo morado'], limon: [4.00, 'Limón sutil'], palta: [15.00, 'Palta fuerte'], platano: [5.00, 'Plátano de seda (selva)'],
  manzana: [5.90, 'Manzana delicia'], naranja: [4.25, 'Naranja valencia'], mandarina: [6.10, 'Mandarina satsuma'], papaya: [5.50, 'Papaya'],
  piña: [4.50, 'Piña hawaiana'], mango: [13.00, 'Mango Edward'], uva: [6.50, 'Uva red globe'], sandia: [1.90, 'Sandía'],
  melon: [4.88, 'Melón coquito'], durazno: [10.75, 'Melocotón durazno huayco'], granadilla: [9.75, 'Granadilla (selva)'], chirimoya: [11.10, 'Chirimoya cumbe'],
};
(function () {
  for (const [k, [v, prod]] of Object.entries(SISAP_AQP)) if (INGREDIENTS[k]) { INGREDIENTS[k].p = v; PRICE_SRC[k] = `SISAP-MIDAGRI · minorista Arequipa · ${SISAP_FECHA} (${prod})`; }
})();

/* v3.13.1 · 10 recetas nuevas pedidas por el equipo (incluye chicharrones) */
(function () {
  const nuevas = [
    { id: 'chicharron-cerdo', t: 'Chicharrón de Cerdo con Camote', min: 70, por: 4, desc: 'Trozos de cerdo dorados en su propia grasa, con camote y sarza criolla.',
      items: [['cerdo', 0.8], ['camote', 0.6], ['cebolla', 0.2], ['limon', 0.06], ['culantro', 0.02], ['ajo', 0.02], ['comino', 0.003]],
      nut: { kcal: 650, prot: 34, gras: 38, carb: 42, fe: 2.2 },
      steps: ['Corta el cerdo en trozos medianos y sazónalo con ajo molido, comino y sal.', 'Ponlo en una olla con 1 taza de agua, tapa y cocina a fuego medio por 40 minutos, hasta que se seque el agua.', 'Sigue cocinando sin tapa, en la grasa que suelta el cerdo, de 10 a 15 minutos, volteando los trozos, hasta que estén dorados y crocantes.', 'Mientras tanto, sancocha el camote en rodajas de 20 a 25 minutos.', 'Para la sarza, corta la cebolla en pluma, lávala y mézclala con el jugo de limón, el culantro picado y sal.', 'Sirve el chicharrón con el camote y la sarza encima.'],
      art: { bg: '#F6E1CC', bed: 'stew', items: { potatoSlice: 4, onion: 4, herb: 3 } }, tags: ['almuerzo'] },
    { id: 'chicharron-pollo', t: 'Chicharrón de Pollo', min: 40, por: 4, desc: 'Trocitos de pollo crocantes, con papas sancochadas y limón.',
      items: [['pollo', 0.8], ['harina_trigo', 0.1], ['sillao', 0.03], ['ajo', 0.02], ['limon', 0.06], ['papa', 0.6]],
      nut: { kcal: 560, prot: 38, gras: 24, carb: 46, fe: 1.8 },
      steps: ['Corta el pollo en trozos pequeños y macéralo con ajo, sillao, el jugo de 1 limón y sal por 15 minutos.', 'Sancocha las papas de 20 a 25 minutos.', 'Pasa los trozos de pollo por harina y sacude el exceso.', 'Fríelos en aceite caliente de 6 a 8 minutos, hasta que estén dorados y bien cocidos por dentro; escúrrelos en papel.', 'Sirve con las papas y gajos de limón.'],
      art: { bg: '#FBE7C8', bed: 'friedRice', items: { chicken: 5, potato: 3, herb: 2 } }, tags: ['almuerzo'] },
    { id: 'chicharron-pescado', t: 'Chicharrón de Pescado con Yuca', min: 35, por: 4, desc: 'Pescado frito y crocante con yuca sancochada y sarza.',
      items: [['pescado', 0.6], ['harina_trigo', 0.1], ['limon', 0.08], ['ajo', 0.02], ['yuca', 0.5], ['cebolla', 0.15]],
      nut: { kcal: 520, prot: 32, gras: 18, carb: 56, fe: 1.6 },
      steps: ['Sancocha la yuca en trozos de 20 a 25 minutos, hasta que esté suave.', 'Corta el pescado en cubos, sazónalo con ajo, sal y el jugo de 1 limón.', 'Pásalo por harina y fríelo en aceite caliente de 3 a 4 minutos, hasta dorar; escúrrelo en papel.', 'Prepara una sarza con la cebolla en pluma, el resto del limón y sal.', 'Sirve el pescado con la yuca y la sarza.'],
      art: { bg: '#FFF0D2', bed: 'friedRice', items: { potatoSlice: 4, onion: 4, herb: 2 } }, tags: ['almuerzo', 'tiempo'] },
    { id: 'sancochado', t: 'Sancochado', min: 90, por: 4, desc: 'Caldo de carne con papa, camote, yuca, choclo y verduras.',
      items: [['res', 0.6], ['papa', 0.5], ['camote', 0.3], ['yuca', 0.3], ['choclo', 0.4], ['zanahoria', 0.2], ['col', 0.3], ['apio', 0.05]],
      nut: { kcal: 520, prot: 30, gras: 14, carb: 66, fe: 3.4 },
      steps: ['Hierve la carne en 3 litros de agua con sal por 50 minutos; retira la espuma.', 'Agrega la yuca, el choclo en trozos, la zanahoria y el apio; cocina 15 minutos.', 'Añade la papa, el camote y la col en cuartos; cocina de 15 a 20 minutos más, hasta que todo esté suave.', 'Sirve el caldo aparte y las verduras con la carne en un plato.'],
      art: { bg: '#FFF1CF', bed: 'broth', bowl: true, items: { potato: 4, carrot: 5, corn: 6, celery: 3 } }, tags: ['almuerzo', 'hierro'] },
    { id: 'seco-pollo', t: 'Seco de Pollo con Arroz', min: 55, por: 4, desc: 'Pollo guisado en salsa de culantro, con alverjas y arroz.',
      items: [['pollo', 0.8], ['culantro', 0.2], ['cebolla', 0.2], ['aji', 0.05], ['ajo', 0.02], ['alverjas', 0.15], ['zanahoria', 0.1], ['arroz', 0.4]],
      nut: { kcal: 590, prot: 36, gras: 16, carb: 72, fe: 3.0 },
      steps: ['Dora las presas de pollo en una olla con un poco de aceite por 5 minutos y resérvalas.', 'Licúa el culantro con ½ taza de agua.', 'En la misma olla prepara un aderezo con cebolla, ajo y ají amarillo; agrega el culantro licuado.', 'Regresa el pollo con las alverjas, la zanahoria y 1 taza de agua; tapa y cocina a fuego medio por 25 minutos.', 'Cocina el arroz aparte (unos 20 minutos a fuego bajo, tapado) y sirve juntos.'],
      art: { bg: '#E4F0DA', bed: 'stew', side: 'rice', items: { chicken: 3, pea: 10, carrotSlice: 4 } }, tags: ['almuerzo'] },
    { id: 'huevos-tomate', t: 'Huevos Revueltos con Tomate', min: 10, por: 2, desc: 'Desayuno rápido con tomate, cebolla y pan.',
      items: [['huevo', 0.24], ['tomate', 0.2], ['cebolla', 0.1], ['pan', 0.12]],
      nut: { kcal: 330, prot: 17, gras: 15, carb: 32, fe: 2.4 },
      steps: ['Pica la cebolla y el tomate en cubos pequeños.', 'Sofríe la cebolla 2 minutos y agrega el tomate por 2 minutos más.', 'Bate los huevos con sal y pimienta, viértelos en la sartén y remueve a fuego bajo de 2 a 3 minutos, hasta que cuajen.', 'Sirve con pan.'],
      art: { bg: '#FFF6D8', bed: 'omelet', items: { tomato: 6, onion: 3, herb: 2 } }, tags: ['desayuno', 'tiempo', 'economico', 'vegetariano'] },
    { id: 'tallarin-saltado', t: 'Tallarín Saltado de Pollo', min: 30, por: 4, desc: 'Fideos salteados al estilo chifa con pollo y verduras.',
      items: [['fideos', 0.4], ['pollo', 0.4], ['cebolla', 0.2], ['tomate', 0.2], ['pimiento', 0.1], ['sillao', 0.04], ['kion', 0.01], ['cebolla_china', 0.05]],
      nut: { kcal: 610, prot: 32, gras: 14, carb: 86, fe: 2.6 },
      steps: ['Cocina los fideos en agua con sal de 8 a 10 minutos y escúrrelos.', 'Saltea el pollo en tiras a fuego alto de 5 a 6 minutos, hasta que esté bien cocido.', 'Agrega el kion, la cebolla y el pimiento en tiras y saltea 2 minutos; añade el tomate en gajos.', 'Incorpora los fideos y el sillao, mezcla 1 minuto a fuego alto y termina con cebolla china picada.'],
      art: { bg: '#FBE3D2', bed: 'noodles', items: { chicken: 3, onion: 3, tomato: 3, herb: 3 } }, tags: ['almuerzo', 'tiempo'] },
    { id: 'arroz-cubana', t: 'Arroz a la Cubana', min: 30, por: 4, desc: 'Arroz blanco con huevo frito y plátano dorado.',
      items: [['arroz', 0.4], ['huevo', 0.24], ['platano', 0.4], ['ajo', 0.01]],
      nut: { kcal: 520, prot: 14, gras: 16, carb: 82, fe: 1.9 },
      steps: ['Cocina el arroz con ajo, 2 tazas de agua y sal: 20 minutos a fuego bajo, con la olla tapada.', 'Corta el plátano en rodajas a lo largo y dóralo en poco aceite, 2 minutos por lado.', 'Fríe los huevos de 2 a 3 minutos.', 'Sirve el arroz con el huevo encima y el plátano al costado.'],
      art: { bg: '#FFF4D6', bed: 'rice', items: { egg: 2, banana: 3 } }, tags: ['almuerzo', 'economico', 'vegetariano', 'tiempo'] },
    { id: 'pepian-choclo', t: 'Pepián de Choclo con Pollo', min: 50, por: 4, desc: 'Guiso cremoso de choclo rallado con pollo y arroz.',
      items: [['choclo', 0.6], ['pollo', 0.5], ['cebolla', 0.15], ['ajo', 0.02], ['aji', 0.05], ['culantro', 0.05], ['arroz', 0.3]],
      nut: { kcal: 560, prot: 28, gras: 14, carb: 80, fe: 2.1 },
      steps: ['Sancocha el pollo en 3 tazas de agua con sal por 20 minutos; guarda el caldo.', 'Ralla o licúa los granos de choclo con un poco del caldo.', 'Prepara un aderezo con cebolla, ajo y ají amarillo.', 'Agrega el choclo y 1 taza de caldo; cocina a fuego bajo de 10 a 15 minutos, removiendo, hasta que espese.', 'Añade el pollo deshilachado y el culantro picado. Sirve con arroz.'],
      art: { bg: '#FFF2C9', bed: 'yellowSauce', side: 'rice', items: { chicken: 2, corn: 10, herb: 3 } }, tags: ['almuerzo'] },
    { id: 'caldo-gallina', t: 'Caldo de Gallina', min: 60, por: 4, desc: 'Caldo reconfortante con fideos, papa, huevo y kion.',
      items: [['pollo', 0.8], ['fideos', 0.2], ['papa', 0.4], ['huevo', 0.24], ['kion', 0.01], ['cebolla_china', 0.05]],
      nut: { kcal: 440, prot: 32, gras: 14, carb: 44, fe: 2.0 },
      steps: ['Hierve el pollo en 3 litros de agua con kion y sal por 35 minutos; retira la espuma.', 'Agrega la papa en trozos y cocina 15 minutos.', 'Añade los fideos y cocina de 8 a 10 minutos más.', 'Sancocha los huevos 10 minutos aparte, pélalos y sírvelos en el caldo con cebolla china picada.'],
      art: { bg: '#FFF4D2', bed: 'broth', bowl: true, items: { chicken: 2, egg: 2, potato: 3, herb: 3 } }, tags: ['cena', 'almuerzo'] },
  ];
  for (const r of nuevas) if (!RECIPES.some(x => x.id === r.id)) RECIPES.push(r);
})();

/* v3.13.1 · Medidas caseras: para quien no tiene balanza (pedido en la encuesta).
   [cantidad de la unidad del ingrediente que equivale a 1 medida, singular, plural] */
const MEDIDAS = {
  arroz: [0.2, 'taza', 'tazas'], lentejas: [0.2, 'taza', 'tazas'], frejol: [0.2, 'taza', 'tazas'], pallares: [0.18, 'taza', 'tazas'], garbanzo: [0.2, 'taza', 'tazas'],
  quinua: [0.18, 'taza', 'tazas'], avena: [0.09, 'taza', 'tazas'], azucar: [0.2, 'taza', 'tazas'], harina_trigo: [0.13, 'taza', 'tazas'], harina_maiz: [0.13, 'taza', 'tazas'],
  mote: [0.16, 'taza', 'tazas'], alverjas: [0.15, 'taza', 'tazas'], habas: [0.15, 'taza', 'tazas'], mani: [0.14, 'taza', 'tazas'], leche: [0.24, 'taza', 'tazas'],
  choclo: [0.25, 'choclo', 'choclos'], papa: [0.15, 'papa mediana', 'papas medianas'], papa_canchan: [0.15, 'papa mediana', 'papas medianas'],
  camote: [0.25, 'camote mediano', 'camotes medianos'], yuca: [0.4, 'yuca mediana', 'yucas medianas'], cebolla: [0.2, 'cebolla mediana', 'cebollas medianas'],
  tomate: [0.15, 'tomate mediano', 'tomates medianos'], zanahoria: [0.1, 'zanahoria mediana', 'zanahorias medianas'], zapallo: [0.15, 'taza en cubos', 'tazas en cubos'],
  ajo: [0.005, 'diente', 'dientes'], limon: [0.03, 'limón', 'limones'], aji: [0.05, 'ají', 'ajíes'], rocoto: [0.1, 'rocoto', 'rocotos'], pimiento: [0.15, 'pimiento', 'pimientos'],
  culantro: [0.1, 'atado', 'atados'], perejil: [0.05, 'atado', 'atados'], huacatay: [0.05, 'atado', 'atados'], espinaca: [0.25, 'atado', 'atados'], cebolla_china: [0.05, 'tallo', 'tallos'],
  pollo: [0.25, 'presa', 'presas'], queso: [0.03, 'tajada', 'tajadas'], platano: [0.15, 'plátano', 'plátanos'], manzana: [0.15, 'manzana', 'manzanas'], pan: [0.04, 'pan', 'panes'],
  lechuga: [0.3, 'lechuga', 'lechugas'], beterraga: [0.2, 'beterraga', 'beterragas'], apio: [0.05, 'rama', 'ramas'], kion: [0.01, 'trozo pequeño', 'trozos pequeños'],
  sillao: [0.015, 'cucharada', 'cucharadas'], vinagre: [0.015, 'cucharada', 'cucharadas'], pasta_tomate: [0.015, 'cucharada', 'cucharadas'], aji_panca: [0.015, 'cucharada', 'cucharadas'],
  comino: [0.002, 'cucharadita', 'cucharaditas'], oregano: [0.001, 'cucharadita', 'cucharaditas'], fideos: [0.5, 'paquete', 'paquetes'], col: [0.15, 'taza picada', 'tazas picadas'],
};

/* v3.13.2 · 28 recetas más para que los ingredientes del buscador tengan al menos una receta */
(function () {
  const R = (id, t, min, por, desc, items, nut, steps, art, tags) => ({ id, t, min, por, desc, items, nut: { kcal: nut[0], prot: nut[1], gras: nut[2], carb: nut[3], fe: nut[4] }, steps, art, tags });
  const nuevas = [
    R('acelga-huevo', 'Acelga Salteada con Huevo', 15, 2, 'Acelga con cebolla y ajo, revuelta con huevo.', [['acelga', 0.4], ['huevo', 0.18], ['cebolla', 0.1], ['ajo', 0.01]], [260, 16, 15, 14, 4.6],
      ['Lava la acelga y córtala en tiras.', 'Sofríe la cebolla y el ajo picados por 3 minutos.', 'Agrega la acelga y cocina 4 minutos, moviendo, hasta que se ablande.', 'Bate los huevos con sal, viértelos y remueve a fuego bajo 2 minutos, hasta que cuajen.'],
      { bg: '#E3F0D8', bed: 'omelet', items: { herb: 8, onion: 3 } }, ['cena', 'desayuno', 'hierro', 'vegetariano', 'tiempo', 'economico']),
    R('jugo-naranja-zanahoria', 'Jugo de Naranja y Zanahoria', 10, 2, 'Jugo natural para el desayuno.', [['naranja', 0.6], ['zanahoria', 0.2]], [140, 2, 0.5, 33, 0.6],
      ['Exprime las naranjas.', 'Pela la zanahoria, córtala en trozos y licúala con el jugo de naranja y ½ taza de agua.', 'Sirve de inmediato, colado o sin colar.'],
      { bg: '#FFE8C8', bed: 'broth', bowl: true, items: { carrot: 4 } }, ['desayuno', 'bebida', 'vegano', 'tiempo']),
    R('kiwicha-leche', 'Kiwicha con Leche y Manzana', 20, 2, 'Desayuno andino nutritivo y calientito.', [['kiwicha', 0.08], ['leche', 0.5], ['manzana', 0.15], ['canela', 0.003], ['azucar_rubia', 0.03]], [330, 13, 8, 52, 3.4],
      ['Hierve la kiwicha en 1 taza de agua con la canela por 10 minutos.', 'Agrega la leche y la manzana picada; cocina a fuego bajo 5 minutos, removiendo.', 'Endulza con azúcar rubia y sirve tibio.'],
      { bg: '#F7EDD8', bed: 'porridge', bowl: true, items: { apple: 4 } }, ['desayuno', 'vegetariano', 'hierro']),
    R('canihua-platano', 'Cañihua con Leche y Plátano', 15, 2, 'Desayuno con cañihua, plátano y miel.', [['cañihua', 0.08], ['leche', 0.5], ['platano', 0.15], ['miel', 0.02]], [340, 13, 8, 55, 5.2],
      ['Tuesta la cañihua en una olla seca 2 minutos.', 'Agrega la leche y cocina a fuego bajo 8 minutos, removiendo.', 'Sirve con el plátano en rodajas y un hilo de miel.'],
      { bg: '#F6E9D2', bed: 'porridge', bowl: true, items: { banana: 4 } }, ['desayuno', 'vegetariano', 'hierro', 'tiempo']),
    R('coliflor-gratinada', 'Coliflor Gratinada con Queso', 35, 4, 'Coliflor al horno con salsa blanca y queso.', [['coliflor', 0.8], ['leche', 0.4], ['harina_trigo', 0.03], ['margarina', 0.03], ['queso_mozzarella', 0.15]], [260, 14, 15, 18, 1.1],
      ['Sancocha la coliflor en ramitos por 6 minutos y escúrrela.', 'Derrite la margarina, agrega la harina y luego la leche poco a poco; cocina a fuego bajo 4 minutos, removiendo, hasta que espese.', 'Pon la coliflor en una fuente, cúbrela con la salsa y el queso mozzarella.', 'Hornea a 200 °C por 15 minutos, hasta dorar.'],
      { bg: '#FFF7E3', bed: 'porridge', items: { cheese: 6, herb: 2 } }, ['cena', 'vegetariano']),
    R('queque-platano', 'Queque de Plátano', 60, 8, 'Queque casero con plátanos maduros.', [['harina_trigo', 0.25], ['platano', 0.3], ['huevo', 0.12], ['azucar_rubia', 0.15], ['margarina', 0.1], ['polvo_hornear', 0.01], ['vainilla', 0.005]], [290, 5, 11, 44, 1.2],
      ['Aplasta los plátanos con un tenedor.', 'Bate la margarina con el azúcar rubia; agrega los huevos, la vainilla y el plátano.', 'Incorpora la harina con el polvo de hornear y mezcla sin batir mucho.', 'Vierte en un molde engrasado y hornea a 180 °C por 40 minutos, hasta que al pinchar con un palito salga limpio.'],
      { bg: '#FBEBD0', bed: 'porridge', items: { banana: 5 } }, ['desayuno', 'vegetariano']),
    R('panqueques-fresa', 'Panqueques con Miel y Fresas', 25, 4, 'Panqueques esponjosos para el desayuno.', [['harina_trigo', 0.2], ['leche', 0.3], ['huevo', 0.12], ['polvo_hornear', 0.008], ['miel', 0.06], ['fresa', 0.25]], [330, 10, 7, 57, 1.8],
      ['Mezcla la harina con el polvo de hornear y una pizca de sal.', 'Agrega la leche y los huevos batidos y mezcla hasta que no queden grumos.', 'Cocina cucharones de masa en una sartén con unas gotas de aceite, 2 minutos por lado.', 'Sirve con las fresas en trozos y la miel.'],
      { bg: '#FDE6E3', bed: 'omelet', items: { tomato: 5 } }, ['desayuno', 'vegetariano']),
    R('chocolate-caliente', 'Chocolate Caliente con Canela', 15, 4, 'El chocolate de taza de las mañanas frías.', [['chocolate', 0.09], ['leche', 0.8], ['canela', 0.003], ['azucar_rubia', 0.04]], [250, 9, 11, 30, 1.4],
      ['Hierve la leche con la canela.', 'Agrega el chocolate en trozos y cocina a fuego bajo 5 minutos, removiendo, hasta que se disuelva.', 'Endulza con azúcar rubia y sirve caliente.'],
      { bg: '#EFD9C8', bed: 'lentils', bowl: true, items: {} }, ['desayuno', 'bebida', 'vegetariano', 'tiempo']),
    R('hamburguesa-casera', 'Hamburguesa Casera de Carne', 30, 4, 'Hamburguesa de carne molida con lechuga y tomate.', [['res', 0.5], ['pan', 0.24], ['huevo', 0.06], ['pan_molido', 0.04], ['lechuga', 0.1], ['tomate', 0.15], ['ketchup', 0.04], ['mostaza', 0.02]], [520, 32, 22, 46, 4.0],
      ['Mezcla la carne molida con el huevo, el pan molido, sal y pimienta.', 'Forma 4 hamburguesas aplanadas.', 'Dóralas en una sartén con poco aceite, 4 minutos por lado, hasta que estén bien cocidas.', 'Sirve en el pan con lechuga, tomate en rodajas, kétchup y mostaza.'],
      { bg: '#F7E1CF', bed: 'stew', items: { tomato: 4, herb: 3, onion: 2 } }, ['almuerzo', 'cena', 'hierro']),
    R('yogur-frutas', 'Yogur con Frutas y Semillas', 10, 2, 'Desayuno fresco con fruta picada, avena y chía.', [['yogurt', 0.4], ['fresa', 0.15], ['uva', 0.1], ['pera', 0.15], ['avena', 0.04], ['chia', 0.02], ['miel', 0.02]], [310, 11, 7, 52, 2.0],
      ['Lava y pica la fresa, la uva y la pera.', 'Sirve el yogurt en dos tazones.', 'Agrega la fruta, la avena y la chía, y termina con la miel.'],
      { bg: '#FBEAF0', bed: 'porridge', bowl: true, items: { apple: 3, tomato: 3 } }, ['desayuno', 'vegetariano', 'tiempo']),
    R('tallarines-alfredo', 'Tallarines a lo Alfredo con Jamón', 25, 4, 'Fideos en salsa de crema con jamón y queso.', [['fideos', 0.4], ['crema_leche', 0.25], ['jamon', 0.15], ['queso_parmesano', 0.05], ['mantequilla', 0.02], ['ajo', 0.01]], [620, 24, 26, 72, 2.2],
      ['Cocina los fideos en agua con sal de 8 a 10 minutos y escúrrelos.', 'Derrite la mantequilla y dora el ajo 1 minuto; agrega el jamón en tiras.', 'Añade la crema de leche y cocina a fuego bajo 3 minutos, sin dejar hervir.', 'Mezcla con los fideos y el queso parmesano rallado.'],
      { bg: '#FFF4DE', bed: 'noodles', items: { cheese: 5, herb: 2 } }, ['almuerzo', 'cena', 'tiempo']),
    R('pan-jamon-queso', 'Pan con Jamón y Queso', 10, 2, 'Sándwich caliente para el desayuno o la lonchera.', [['pan', 0.16], ['jamon', 0.08], ['queso_edam', 0.06], ['mantequilla', 0.01]], [390, 20, 18, 37, 2.0],
      ['Abre los panes y úntalos con mantequilla.', 'Rellénalos con el jamón y el queso edam.', 'Caliéntalos en una sartén tapada a fuego bajo 3 minutos por lado, hasta que el queso se derrita.'],
      { bg: '#F8E9D0', bed: 'rice', items: { cheese: 4 } }, ['desayuno', 'tiempo']),
    R('salchipapa', 'Salchipapa Casera', 30, 4, 'Papas doradas con hot dog, kétchup y mostaza.', [['papa', 0.8], ['hotdog', 0.3], ['ketchup', 0.05], ['mostaza', 0.03], ['lechuga', 0.08]], [560, 16, 30, 56, 2.2],
      ['Corta las papas en bastones y dóralas en poco aceite o al horno de 15 a 20 minutos.', 'Corta el hot dog en rodajas y dóralo en una sartén 4 minutos.', 'Mezcla las papas con el hot dog y sirve con kétchup, mostaza y lechuga picada.'],
      { bg: '#FFE9C9', bed: 'friedRice', items: { potatoSlice: 6, tomato: 2 } }, ['cena', 'tiempo']),
    R('pan-chorizo-huevo', 'Pan con Chorizo y Huevo', 15, 2, 'Desayuno contundente de fin de semana.', [['pan', 0.16], ['chorizo', 0.1], ['huevo', 0.12], ['tomate', 0.1]], [470, 22, 26, 36, 2.8],
      ['Dora el chorizo en rodajas en una sartén 4 minutos.', 'Agrega los huevos batidos y remueve a fuego bajo 2 minutos.', 'Sirve en el pan con rodajas de tomate.'],
      { bg: '#FBE2D3', bed: 'omelet', items: { tomato: 4 } }, ['desayuno', 'tiempo']),
    R('seco-cordero', 'Seco de Cordero con Frejoles', 100, 4, 'Cordero guisado en culantro, plato de fiesta del norte.', [['carne_cordero', 0.8], ['culantro', 0.2], ['cebolla', 0.2], ['aji', 0.05], ['ajo', 0.02], ['frejol', 0.25], ['arroz', 0.3]], [680, 42, 26, 66, 5.4],
      ['Cocina los frejoles, remojados desde la noche anterior, de 60 a 90 minutos hasta que estén suaves.', 'Dora el cordero en trozos por 6 minutos y resérvalo.', 'Licúa el culantro con ½ taza de agua y prepara un aderezo con cebolla, ajo y ají amarillo.', 'Agrega el culantro licuado, el cordero y 2 tazas de agua; cocina a fuego bajo de 60 a 70 minutos, hasta que el cordero esté suave.', 'Sirve con los frejoles y arroz.'],
      { bg: '#E6EFD8', bed: 'greenRice', side: 'rice', items: { herb: 5, onion: 2 } }, ['almuerzo', 'hierro']),
    R('sardina-sarza', 'Sardina con Sarza y Yuca', 30, 3, 'Sardina en lata con sarza criolla y yuca sancochada.', [['sardina', 0.3], ['cebolla', 0.15], ['limon', 0.05], ['yuca', 0.4], ['culantro', 0.01]], [420, 22, 14, 52, 3.2],
      ['Sancocha la yuca en trozos de 20 a 25 minutos, hasta que esté suave.', 'Corta la cebolla en pluma y mézclala con el jugo de limón, el culantro picado y sal.', 'Sirve la sardina con la sarza encima y la yuca al lado.'],
      { bg: '#E9EEF2', bed: 'salad', items: { onion: 5, herb: 3, potatoSlice: 3 } }, ['almuerzo', 'economico', 'hierro', 'tiempo']),
    R('ensalada-esparragos', 'Ensalada de Espárragos con Huevo', 20, 2, 'Espárragos peruanos con huevo duro y limón.', [['esparragos', 0.3], ['huevo', 0.12], ['limon', 0.03], ['aceite_oliva', 0.02], ['tomate', 0.1]], [240, 13, 16, 11, 2.6],
      ['Sancocha los espárragos 5 minutos y pásalos a agua fría.', 'Sancocha los huevos 10 minutos, pélalos y córtalos en cuartos.', 'Sirve los espárragos con el huevo y el tomate; aliña con limón, aceite de oliva y sal.'],
      { bg: '#E5F0DA', bed: 'salad', items: { herb: 6, egg: 2, tomato: 3 } }, ['cena', 'vegetariano', 'tiempo']),
    R('berenjena-rellena', 'Berenjena Rellena con Carne', 45, 4, 'Berenjenas al horno rellenas de carne molida y queso.', [['berenjena', 0.6], ['res', 0.3], ['tomate', 0.2], ['cebolla', 0.1], ['queso_mozzarella', 0.1]], [330, 24, 18, 16, 3.0],
      ['Corta las berenjenas a lo largo y saca la pulpa con una cuchara, dejando un borde.', 'Sofríe la cebolla, agrega la carne molida, la pulpa picada y el tomate; cocina 10 minutos.', 'Rellena las berenjenas y cúbrelas con el queso mozzarella.', 'Hornea a 180 °C por 25 minutos, hasta que estén suaves y doradas.'],
      { bg: '#EFE3F0', bed: 'stew', items: { tomato: 4, cheese: 4 } }, ['almuerzo', 'cena', 'hierro']),
    R('crema-poro', 'Crema de Poro y Papa', 35, 4, 'Crema suave y económica para la cena.', [['poro', 0.3], ['papa', 0.5], ['leche', 0.25], ['cebolla', 0.1], ['ajo', 0.01]], [220, 7, 5, 36, 1.2],
      ['Sofríe el poro en rodajas, la cebolla y el ajo por 5 minutos.', 'Agrega la papa en cubos y 4 tazas de agua; cocina de 20 a 25 minutos, hasta que la papa esté suave.', 'Licúa, regresa a la olla con la leche y calienta 3 minutos sin dejar hervir.'],
      { bg: '#F4F2DF', bed: 'broth', bowl: true, items: { herb: 4, potato: 2 } }, ['cena', 'vegetariano', 'economico']),
    R('ensalada-rabanito', 'Ensalada de Rabanito y Pepino', 10, 2, 'Ensalada crocante y fresca.', [['rabanito', 0.15], ['pepino', 0.2], ['cebolla', 0.05], ['limon', 0.03], ['culantro', 0.01]], [60, 2, 0.4, 13, 0.8],
      ['Corta el rabanito y el pepino en rodajas finas y la cebolla en pluma.', 'Mezcla con el jugo de limón, el culantro picado y sal.', 'Sirve de inmediato como acompañamiento.'],
      { bg: '#FBE6EA', bed: 'salad', items: { onion: 4, herb: 4, tomato: 3 } }, ['cena', 'vegano', 'economico', 'tiempo']),
    R('papas-paprika', 'Papas Peruanitas al Horno con Páprika', 40, 4, 'Papitas doradas con páprika y ajo.', [['papa_peruanita', 0.8], ['paprika', 0.005], ['ajo', 0.01], ['aceite_oliva', 0.03], ['perejil', 0.01]], [260, 5, 7, 44, 1.6],
      ['Lava las papas peruanitas y córtalas por la mitad.', 'Mézclalas con el aceite de oliva, el ajo picado, la páprika y sal.', 'Hornea a 200 °C por 30 minutos, volteando a la mitad, hasta que estén doradas.', 'Termina con perejil picado.'],
      { bg: '#FBE7CB', bed: 'friedRice', items: { potato: 6, herb: 3 } }, ['cena', 'vegano']),
    R('ensalada-yacon', 'Ensalada de Yacón y Manzana', 10, 2, 'Ensalada dulce y crocante con raíces andinas.', [['yacon', 0.2], ['manzana', 0.15], ['limon', 0.02], ['lechuga', 0.1]], [110, 1.5, 0.4, 26, 0.7],
      ['Pela el yacón y córtalo en bastones; báñalo con el limón para que no se oscurezca.', 'Corta la manzana y la lechuga.', 'Mezcla todo con una pizca de sal y sirve frío.'],
      { bg: '#F1F3DD', bed: 'salad', items: { apple: 5, herb: 4 } }, ['cena', 'vegano', 'tiempo', 'economico']),
    R('pure-arracacha', 'Puré de Arracacha con Pollo', 35, 3, 'Puré suave de arracacha con pollo a la plancha.', [['arracacha', 0.6], ['leche', 0.15], ['mantequilla', 0.02], ['pollo', 0.4]], [430, 30, 12, 50, 1.9],
      ['Sancocha la arracacha pelada de 20 a 25 minutos.', 'Prénsala con la leche caliente, la mantequilla y sal.', 'Sazona el pollo y cocínalo en una sartén caliente, 5 minutos por lado, hasta que esté bien cocido.', 'Sirve el puré con el pollo.'],
      { bg: '#FFF5DC', bed: 'porridge', items: { chicken: 2, herb: 2 } }, ['almuerzo', 'cena']),
    R('frejol-negro-arroz', 'Frejol Negro con Arroz', 120, 4, 'Menestra de frejol negro con comino, servida con arroz.', [['frejol_negro', 0.3], ['cebolla', 0.15], ['ajo', 0.02], ['comino', 0.003], ['arroz', 0.4]], [460, 18, 5, 84, 4.8],
      ['Cocina el frejol negro, remojado desde la noche anterior, de 60 a 90 minutos hasta que esté suave.', 'Prepara un aderezo con cebolla, ajo y comino.', 'Agrega el frejol con parte de su caldo y cocina de 10 a 15 minutos.', 'Cocina el arroz aparte (unos 20 minutos a fuego bajo, tapado) y sirve juntos.'],
      { bg: '#E8E1DA', bed: 'lentils', side: 'rice', items: { onion: 3, herb: 2 } }, ['almuerzo', 'vegano', 'hierro', 'economico']),
    R('panamito-sarza', 'Frejol Panamito con Sarza', 110, 4, 'Frejol blanco guisado con sarza criolla y arroz.', [['frejol_panamito', 0.3], ['cebolla', 0.2], ['ajo', 0.02], ['limon', 0.03], ['arroz', 0.4]], [450, 18, 4, 84, 4.4],
      ['Cocina el frejol panamito, remojado desde la noche anterior, de 60 a 90 minutos hasta que esté suave.', 'Prepara un aderezo con la mitad de la cebolla y el ajo; agrega el frejol y cocina 10 minutos.', 'Haz una sarza con el resto de la cebolla en pluma, limón y sal.', 'Sirve con arroz y la sarza encima.'],
      { bg: '#F3EEE2', bed: 'lentils', side: 'rice', items: { onion: 5 } }, ['almuerzo', 'vegano', 'hierro', 'economico']),
    R('sopa-arveja-seca', 'Sopa de Arveja Partida', 60, 4, 'Sopa espesa de arvejas secas con papa y zanahoria.', [['arveja_seca', 0.25], ['papa', 0.3], ['zanahoria', 0.1], ['cebolla', 0.1], ['ajo', 0.01]], [300, 15, 4, 52, 3.6],
      ['Prepara un aderezo con cebolla y ajo.', 'Agrega la arveja partida lavada y 6 tazas de agua; cocina 35 minutos.', 'Añade la papa y la zanahoria en cubos y cocina de 15 a 20 minutos, hasta que todo esté suave.'],
      { bg: '#EDF2D4', bed: 'broth', bowl: true, items: { pea: 10, carrot: 4, potato: 2 } }, ['almuerzo', 'cena', 'vegano', 'economico', 'hierro']),
    R('tofu-saltado', 'Tofu Saltado con Verduras', 25, 3, 'Saltado al estilo chifa, sin carne.', [['tofu', 0.3], ['cebolla', 0.15], ['tomate', 0.15], ['pimiento', 0.1], ['sillao', 0.03], ['arroz', 0.3]], [420, 20, 12, 58, 3.6],
      ['Cocina el arroz (unos 20 minutos a fuego bajo, tapado).', 'Corta el tofu en cubos y dóralo en una sartén con poco aceite, 5 minutos.', 'Agrega la cebolla, el pimiento y el tomate en tiras y saltea a fuego alto 3 minutos.', 'Añade el sillao, mezcla y sirve con el arroz.'],
      { bg: '#F4EEDC', bed: 'stew', side: 'rice', items: { onion: 3, tomato: 3, herb: 2 } }, ['almuerzo', 'vegano', 'tiempo']),
    R('mote-queso', 'Mote con Queso', 15, 3, 'Piqueo andino de mote, queso fresco y ají.', [['mote', 0.4], ['queso', 0.15], ['aji', 0.02], ['huacatay', 0.01]], [380, 16, 10, 56, 2.4],
      ['Calienta el mote ya cocido en agua con sal por 5 minutos y escúrrelo.', 'Licúa el ají con el huacatay, un poco de queso y agua para hacer una crema.', 'Sirve el mote con el resto del queso en cubos y la crema de ají.'],
      { bg: '#FBF1D6', bed: 'quinoa', items: { corn: 12, cheese: 5 } }, ['cena', 'vegetariano', 'tiempo']),
    R('gelatina-frutas', 'Gelatina con Frutas', 20, 6, 'Postre fácil con durazno y uva (se refrigera 3 horas).', [['gelatina', 0.15], ['durazno', 0.2], ['uva', 0.15]], [130, 3, 0.2, 30, 0.4],
      ['Disuelve la gelatina en 2 tazas de agua hirviendo y agrega 2 tazas de agua fría.', 'Pica el durazno y la uva y repártelos en vasos.', 'Vierte la gelatina encima y refrigera 3 horas, hasta que cuaje.'],
      { bg: '#FDE2E2', bed: 'porridge', bowl: true, items: { apple: 4, tomato: 3 } }, ['economico', 'vegetariano']),
    R('jugo-maracuya', 'Refresco de Maracuyá', 10, 4, 'Bebida fresca y natural.', [['maracuya', 0.3], ['azucar_rubia', 0.08]], [90, 1, 0.3, 22, 0.6],
      ['Saca la pulpa del maracuyá y licúala unos segundos con 4 tazas de agua.', 'Cuela para retirar las pepas.', 'Endulza con azúcar rubia y sirve frío.'],
      { bg: '#FFF0C8', bed: 'broth', bowl: true, items: {} }, ['bebida', 'vegano', 'tiempo', 'economico']),
    R('batido-lucuma', 'Batido de Lúcuma', 10, 2, 'Batido cremoso de lúcuma con leche.', [['lucuma', 0.2], ['leche', 0.5], ['azucar_rubia', 0.03]], [280, 10, 7, 46, 1.0],
      ['Pela la lúcuma y retira la pepa.', 'Licúala con la leche fría y el azúcar rubia.', 'Sirve de inmediato.'],
      { bg: '#F6E2C8', bed: 'porridge', bowl: true, items: {} }, ['desayuno', 'bebida', 'vegetariano', 'tiempo']),
  ];
  for (const r of nuevas) if (!RECIPES.some(x => x.id === r.id)) RECIPES.push(r);
})();

/* v3.13.2 · Últimas recetas: frutas, frutos secos y otros ingredientes del buscador */
(function () {
  const R = (id, t, min, por, desc, items, nut, steps, art, tags) => ({ id, t, min, por, desc, items, nut: { kcal: nut[0], prot: nut[1], gras: nut[2], carb: nut[3], fe: nut[4] }, steps, art, tags });
  const nuevas = [
    R('frutas-estacion', 'Ensalada de Frutas de Estación', 15, 4, 'Mandarina, granadilla, sandía, melón, kiwi y arándanos.', [['mandarina', 0.3], ['granadilla', 0.2], ['sandia', 0.4], ['melon', 0.3], ['kiwi', 0.15], ['arandano', 0.08]], [150, 2.5, 0.8, 36, 1.0],
      ['Pela la mandarina y sepárala en gajos; saca la pulpa de la granadilla.', 'Corta la sandía, el melón y el kiwi en cubos.', 'Mezcla todas las frutas con los arándanos y sirve fría.'],
      { bg: '#FDE7E4', bed: 'salad', items: { apple: 4, banana: 2, tomato: 4 } }, ['desayuno', 'vegano', 'tiempo']),
    R('granola-casera', 'Granola Casera con Frutos Secos', 30, 8, 'Avena tostada con nuez, almendra, pecana, linaza, ajonjolí y miel.', [['avena', 0.3], ['nuez', 0.05], ['almendra', 0.05], ['pecana', 0.04], ['linaza', 0.03], ['ajonjoli', 0.03], ['miel', 0.1]], [240, 6, 11, 30, 1.9],
      ['Pica la nuez, la almendra y la pecana.', 'Mezcla la avena con los frutos secos, la linaza, el ajonjolí y la miel.', 'Extiende en una bandeja y hornea a 160 °C por 20 minutos, moviendo a la mitad, hasta que esté dorada.', 'Deja enfriar y guarda en un frasco cerrado.'],
      { bg: '#F5E6CF', bed: 'quinoa', items: { corn: 6, haba: 4 } }, ['desayuno', 'vegetariano']),
    R('avena-maca', 'Avena con Maca y Mantequilla de Maní', 10, 2, 'Desayuno energético con maca, cocoa y plátano.', [['avena', 0.08], ['leche', 0.5], ['maca', 0.01], ['cocoa', 0.01], ['mani_mantequilla', 0.03], ['platano', 0.15]], [390, 15, 13, 54, 3.0],
      ['Cocina la avena con la leche a fuego bajo 5 minutos, moviendo.', 'Agrega la maca y la cocoa y mezcla bien.', 'Sirve con la mantequilla de maní y el plátano en rodajas.'],
      { bg: '#EFE0CC', bed: 'porridge', bowl: true, items: { banana: 4 } }, ['desayuno', 'vegetariano', 'tiempo']),
    R('huevos-tocino', 'Huevos Fritos con Tocino y Pan', 10, 2, 'Desayuno clásico de fin de semana.', [['huevo', 0.12], ['tocino', 0.06], ['pan', 0.08], ['tomate', 0.1]], [420, 19, 26, 26, 2.2],
      ['Dora el tocino en una sartén sin aceite, 3 minutos, hasta que esté crocante.', 'En la misma sartén fríe los huevos de 2 a 3 minutos.', 'Sirve con el pan y rodajas de tomate.'],
      { bg: '#FBE5D3', bed: 'omelet', items: { egg: 2, tomato: 3 } }, ['desayuno', 'tiempo']),
    R('pavo-plancha', 'Pavo a la Plancha con Ensalada', 20, 2, 'Filete de pavo con ensalada fresca de lechuga y tomate.', [['pavo', 0.3], ['lechuga', 0.15], ['tomate', 0.15], ['limon', 0.03], ['ajo', 0.01]], [300, 38, 10, 10, 2.0],
      ['Sazona el pavo con ajo, sal y pimienta.', 'Cocínalo en una sartén caliente con unas gotas de aceite, 5 minutos por lado, hasta que esté bien cocido.', 'Corta la lechuga y el tomate y alíñalos con limón y sal.', 'Sirve el pavo con la ensalada.'],
      { bg: '#EAF2E1', bed: 'salad', items: { chicken: 2, tomato: 4, herb: 4 } }, ['cena', 'tiempo']),
    R('arroz-leche-coco', 'Arroz con Leche de Coco', 40, 6, 'Postre cremoso con leche de coco y coco rallado.', [['arroz', 0.15], ['leche_coco', 0.4], ['leche', 0.4], ['azucar', 0.12], ['coco', 0.03], ['canela', 0.003]], [300, 5, 13, 42, 1.0],
      ['Cocina el arroz en 2 tazas de agua con la canela de 20 a 25 minutos, hasta que esté suave.', 'Agrega la leche, la leche de coco y el azúcar.', 'Cocina a fuego bajo de 10 a 15 minutos, removiendo, hasta que espese.', 'Sirve con coco rallado encima.'],
      { bg: '#FBF5EA', bed: 'porridge', bowl: true, items: {} }, ['vegetariano']),
    R('ensalada-palmito', 'Ensalada de Palmito y Palta', 10, 2, 'Ensalada fresca con palmito, palta y tomate.', [['palmito', 0.2], ['palta', 0.2], ['tomate', 0.15], ['limon', 0.03], ['lechuga', 0.1]], [260, 5, 19, 18, 1.6],
      ['Corta el palmito en rodajas y la palta en cubos.', 'Corta el tomate y la lechuga.', 'Mezcla todo y alíñalo con limón y sal.'],
      { bg: '#E6F1DA', bed: 'salad', items: { herb: 5, tomato: 4 } }, ['cena', 'vegano', 'tiempo']),
    R('guiso-soya', 'Guiso de Soya con Papa', 35, 4, 'Guiso económico de soya con verduras, servido con arroz.', [['soya', 0.15], ['papa', 0.4], ['zanahoria', 0.1], ['alverjas', 0.1], ['cebolla', 0.1], ['tomate', 0.15], ['arroz', 0.3]], [430, 22, 5, 74, 5.0],
      ['Remoja la soya en agua caliente por 10 minutos y escúrrela.', 'Prepara un aderezo con cebolla y tomate picados.', 'Agrega la soya, la papa y la zanahoria en cubos, las alverjas y 1 taza de agua; cocina 20 minutos.', 'Cocina el arroz aparte (unos 20 minutos a fuego bajo, tapado) y sirve juntos.'],
      { bg: '#F3E6D5', bed: 'stew', side: 'rice', items: { potato: 3, pea: 8, carrotSlice: 4 } }, ['almuerzo', 'vegano', 'hierro', 'economico']),
    R('cancha-queso', 'Cancha Serrana con Queso', 10, 3, 'Piqueo crocante de maíz tostado con queso fresco.', [['cancha', 0.2], ['queso', 0.15]], [330, 12, 13, 40, 1.4],
      ['Calienta una olla con unas gotas de aceite y agrega la cancha.', 'Tápala y tuéstala a fuego medio de 5 a 7 minutos, moviendo la olla, hasta que deje de reventar; échale sal.', 'Sirve con el queso fresco en cubos.'],
      { bg: '#FBF0D2', bed: 'quinoa', items: { corn: 14, cheese: 5 } }, ['cena', 'vegetariano', 'economico', 'tiempo']),
    R('alcachofa-limon', 'Alcachofas con Salsa de Limón', 40, 2, 'Alcachofas sancochadas para comer hoja por hoja.', [['alcachofa', 0.6], ['limon', 0.05], ['aceite_oliva', 0.03], ['ajo', 0.01]], [190, 7, 14, 16, 2.0],
      ['Lava las alcachofas y corta la punta de las hojas.', 'Sancocha las alcachofas en agua con sal de 30 a 35 minutos, hasta que una hoja salga fácil.', 'Mezcla el jugo de limón, el aceite de oliva, el ajo picado y sal.', 'Sirve las alcachofas con la salsa para mojar cada hoja.'],
      { bg: '#E3EED8', bed: 'salad', items: { herb: 8 } }, ['cena', 'vegano']),
    R('cafe-leche-pan', 'Café con Leche y Pan con Mantequilla', 10, 2, 'El desayuno de todos los días.', [['cafe', 0.02], ['leche', 0.4], ['pan', 0.16], ['mantequilla', 0.02]], [360, 13, 13, 46, 2.0],
      ['Prepara el café pasado con 1 taza de agua caliente.', 'Calienta la leche sin dejar hervir y mézclala con el café.', 'Sirve con el pan untado con mantequilla.'],
      { bg: '#EFE2D2', bed: 'lentils', bowl: true, items: {} }, ['desayuno', 'vegetariano', 'tiempo']),
  ];
  for (const r of nuevas) if (!RECIPES.some(x => x.id === r.id)) RECIPES.push(r);
  const tofu = RECIPES.find(r => r.id === 'tofu-saltado');
  if (tofu && !tofu.items.some(x => x[0] === 'aceite_sesamo')) { tofu.items.push(['aceite_sesamo', 0.01]); tofu.steps[3] = 'Añade el sillao y unas gotas de aceite de ajonjolí, mezcla y sirve con el arroz.'; }
  const sanc = RECIPES.find(r => r.id === 'sancochado');
  if (sanc && !sanc.items.some(x => x[0] === 'nabo')) { sanc.items.push(['nabo', 0.15]); sanc.steps[2] = 'Añade la papa, el camote, el nabo en trozos y la col en cuartos; cocina de 15 a 20 minutos más, hasta que todo esté suave.'; }
})();

/* v3.13.2 · Chirimoya en la ensalada de frutas, té para el desayuno y fuera del buscador lo que ninguna receta usa */
(function () {
  const fr = RECIPES.find(r => r.id === 'frutas-estacion');
  if (fr && !fr.items.some(x => x[0] === 'chirimoya')) { fr.items.push(['chirimoya', 0.25]); fr.desc = 'Mandarina, granadilla, chirimoya, sandía, melón, kiwi y arándanos.'; fr.steps[0] = 'Pela la mandarina y sepárala en gajos; saca la pulpa de la granadilla y de la chirimoya, sin pepas.'; }
  if (!RECIPES.some(r => r.id === 'te-canela-pan')) RECIPES.push({ id: 'te-canela-pan', t: 'Té con Canela y Pan con Queso', min: 10, por: 2, desc: 'Desayuno sencillo y calientito.',
    items: [['te', 0.004], ['canela', 0.003], ['pan', 0.16], ['queso', 0.06], ['azucar_rubia', 0.02]], nut: { kcal: 300, prot: 12, gras: 8, carb: 44, fe: 2.0 },
    steps: ['Hierve 2 tazas de agua con la canela por 3 minutos.', 'Agrega el té, deja reposar 3 minutos y endulza con azúcar rubia.', 'Sirve con el pan relleno de queso fresco.'],
    art: { bg: '#F2E4D2', bed: 'lentils', bowl: true, items: { cheese: 3 } }, tags: ['desayuno', 'vegetariano', 'tiempo', 'economico'] });
  delete INGREDIENTS.bicarbonato; delete INGREDIENTS.caldo_cubito;
})();
(function () { const q = RECIPES.find(r => r.id === 'queso-helado'); if (q) q.steps = q.steps.map(t => t.replace('la yema batida', 'la yema de huevo batida')); })();
