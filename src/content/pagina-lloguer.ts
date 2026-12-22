import type { Locale } from '@/i18n/routing';
import type { CategoriaLloguer } from '@/lib/plataforma/esquema';

// Els textos de la pàgina de lloguer (/lloguer): una sola pàgina per a Sant Antoni de Calonge, Palamós i
// Platja d'Aro, no una per poble. Els preus surten sempre de la flota de la plataforma. Les condicions que el
// client encara no ha confirmat (fiança, cancel·lació, entrega a l'hotel, casc) porten `*`.
//
// Les distàncies són en bici des de la botiga, calculades el 22-12-2026 amb BRouter (perfil «trekking»)
// sobre OpenStreetMap: 2,0 km fins al nucli de Palamós i 5,5 fins al centre de Platja d'Aro.

type Pregunta = { pregunta: string; resposta: string };

export type TextosLloguer = {
  metaTitol: string;
  metaDescripcio: (preu: string) => string;
  situacio: string;
  titol: string;
  intro: string;
  botoPreus: string;
  desDe: (preu: string) => string;
  preus: string;
  preusIntro: string;
  talles: string;
  quina: string;
  categories: Record<CategoriaLloguer, string>;
  zona: { titol: string; llocs: { nom: string; text: string }[] };
  rutes: { titol: string; text: string };
  preguntesTitol: string;
  preguntes: {
    preu: { pregunta: string; resposta: (dia: string, minim: string) => string };
    /** Només si alguna bici es lloga per mig dia. */
    migDia: { pregunta: string; resposta: (bicis: string, preu: string) => string };
    recollida: Pregunta;
    comReservo: Pregunta;
  };
  nota: string;
};

export const PAGINA_LLOGUER: Record<Locale, TextosLloguer> = {
  ca: {
    metaTitol: 'Lloguer de bicicletes a Sant Antoni de Calonge, Platja d’Aro i Palamós',
    metaDescripcio: (preu) => `Lloga una bici de carretera, gravel, muntanya, passeig o elèctrica des de ${preu} al dia. Botiga entre Palamós i Platja d’Aro. Reserva en línia.`,
    situacio: 'Lloguer de bicis',
    titol: 'Lloguer de bicicletes a Sant Antoni de Calonge, Platja d’Aro i Palamós',
    intro: 'Bicis de carretera, gravel, muntanya i passeig, amb motor o sense, a la teva mida. Les reculls a la botiga, entre Palamós i Platja d’Aro, i surts pedalant cap a la costa o cap a les Gavarres.',
    botoPreus: 'Mira els preus',
    desDe: (preu) => `Des de ${preu} al dia`,
    preus: 'Preus de tota la flota',
    preusIntro: 'Preu per bici i per dia. Com més dies, menys costa cada dia. Tria’n una per veure’n les talles lliures i reservar-la.',
    talles: 'Talles',
    quina: 'Quina bici et va bé',
    categories: {
      carretera: 'Per fer quilòmetres d’asfalt: la pujada a Romanyà, la costa fins a Sant Feliu de Guíxols o les carreteres planes de l’Empordà.',
      gravel: 'Per barrejar carretera i pista sense canviar de bici. És la que va millor per a les Gavarres si no vols corriols.',
      muntanya: 'Per a les pistes i els corriols de les Gavarres. L’elèctrica t’ajuda a arribar a dalt i guardar cames per a la baixada.',
      passeig: 'Per anar a la platja, a comprar o a sopar sense buscar aparcament. L’elèctrica fa el mateix sense suar.',
    },
    zona: {
      titol: 'A prop d’on t’estàs',
      llocs: [
        { nom: 'Sant Antoni de Calonge', text: 'La botiga és al carrer de l’Empordà, 29, a cinc minuts de la platja. Pots venir a peu a buscar la bici.' },
        { nom: 'Palamós', text: 'La botiga queda a uns 2 km del nucli, en pla. Hi tornes pedalant en una estona.' },
        { nom: 'Platja d’Aro', text: 'Uns 5,5 km fins a la botiga. La volta per Romanyà hi passa de tornada, pel costat de mar.' },
      ],
    },
    rutes: { titol: 'Rutes per estrenar-la', text: 'Tres rutes per les Gavarres i la costa, amb mapa, desnivell i el fitxer GPX per baixar.' },
    preguntesTitol: 'Preguntes sobre el lloguer',
    preguntes: {
      preu: {
        pregunta: 'Quant costa llogar una bici a Sant Antoni de Calonge?',
        resposta: (dia, minim) => `Un dia, des de ${dia}. En lloguers de més dies el preu per dia baixa, fins a ${minim}. Depèn de la bici: a la taula d’aquesta pàgina hi ha el preu de cadascuna.`,
      },
      migDia: { pregunta: 'Puc llogar una bici només mig dia?', resposta: (bicis, preu) => `Sí, amb aquests models: ${bicis}, des de ${preu}. La resta es lloguen per dies.` },
      recollida: {
        pregunta: 'On recullo i on torno la bici?',
        resposta: 'A la botiga, al carrer de l’Empordà, 29, de Sant Antoni de Calonge. Obrim de dilluns a dissabte, de 9 a 13 h i de 16 a 20 h, i diumenge tanquem.',
      },
      comReservo: {
        pregunta: 'Puc reservar la bici abans d’arribar?',
        resposta: 'Sí, en línia i en quatre idiomes. Tries la bici, la talla, els dies i els pedals, i veus el preu total abans de confirmar.',
      },
    },
    nota: '* Condició pendent de confirmar per la botiga.',
  },
  es: {
    metaTitol: 'Alquiler de bicicletas en Sant Antoni de Calonge, Platja d’Aro y Palamós',
    metaDescripcio: (preu) => `Alquila una bici de carretera, gravel, montaña, paseo o eléctrica desde ${preu} al día. Tienda entre Palamós y Platja d’Aro. Reserva en línea.`,
    situacio: 'Alquiler de bicis',
    titol: 'Alquiler de bicicletas en Sant Antoni de Calonge, Platja d’Aro y Palamós',
    intro: 'Bicis de carretera, gravel, montaña y paseo, con motor o sin él, a tu medida. Las recoges en la tienda, entre Palamós y Platja d’Aro, y sales pedaleando hacia la costa o hacia las Gavarres.',
    botoPreus: 'Ver los precios',
    desDe: (preu) => `Desde ${preu} al día`,
    preus: 'Precios de toda la flota',
    preusIntro: 'Precio por bici y por día. Cuantos más días, menos cuesta cada día. Elige una para ver las tallas libres y reservarla.',
    talles: 'Tallas',
    quina: 'Qué bici te va bien',
    categories: {
      carretera: 'Para hacer kilómetros de asfalto: la subida a Romanyà, la costa hasta Sant Feliu de Guíxols o las carreteras llanas del Empordà.',
      gravel: 'Para mezclar carretera y pista sin cambiar de bici. Es la que mejor va para las Gavarres si no quieres senderos.',
      muntanya: 'Para las pistas y los senderos de las Gavarres. La eléctrica te ayuda a llegar arriba y guardar piernas para la bajada.',
      passeig: 'Para ir a la playa, a comprar o a cenar sin buscar aparcamiento. La eléctrica hace lo mismo sin sudar.',
    },
    zona: {
      titol: 'Cerca de donde te alojas',
      llocs: [
        { nom: 'Sant Antoni de Calonge', text: 'La tienda está en el carrer de l’Empordà, 29, a cinco minutos de la playa. Puedes venir a pie a buscar la bici.' },
        { nom: 'Palamós', text: 'La tienda queda a unos 2 km del centro, en llano. Vuelves pedaleando en un rato.' },
        { nom: 'Platja d’Aro', text: 'Unos 5,5 km hasta la tienda. La vuelta por Romanyà pasa por allí al regresar, por el lado del mar.' },
      ],
    },
    rutes: { titol: 'Rutas para estrenarla', text: 'Tres rutas por las Gavarres y la costa, con mapa, desnivel y el archivo GPX para descargar.' },
    preguntesTitol: 'Preguntas sobre el alquiler',
    preguntes: {
      preu: {
        pregunta: '¿Cuánto cuesta alquilar una bici en Sant Antoni de Calonge?',
        resposta: (dia, minim) => `Un día, desde ${dia}. En alquileres de más días el precio por día baja, hasta ${minim}. Depende de la bici: en la tabla de esta página está el precio de cada una.`,
      },
      migDia: { pregunta: '¿Puedo alquilar una bici solo medio día?', resposta: (bicis, preu) => `Sí, con estos modelos: ${bicis}, desde ${preu}. El resto se alquilan por días.` },
      recollida: {
        pregunta: '¿Dónde recojo y dónde devuelvo la bici?',
        resposta: 'En la tienda, en el carrer de l’Empordà, 29, de Sant Antoni de Calonge. Abrimos de lunes a sábado, de 9 a 13 h y de 16 a 20 h, y el domingo cerramos.',
      },
      comReservo: {
        pregunta: '¿Puedo reservar la bici antes de llegar?',
        resposta: 'Sí, en línea y en cuatro idiomas. Eliges la bici, la talla, los días y los pedales, y ves el precio total antes de confirmar.',
      },
    },
    nota: '* Condición pendiente de confirmar por la tienda.',
  },
  en: {
    metaTitol: 'Bike hire in Sant Antoni de Calonge, Platja d’Aro and Palamós',
    metaDescripcio: (preu) => `Rent a road, gravel, mountain, city or electric bike from ${preu} a day. Shop between Palamós and Platja d’Aro, on the Costa Brava. Book online.`,
    situacio: 'Bike rental',
    titol: 'Bike hire in Sant Antoni de Calonge, Platja d’Aro and Palamós',
    intro: 'Road, gravel, mountain and city bikes, electric or not, set up for you. Pick yours up at the shop, between Palamós and Platja d’Aro, and ride straight out to the coast or into the Gavarres hills.',
    botoPreus: 'See the prices',
    desDe: (preu) => `From ${preu} a day`,
    preus: 'Prices for every bike',
    preusIntro: 'Price per bike and per day. The longer you rent, the less each day costs. Choose a bike to see which sizes are free and book it.',
    talles: 'Sizes',
    quina: 'Which bike suits you',
    categories: {
      carretera: 'For miles on tarmac: the climb to Romanyà, the coast road to Sant Feliu de Guíxols or the flat lanes of the Empordà.',
      gravel: 'For mixing road and track on one bike. The best pick for the Gavarres if you would rather stay off singletrack.',
      muntanya: 'For the tracks and trails of the Gavarres. The electric one helps you to the top and saves your legs for the way down.',
      passeig: 'For the beach, the shops or dinner without hunting for a parking space. The electric one does it without the sweat.',
    },
    zona: {
      titol: 'Close to where you are staying',
      llocs: [
        { nom: 'Sant Antoni de Calonge', text: 'The shop is at Carrer de l’Empordà 29, five minutes from the beach. You can walk over to collect your bike.' },
        { nom: 'Palamós', text: 'The shop is about 2 km from the centre, on the flat. It is a short ride back.' },
        { nom: 'Platja d’Aro', text: 'About 5.5 km to the shop. The Romanyà loop comes through on the way home, on the sea side.' },
      ],
    },
    rutes: { titol: 'Routes to try it on', text: 'Three routes through the Gavarres and along the coast, with a map, the climbing and a GPX file to download.' },
    preguntesTitol: 'Rental questions',
    preguntes: {
      preu: {
        pregunta: 'How much does it cost to rent a bike in Sant Antoni de Calonge?',
        resposta: (dia, minim) => `One day starts at ${dia}. On longer rentals the daily price drops, down to ${minim}. It depends on the bike: the table on this page has the price of each one.`,
      },
      migDia: { pregunta: 'Can I rent a bike for just half a day?', resposta: (bicis, preu) => `Yes, with these models: ${bicis}, from ${preu}. The others are rented by the day.` },
      recollida: {
        pregunta: 'Where do I collect and return the bike?',
        resposta: 'At the shop, Carrer de l’Empordà 29, Sant Antoni de Calonge. We are open Monday to Saturday, 9:00–13:00 and 16:00–20:00, and closed on Sundays.',
      },
      comReservo: {
        pregunta: 'Can I book the bike before I arrive?',
        resposta: 'Yes, online and in four languages. You choose the bike, size, dates and pedals, and see the full price before you confirm.',
      },
    },
    nota: '* Condition to be confirmed by the shop.',
  },
  fr: {
    metaTitol: 'Location de vélos à Sant Antoni de Calonge, Platja d’Aro et Palamós',
    metaDescripcio: (preu) => `Louez un vélo de route, gravel, VTT, ville ou électrique dès ${preu} par jour. Magasin entre Palamós et Platja d’Aro. Réservez en ligne.`,
    situacio: 'Location de vélos',
    titol: 'Location de vélos à Sant Antoni de Calonge, Platja d’Aro et Palamós',
    intro: 'Vélos de route, gravel, VTT et ville, électriques ou non, réglés pour vous. Vous les récupérez au magasin, entre Palamós et Platja d’Aro, et vous partez directement vers la côte ou vers les Gavarres.',
    botoPreus: 'Voir les tarifs',
    desDe: (preu) => `Dès ${preu} par jour`,
    preus: 'Tarifs de tous les vélos',
    preusIntro: 'Prix par vélo et par jour. Plus vous louez longtemps, moins la journée coûte. Choisissez un vélo pour voir les tailles libres et le réserver.',
    talles: 'Tailles',
    quina: 'Quel vélo vous convient',
    categories: {
      carretera: 'Pour rouler sur le bitume : la montée de Romanyà, la côte jusqu’à Sant Feliu de Guíxols ou les routes plates de l’Empordà.',
      gravel: 'Pour mélanger route et pistes avec un seul vélo. Le meilleur choix pour les Gavarres si vous préférez éviter les sentiers.',
      muntanya: 'Pour les pistes et les sentiers des Gavarres. L’électrique vous aide à arriver en haut et garde vos jambes pour la descente.',
      passeig: 'Pour aller à la plage, faire des courses ou dîner sans chercher où se garer. L’électrique fait pareil, sans transpirer.',
    },
    zona: {
      titol: 'Près de votre lieu de séjour',
      llocs: [
        { nom: 'Sant Antoni de Calonge', text: 'Le magasin est au Carrer de l’Empordà 29, à cinq minutes de la plage. Vous pouvez venir à pied chercher le vélo.' },
        { nom: 'Palamós', text: 'Le magasin est à environ 2 km du centre, sur du plat. Le retour à vélo est vite fait.' },
        { nom: 'Platja d’Aro', text: 'Environ 5,5 km jusqu’au magasin. La boucle de Romanyà y passe au retour, côté mer.' },
      ],
    },
    rutes: { titol: 'Des parcours pour l’essayer', text: 'Trois parcours dans les Gavarres et sur la côte, avec carte, dénivelé et fichier GPX à télécharger.' },
    preguntesTitol: 'Questions sur la location',
    preguntes: {
      preu: {
        pregunta: 'Combien coûte la location d’un vélo à Sant Antoni de Calonge ?',
        resposta: (dia, minim) => `Une journée, à partir de ${dia}. Pour les locations plus longues, le prix par jour baisse, jusqu’à ${minim}. Cela dépend du vélo : le tableau de cette page donne le prix de chacun.`,
      },
      migDia: { pregunta: 'Puis-je louer un vélo pour une demi-journée ?', resposta: (bicis, preu) => `Oui, avec ces modèles : ${bicis}, dès ${preu}. Les autres se louent à la journée.` },
      recollida: {
        pregunta: 'Où récupérer et rendre le vélo ?',
        resposta: 'Au magasin, Carrer de l’Empordà 29, Sant Antoni de Calonge. Ouvert du lundi au samedi, de 9 h à 13 h et de 16 h à 20 h, fermé le dimanche.',
      },
      comReservo: {
        pregunta: 'Puis-je réserver le vélo avant d’arriver ?',
        resposta: 'Oui, en ligne et en quatre langues. Vous choisissez le vélo, la taille, les dates et les pédales, et vous voyez le prix total avant de confirmer.',
      },
    },
    nota: '* Condition à confirmer par le magasin.',
  },
};
