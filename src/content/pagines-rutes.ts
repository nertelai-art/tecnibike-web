import type { Locale } from '@/i18n/routing';
import type { IdRuta } from './rutes';

// Els textos de la pàgina de cada ruta (/rutes/<id>). Els quilòmetres i les alçades que s'hi diuen són els del
// traçat (rutes.json): una prova ho comprova. El traçat és calculat sobre el mapa i Tecnibike encara no ha
// validat les rutes ni la bici que hi recomanem; per això la recomanació porta `*`.

type TextRuta = { titol: string; metaTitol: (km: string) => string; text: string[] };

export const PAGINES_RUTES: Record<IdRuta, Record<Locale, TextRuta>> = {
  gavarres: {
    ca: {
      titol: 'Ruta de carretera per Romanyà de la Selva',
      metaTitol: (km) => `Ruta de carretera per Romanyà de la Selva, ${km} km · Tecnibike`,
      text: [
        'De la botiga a Calonge, i allà comença la pujada: uns 10 km entre alzines sureres fins a Romanyà de la Selva, a uns 325 metres. És llarga però suau, d’un 3 % de mitjana, i es puja a ritme.',
        'De Romanyà baixes cap a Santa Cristina d’Aro, i a partir d’aquí ja és gairebé tot pla: Castell d’Aro, Platja d’Aro i la costa fins a la botiga.',
      ],
    },
    es: {
      titol: 'Ruta de carretera por Romanyà de la Selva',
      metaTitol: (km) => `Ruta de carretera por Romanyà de la Selva, ${km} km · Tecnibike`,
      text: [
        'De la tienda a Calonge, y allí empieza la subida: unos 10 km entre alcornoques hasta Romanyà de la Selva, a unos 325 metros. Es larga pero suave, de un 3 % de media, y se sube a ritmo.',
        'Desde Romanyà bajas hacia Santa Cristina d’Aro, y a partir de ahí ya es casi todo llano: Castell d’Aro, Platja d’Aro y la costa hasta la tienda.',
      ],
    },
    en: {
      titol: 'Road ride over Romanyà de la Selva',
      metaTitol: (km) => `Road ride over Romanyà de la Selva, ${km} km · Tecnibike`,
      text: [
        'From the shop to Calonge, where the climb begins: about 10 km through cork oaks up to Romanyà de la Selva, at around 325 metres. It is long but gentle, 3% on average, so you can settle into a rhythm.',
        'From Romanyà you drop down to Santa Cristina d’Aro, and from there it is nearly all flat: Castell d’Aro, Platja d’Aro and the coast back to the shop.',
      ],
    },
    fr: {
      titol: 'Parcours route par Romanyà de la Selva',
      metaTitol: (km) => `Parcours route par Romanyà de la Selva, ${km} km · Tecnibike`,
      text: [
        'Du magasin à Calonge, où commence la montée : environ 10 km entre les chênes-lièges jusqu’à Romanyà de la Selva, vers 325 mètres. Elle est longue mais douce, 3 % en moyenne, et se monte au train.',
        'De Romanyà, vous descendez vers Santa Cristina d’Aro, et ensuite c’est presque tout plat : Castell d’Aro, Platja d’Aro et la côte jusqu’au magasin.',
      ],
    },
  },
  fitor: {
    ca: {
      titol: 'Ruta de gravel per Fitor i les Gavarres',
      metaTitol: (km) => `Ruta de gravel per Fitor i les Gavarres, ${km} km · Tecnibike`,
      text: [
        'La més llarga i la que puja més de totes tres. Surt cap a Vall-llobrega i s’enfila per pistes entre suros i pins fins a la zona de Santa Coloma de Fitor.',
        'Després baixa fins a uns 50 metres, a prop de Calonge, i torna a pujar fins als 400 de Sant Cebrià dels Alls. La segona pujada es fa d’anada i tornada pel mateix camí, uns 8 km per banda: si ja en tens prou, des de baix pots anar directe a Calonge i a la botiga.',
      ],
    },
    es: {
      titol: 'Ruta de gravel por Fitor y las Gavarres',
      metaTitol: (km) => `Ruta de gravel por Fitor y las Gavarres, ${km} km · Tecnibike`,
      text: [
        'La más larga y la que más sube de las tres. Sale hacia Vall-llobrega y trepa por pistas entre alcornoques y pinos hasta la zona de Santa Coloma de Fitor.',
        'Luego baja hasta unos 50 metros, cerca de Calonge, y vuelve a subir hasta los 400 de Sant Cebrià dels Alls. La segunda subida es de ida y vuelta por el mismo camino, unos 8 km por sentido: si ya tienes bastante, desde abajo puedes ir directo a Calonge y a la tienda.',
      ],
    },
    en: {
      titol: 'Gravel ride through Fitor and the Gavarres',
      metaTitol: (km) => `Gravel ride through Fitor and the Gavarres, ${km} km · Tecnibike`,
      text: [
        'The longest of the three and the one with the most climbing. It heads out to Vall-llobrega and climbs on dirt tracks through cork oaks and pines to the Santa Coloma de Fitor area.',
        'Then it drops to about 50 metres, close to Calonge, and climbs again to 400 at Sant Cebrià dels Alls. The second climb is out and back on the same track, about 8 km each way: if you have had enough, you can head straight for Calonge and the shop from the bottom.',
      ],
    },
    fr: {
      titol: 'Parcours gravel par Fitor et les Gavarres',
      metaTitol: (km) => `Parcours gravel par Fitor et les Gavarres, ${km} km · Tecnibike`,
      text: [
        'Le plus long des trois et celui qui grimpe le plus. Il part vers Vall-llobrega et monte par des pistes entre chênes-lièges et pins jusqu’au secteur de Santa Coloma de Fitor.',
        'Il redescend ensuite vers 50 mètres, près de Calonge, puis remonte jusqu’aux 400 mètres de Sant Cebrià dels Alls. La seconde montée est un aller-retour par le même chemin, environ 8 km dans chaque sens : si vous en avez assez, vous pouvez rentrer directement d’en bas par Calonge.',
      ],
    },
  },
  arques: {
    ca: {
      titol: 'Ruta de BTT al Puig d’Arques',
      metaTitol: (km) => `Ruta de BTT al Puig d’Arques, ${km} km · Tecnibike`,
      text: [
        'La més curta, però gairebé sense pla. De Calonge puja quasi 10 km per pistes i corriols fins al Puig d’Arques, a més de 500 metres, amb vistes a tot l’Empordà.',
        'De dalt vas cap a Sant Cebrià dels Alls i després baixes fins a Calonge. La mitjana de la pujada és d’un 5 %, amb trossos força més drets: amb una e-bike es fa molt més còmoda.',
      ],
    },
    es: {
      titol: 'Ruta de BTT al Puig d’Arques',
      metaTitol: (km) => `Ruta de BTT al Puig d’Arques, ${km} km · Tecnibike`,
      text: [
        'La más corta, pero casi sin llano. Desde Calonge sube casi 10 km por pistas y senderos hasta el Puig d’Arques, a más de 500 metros, con vistas a todo el Empordà.',
        'Desde arriba vas hacia Sant Cebrià dels Alls y después bajas hasta Calonge. La media de la subida es de un 5 %, con tramos bastante más empinados: con una e-bike se hace mucho más cómoda.',
      ],
    },
    en: {
      titol: 'Mountain bike ride to Puig d’Arques',
      metaTitol: (km) => `Mountain bike ride to Puig d’Arques, ${km} km · Tecnibike`,
      text: [
        'The shortest of the three, but hardly any of it is flat. From Calonge it climbs for almost 10 km on tracks and trails to Puig d’Arques, over 500 metres up, with views across the Empordà.',
        'From the top you head for Sant Cebrià dels Alls and then descend to Calonge. The climb averages 5%, with stretches that are a good deal steeper: an e-bike makes it far more comfortable.',
      ],
    },
    fr: {
      titol: 'Parcours VTT au Puig d’Arques',
      metaTitol: (km) => `Parcours VTT au Puig d’Arques, ${km} km · Tecnibike`,
      text: [
        'Le plus court, mais presque sans plat. Depuis Calonge, il monte sur près de 10 km par pistes et sentiers jusqu’au Puig d’Arques, à plus de 500 mètres, avec vue sur tout l’Empordà.',
        'D’en haut, vous allez vers Sant Cebrià dels Alls, puis vous descendez jusqu’à Calonge. La montée fait 5 % de moyenne, avec des passages nettement plus raides : en VTT électrique, elle est bien plus confortable.',
      ],
    },
  },
};

export type EtiquetesRuta = {
  tornar: string;
  gpx: string;
  gpxAjuda: string;
  puntAlt: string;
  sortida: string;
  sortidaBotiga: string;
  sortidaCalonge: string;
  sortidaCalongeAjuda: string;
  comEs: string;
  perOnPassa: string;
  lloc: string;
  km: string;
  alcada: string;
  bici: string;
  biciText: string;
  desDe: (preu: string) => string;
  reservar: string;
  llogar: string;
  abans: string;
  avisos: string[];
  altres: string;
  guia: string;
  guiaText: string;
  nota: string;
};

export const ETIQUETES_RUTA: Record<Locale, EtiquetesRuta> = {
  ca: {
    tornar: 'Totes les rutes',
    gpx: 'Baixa’t el GPX',
    gpxAjuda: 'Per al ciclocomputador, el rellotge o el mòbil.',
    puntAlt: 'Punt més alt',
    sortida: 'Sortida',
    sortidaBotiga: 'La botiga',
    sortidaCalonge: 'Calonge',
    sortidaCalongeAjuda: 'Aquesta ruta surt de Calonge, a uns 4 km de la botiga.',
    comEs: 'Com és la ruta',
    perOnPassa: 'Per on passa',
    lloc: 'Lloc',
    km: 'Quilòmetre',
    alcada: 'Alçada',
    bici: 'La bici que hi va bé*',
    biciText: 'Te la deixem ajustada a la teva mida.',
    desDe: (preu) => `Des de ${preu} al dia`,
    reservar: 'Reserva-la',
    llogar: 'Lloga una bici per fer-la',
    abans: 'Abans de sortir',
    avisos: [
      'El traçat és calculat sobre el mapa. Si un camí és tancat o senyalitzat d’una altra manera, fes cas del que trobis allà.',
      'A l’estiu, amb risc alt d’incendi, es pot restringir l’accés a les Gavarres. Mira-ho el mateix dia.',
      'Porta aigua: entre poble i poble hi ha trams llargs de muntanya.',
    ],
    altres: 'Les altres rutes',
    guia: 'Vols anar-hi amb un guia?',
    guiaText: 'Fem sortides guiades per a tots els nivells. Truca’ns i ho muntem: {telefon}',
    nota: '* Proposta pendent de validar per la botiga.',
  },
  es: {
    tornar: 'Todas las rutas',
    gpx: 'Descarga el GPX',
    gpxAjuda: 'Para el ciclocomputador, el reloj o el móvil.',
    puntAlt: 'Punto más alto',
    sortida: 'Salida',
    sortidaBotiga: 'La tienda',
    sortidaCalonge: 'Calonge',
    sortidaCalongeAjuda: 'Esta ruta sale de Calonge, a unos 4 km de la tienda.',
    comEs: 'Cómo es la ruta',
    perOnPassa: 'Por dónde pasa',
    lloc: 'Lugar',
    km: 'Kilómetro',
    alcada: 'Altitud',
    bici: 'La bici que le va bien*',
    biciText: 'Te la dejamos ajustada a tu medida.',
    desDe: (preu) => `Desde ${preu} al día`,
    reservar: 'Resérvala',
    llogar: 'Alquila una bici para hacerla',
    abans: 'Antes de salir',
    avisos: [
      'El trazado está calculado sobre el mapa. Si un camino está cerrado o señalizado de otra manera, haz caso de lo que encuentres allí.',
      'En verano, con riesgo alto de incendio, se puede restringir el acceso a las Gavarres. Míralo el mismo día.',
      'Lleva agua: entre pueblo y pueblo hay tramos largos de montaña.',
    ],
    altres: 'Las otras rutas',
    guia: '¿Quieres ir con un guía?',
    guiaText: 'Hacemos salidas guiadas para todos los niveles. Llámanos y la montamos: {telefon}',
    nota: '* Propuesta pendiente de validar por la tienda.',
  },
  en: {
    tornar: 'All routes',
    gpx: 'Download the GPX',
    gpxAjuda: 'For your bike computer, watch or phone.',
    puntAlt: 'Highest point',
    sortida: 'Start',
    sortidaBotiga: 'The shop',
    sortidaCalonge: 'Calonge',
    sortidaCalongeAjuda: 'This route starts in Calonge, about 4 km from the shop.',
    comEs: 'What it is like',
    perOnPassa: 'Where it goes',
    lloc: 'Place',
    km: 'Kilometre',
    alcada: 'Elevation',
    bici: 'A good bike for it*',
    biciText: 'We set it up to fit you.',
    desDe: (preu) => `From ${preu} a day`,
    reservar: 'Book it',
    llogar: 'Rent a bike for this ride',
    abans: 'Before you go',
    avisos: [
      'The track is calculated from the map. If a path is closed or signed differently, follow what you find on the ground.',
      'In summer, when the fire risk is high, access to the Gavarres can be restricted. Check on the day.',
      'Take water: there are long stretches of hills between villages.',
    ],
    altres: 'The other routes',
    guia: 'Want to go with a guide?',
    guiaText: 'We run guided rides for every level. Call us and we will set it up: +34 {telefon}',
    nota: '* Suggestion to be confirmed by the shop.',
  },
  fr: {
    tornar: 'Tous les parcours',
    gpx: 'Télécharger le GPX',
    gpxAjuda: 'Pour votre compteur, votre montre ou votre téléphone.',
    puntAlt: 'Point culminant',
    sortida: 'Départ',
    sortidaBotiga: 'Le magasin',
    sortidaCalonge: 'Calonge',
    sortidaCalongeAjuda: 'Ce parcours part de Calonge, à environ 4 km du magasin.',
    comEs: 'À quoi s’attendre',
    perOnPassa: 'Par où il passe',
    lloc: 'Lieu',
    km: 'Kilomètre',
    alcada: 'Altitude',
    bici: 'Le vélo qui lui convient*',
    biciText: 'Nous le réglons à votre taille.',
    desDe: (preu) => `Dès ${preu} par jour`,
    reservar: 'Le réserver',
    llogar: 'Louer un vélo pour ce parcours',
    abans: 'Avant de partir',
    avisos: [
      'Le tracé est calculé sur la carte. Si un chemin est fermé ou signalé autrement, suivez ce que vous trouvez sur place.',
      'En été, quand le risque d’incendie est élevé, l’accès aux Gavarres peut être limité. Vérifiez le jour même.',
      'Emportez de l’eau : entre les villages, il y a de longs passages en montagne.',
    ],
    altres: 'Les autres parcours',
    guia: 'Envie d’y aller avec un guide ?',
    guiaText: 'Nous organisons des sorties guidées pour tous les niveaux. Appelez-nous : +34 {telefon}',
    nota: '* Proposition à valider par le magasin.',
  },
};
