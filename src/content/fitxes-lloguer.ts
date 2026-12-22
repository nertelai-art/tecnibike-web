import type { Locale } from '@/i18n/routing';
import type { BiciLloguer } from '@/lib/plataforma/esquema';

// El text de la fitxa de cada tipus de bici de lloguer. Va per tipus (categoria i si és elèctrica) i no
// per model, perquè els models els posa la botiga a la plataforma. Només hi ha coses certes de qualsevol
// bici del tipus i del terreny de la zona: res de components, pesos ni autonomies, que depenen del model.

export type TipusLloguer = `${BiciLloguer['categoria']}${'' | '-e'}`;

export const tipusLloguer = (bici: Pick<BiciLloguer, 'categoria' | 'electrica'>): TipusLloguer => `${bici.categoria}${bici.electrica ? '-e' : ''}`;

type Text = Record<Locale, string>;

/** `nom`: com ho busca la gent («Lloguer de bici de carretera»). `text`: per a qui és i on va bé. */
export const FITXES_LLOGUER: Record<TipusLloguer, { nom: Text; text: Text }> = {
  carretera: {
    nom: { ca: 'Lloguer de bici de carretera', es: 'Alquiler de bici de carretera', en: 'Road bike rental', fr: 'Location de vélo de route' },
    text: {
      ca: "Per a qui ve a fer quilòmetres d'asfalt. Des de la botiga surts directe cap a les Gavarres: la pujada a Romanyà de la Selva comença a Calonge, i per la costa enllaces Palamós, Platja d'Aro i Sant Feliu de Guíxols. Si portes els teus pedals, te'ls muntem; si no, tria els que fas servir.",
      es: 'Para quien viene a hacer kilómetros de asfalto. Desde la tienda sales directo hacia las Gavarres: la subida a Romanyà de la Selva empieza en Calonge, y por la costa enlazas Palamós, Platja d’Aro y Sant Feliu de Guíxols. Si traes tus pedales, te los montamos; si no, elige los que usas.',
      en: 'For riders who come for tarmac. From the shop you head straight for the Gavarres hills: the climb to Romanyà de la Selva starts in Calonge, and the coast road links Palamós, Platja d’Aro and Sant Feliu de Guíxols. Bring your own pedals and we will fit them, or choose the ones you ride.',
      fr: 'Pour ceux qui viennent rouler sur route. Depuis le magasin, vous partez directement vers les Gavarres : la montée de Romanyà de la Selva commence à Calonge, et la côte relie Palamós, Platja d’Aro et Sant Feliu de Guíxols. Apportez vos pédales, nous les montons ; sinon, choisissez les vôtres.',
    },
  },
  'carretera-e': {
    nom: { ca: 'Lloguer de bici de carretera elèctrica', es: 'Alquiler de bici de carretera eléctrica', en: 'Electric road bike rental', fr: 'Location de vélo de route électrique' },
    text: {
      ca: "Una bici de carretera amb ajuda a les pujades. Va bé per sortir amb un grup que va més de pressa, per allargar la ruta o per pujar a Romanyà sense arribar-hi buit. El motor només ajuda quan pedales i fins a 25 km/h.",
      es: 'Una bici de carretera con ayuda en las subidas. Va bien para salir con un grupo más rápido, alargar la ruta o subir a Romanyà sin llegar vacío. El motor solo ayuda cuando pedaleas y hasta 25 km/h.',
      en: 'A road bike with help on the climbs. Good for keeping up with a faster group, going further, or reaching Romanyà with something left in your legs. The motor only assists while you pedal, up to 25 km/h.',
      fr: "Un vélo de route avec un coup de pouce dans les montées. Idéal pour suivre un groupe plus rapide, allonger la sortie ou monter à Romanyà sans arriver vidé. Le moteur n'aide que lorsque vous pédalez, jusqu'à 25 km/h.",
    },
  },
  gravel: {
    nom: { ca: 'Lloguer de bici gravel', es: 'Alquiler de bici gravel', en: 'Gravel bike rental', fr: 'Location de vélo gravel' },
    text: {
      ca: "Per barrejar carretera i pista en una mateixa sortida. Les Gavarres són plenes de pistes entre alzines sureres i pins, i es pot anar cap a Fitor o seguir les vies verdes sense canviar de bici. És la tria de qui no vol decidir abans de sortir.",
      es: 'Para mezclar carretera y pista en una misma salida. Las Gavarres están llenas de pistas entre alcornoques y pinos, y puedes ir hacia Fitor o seguir las vías verdes sin cambiar de bici. Es la elección de quien no quiere decidirse antes de salir.',
      en: 'For mixing road and track on the same ride. The Gavarres are full of dirt roads through cork oaks and pines, and you can head for Fitor or follow the greenways on one bike. The choice for anyone who would rather not decide before setting off.',
      fr: 'Pour mélanger route et pistes dans la même sortie. Les Gavarres regorgent de pistes entre chênes-lièges et pins, et vous pouvez aller vers Fitor ou suivre les voies vertes avec le même vélo. Le choix de ceux qui ne veulent pas trancher avant de partir.',
    },
  },
  'gravel-e': {
    nom: { ca: 'Lloguer de bici gravel elèctrica', es: 'Alquiler de bici gravel eléctrica', en: 'Electric gravel bike rental', fr: 'Location de vélo gravel électrique' },
    text: {
      ca: "Carretera i pista amb ajuda quan la pujada s'enfila. Les pistes de les Gavarres són trencacames i amb la gravel elèctrica s'hi va més lluny amb el mateix esforç. El motor només ajuda quan pedales i fins a 25 km/h.",
      es: 'Carretera y pista con ayuda cuando la cuesta aprieta. Las pistas de las Gavarres son rompepiernas y con la gravel eléctrica llegas más lejos con el mismo esfuerzo. El motor solo ayuda cuando pedaleas y hasta 25 km/h.',
      en: 'Road and track with help when it gets steep. The Gavarres dirt roads are constantly up and down, and an electric gravel bike takes you further for the same effort. The motor only assists while you pedal, up to 25 km/h.',
      fr: "Route et pistes, avec de l'aide quand ça grimpe. Les pistes des Gavarres sont cassantes et le gravel électrique vous emmène plus loin pour le même effort. Le moteur n'aide que lorsque vous pédalez, jusqu'à 25 km/h.",
    },
  },
  muntanya: {
    nom: { ca: 'Lloguer de bici de muntanya (BTT)', es: 'Alquiler de bici de montaña (BTT)', en: 'Mountain bike rental', fr: 'Location de VTT' },
    text: {
      ca: "Per entrar a les Gavarres per pistes i corriols des de la mateixa botiga. També va bé per a qui comença o vol una bici còmoda i segura per camins de terra: a la botiga t'ajustem la sella i les pressions segons per on vagis.",
      es: 'Para entrar en las Gavarres por pistas y senderos desde la misma tienda. También va bien para quien empieza o quiere una bici cómoda y segura por caminos de tierra: en la tienda te ajustamos el sillín y las presiones según por dónde vayas.',
      en: 'For riding into the Gavarres on tracks and trails straight from the shop. Also a good pick for beginners, or anyone who wants a comfortable, steady bike on dirt: we set your saddle and tyre pressures for where you are going.',
      fr: "Pour entrer dans les Gavarres par pistes et sentiers, directement depuis le magasin. Convient aussi aux débutants ou à qui veut un vélo confortable et sûr sur terre : nous réglons la selle et les pressions selon votre parcours.",
    },
  },
  'muntanya-e': {
    nom: { ca: 'Lloguer de bici de muntanya elèctrica', es: 'Alquiler de bici de montaña eléctrica', en: 'Electric mountain bike rental', fr: 'Location de VTT électrique' },
    text: {
      ca: "Per arribar als miradors de les Gavarres, com el Puig d'Arques, i guardar forces per a la baixada. Amb una e-bike poden sortir junts ciclistes de nivells diferents. El motor només ajuda quan pedales i fins a 25 km/h.",
      es: 'Para llegar a los miradores de las Gavarres, como el Puig d’Arques, y guardar fuerzas para la bajada. Con una e-bike pueden salir juntos ciclistas de niveles distintos. El motor solo ayuda cuando pedaleas y hasta 25 km/h.',
      en: 'For reaching the Gavarres viewpoints, such as Puig d’Arques, and saving your legs for the descent. An e-bike lets riders of different levels go out together. The motor only assists while you pedal, up to 25 km/h.',
      fr: "Pour atteindre les points de vue des Gavarres, comme le Puig d'Arques, et garder des forces pour la descente. Avec un VTT électrique, des cyclistes de niveaux différents roulent ensemble. Le moteur n'aide que lorsque vous pédalez, jusqu'à 25 km/h.",
    },
  },
  passeig: {
    nom: { ca: 'Lloguer de bici de passeig', es: 'Alquiler de bici de paseo', en: 'City bike rental', fr: 'Location de vélo de ville' },
    text: {
      ca: "Per moure't aquests dies sense agafar el cotxe: anar a la platja, a comprar o a fer un tomb per Sant Antoni, Palamós i Platja d'Aro. Còmoda, fàcil de portar i amb la sella a la teva mida.",
      es: 'Para moverte estos días sin coger el coche: ir a la playa, a comprar o a dar una vuelta por Sant Antoni, Palamós y Platja d’Aro. Cómoda, fácil de llevar y con el sillín a tu medida.',
      en: 'For getting around without the car: to the beach, the shops, or for a ride around Sant Antoni, Palamós and Platja d’Aro. Comfortable, easy to ride and with the saddle set for you.',
      fr: 'Pour vous déplacer sans prendre la voiture : aller à la plage, faire des courses ou vous promener entre Sant Antoni, Palamós et Platja d’Aro. Confortable, facile à conduire et avec la selle à votre hauteur.',
    },
  },
  'passeig-e': {
    nom: { ca: 'Lloguer de bici elèctrica de passeig', es: 'Alquiler de bici eléctrica de paseo', en: 'Electric city bike rental', fr: 'Location de vélo de ville électrique' },
    text: {
      ca: "Per anar d'un poble a l'altre sense suar, encara que faci vent o pugi. Sant Antoni, Palamós i Platja d'Aro queden a prop, i amb l'ajuda del motor hi arriba tothom. El motor només ajuda quan pedales i fins a 25 km/h.",
      es: 'Para ir de un pueblo a otro sin sudar, aunque haga viento o haya cuesta. Sant Antoni, Palamós y Platja d’Aro quedan cerca, y con la ayuda del motor llega todo el mundo. El motor solo ayuda cuando pedaleas y hasta 25 km/h.',
      en: 'For going from town to town without breaking a sweat, even into the wind or uphill. Sant Antoni, Palamós and Platja d’Aro are close by, and with the motor everyone gets there. It only assists while you pedal, up to 25 km/h.',
      fr: "Pour aller d'une ville à l'autre sans transpirer, même face au vent ou en montée. Sant Antoni, Palamós et Platja d'Aro sont tout près, et avec l'aide du moteur tout le monde y arrive. Il n'aide que lorsque vous pédalez, jusqu'à 25 km/h.",
    },
  },
};
