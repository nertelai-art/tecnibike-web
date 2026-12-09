// L'avís legal i la política de galetes de Tecnibike, en els quatre idiomes de la web (9-12-2026).
//
// Substitueixen els enllaços a les de la web antiga (tecnibike.es/aviso-legal i /politica-de-cookies),
// que desapareixen quan el domini passa a aquesta web. Les dades de l'empresa són les de la política
// de privacitat (src/content/privacitat.ts). La web antiga no donava les dades del Registre Mercantil, i
// aquí tampoc hi són: les ha d'afegir l'assessor de Tecnibike (art. 10.1.b de la LSSI), que també ha de
// revisar els textos abans de passar al domini.
//
// Galetes: la web només en posa una, la de l'idioma triat (next-intl, `NEXT_LOCALE`: de sessió, i només
// quan l'idioma de la pàgina no és el del navegador). No hi ha analítica ni publicitat, i els mapes
// (teselles d'OpenFreeMap) no en posen. Per això no hi ha bàner de consentiment (art. 22.2 de la LSSI).
// Si mai s'afegeix analítica, cal un bàner i actualitzar aquest text.

import type { Locale } from '@/i18n/routing';
import { RESPONSABLE, type Seccio } from './privacitat';

/** Dia de l'última revisió dels textos, en format ISO. */
export const ACTUALITZAT_LEGAL = '2026-12-09';

/** El nom de la galeta de l'idioma (el de next-intl per defecte). */
export const GALETA_IDIOMA = 'NEXT_LOCALE';

const R = RESPONSABLE;

// ── Avís legal ──────────────────────────────────────────────────────────────────────────────────

const avisCa: Seccio[] = [
  {
    titol: 'Qui som',
    paragrafs: [
      `Aquesta web és de ${R.rao}, amb NIF ${R.nif} i domicili social a ${R.domicili}. La botiga és al ${R.botiga}.`,
      `Ens pots escriure a ${R.correu} o trucar al ${R.telefon}.`,
    ],
  },
  {
    titol: 'Per a què és la web',
    paragrafs: [
      "Hi expliquem què fem (lloguer de bicis, taller i botiga) i hi pots reservar una bici, demanar cita al taller o preguntar per una bici en venda. Fer-la servir vol dir acceptar aquest avís.",
      "Demanem que la facis servir de bona fe: sense intentar entrar-hi on no toca, sense enviar dades que no són teves i sense fer servir els formularis per a res que no sigui tractar amb la botiga.",
    ],
  },
  {
    titol: 'Reserves, cites i preus',
    paragrafs: [
      "Els preus, les hores i la disponibilitat que veus són els del sistema de reserves de la botiga en aquell moment. El que val és el que et confirmem en fer la reserva o la cita. Les dades marcades amb un asterisc són orientatives.",
      "Si pagues en línia, el pagament es fa a la pàgina segura de Stripe: nosaltres no veiem ni desem el número de la targeta.",
    ],
  },
  {
    titol: 'Propietat intel·lectual',
    paragrafs: [
      "Els textos, el disseny i les fotos pròpies de la web són de Tecnibike o dels seus autors. No els pots copiar ni fer-ne servir per a res comercial sense permís.",
      "Les marques i els logos de bicis, components, equipament i nutrició són dels seus titulars, i surten aquí perquè els treballem a la botiga. Algunes fotos són de Wikimedia Commons, amb els autors i les llicències a la pàgina de crèdits.",
    ],
  },
  {
    titol: 'Enllaços i responsabilitat',
    paragrafs: [
      "Fem el possible perquè la informació sigui correcta i la web funcioni, però pot haver-hi errors o talls. No responem dels danys que en vinguin, llevat que siguin culpa nostra.",
      "Els enllaços a altres webs (Google Maps, WhatsApp, Instagram, les marques) porten fora de Tecnibike: cadascuna té les seves condicions i no en responem.",
    ],
  },
  {
    titol: 'Les teves dades i les galetes',
    paragrafs: ["Com tractem les teves dades és a la política de privacitat, i quines galetes fa servir la web, a la política de galetes."],
  },
  {
    titol: 'Llei aplicable',
    paragrafs: [
      "Aquest avís es regeix per la llei espanyola. Si ets consumidor, qualsevol conflicte es pot portar als jutjats del teu domicili; si no, als de Girona.",
    ],
  },
];

const avisEs: Seccio[] = [
  {
    titol: 'Quiénes somos',
    paragrafs: [
      `Esta web es de ${R.rao}, con NIF ${R.nif} y domicilio social en ${R.domicili}. La tienda está en ${R.botiga}.`,
      `Puedes escribirnos a ${R.correu} o llamar al ${R.telefon}.`,
    ],
  },
  {
    titol: 'Para qué es la web',
    paragrafs: [
      'En ella explicamos lo que hacemos (alquiler de bicis, taller y tienda) y puedes reservar una bici, pedir cita en el taller o preguntar por una bici en venta. Usarla supone aceptar este aviso.',
      'Te pedimos que la uses de buena fe: sin intentar entrar donde no corresponde, sin enviar datos que no son tuyos y sin usar los formularios para nada que no sea tratar con la tienda.',
    ],
  },
  {
    titol: 'Reservas, citas y precios',
    paragrafs: [
      'Los precios, las horas y la disponibilidad que ves son los del sistema de reservas de la tienda en ese momento. Lo que vale es lo que te confirmamos al hacer la reserva o la cita. Los datos marcados con un asterisco son orientativos.',
      'Si pagas en línea, el pago se hace en la página segura de Stripe: nosotros no vemos ni guardamos el número de la tarjeta.',
    ],
  },
  {
    titol: 'Propiedad intelectual',
    paragrafs: [
      'Los textos, el diseño y las fotos propias de la web son de Tecnibike o de sus autores. No puedes copiarlos ni usarlos para nada comercial sin permiso.',
      'Las marcas y los logos de bicis, componentes, equipamiento y nutrición son de sus titulares, y aparecen aquí porque los trabajamos en la tienda. Algunas fotos son de Wikimedia Commons, con los autores y las licencias en la página de créditos.',
    ],
  },
  {
    titol: 'Enlaces y responsabilidad',
    paragrafs: [
      'Hacemos lo posible para que la información sea correcta y la web funcione, pero puede haber errores o cortes. No respondemos de los daños que se deriven, salvo que sean culpa nuestra.',
      'Los enlaces a otras webs (Google Maps, WhatsApp, Instagram, las marcas) llevan fuera de Tecnibike: cada una tiene sus condiciones y no respondemos de ellas.',
    ],
  },
  {
    titol: 'Tus datos y las cookies',
    paragrafs: ['Cómo tratamos tus datos está en la política de privacidad, y qué cookies usa la web, en la política de cookies.'],
  },
  {
    titol: 'Ley aplicable',
    paragrafs: ['Este aviso se rige por la ley española. Si eres consumidor, cualquier conflicto puede llevarse a los juzgados de tu domicilio; si no, a los de Girona.'],
  },
];

const avisEn: Seccio[] = [
  {
    titol: 'Who we are',
    paragrafs: [
      `This website belongs to ${R.rao}, tax ID (NIF) ${R.nif}, registered office at ${R.domicili}. The shop is at ${R.botiga}.`,
      `You can email us at ${R.correu} or call ${R.telefon}.`,
    ],
  },
  {
    titol: 'What the website is for',
    paragrafs: [
      'It explains what we do (bike rental, workshop and shop), and you can book a bike, book a workshop appointment or ask about a bike for sale. Using it means you accept this notice.',
      "Please use it in good faith: don't try to get into areas you shouldn't, don't send data that isn't yours, and only use the forms to deal with the shop.",
    ],
  },
  {
    titol: 'Bookings, appointments and prices',
    paragrafs: [
      "Prices, times and availability are those in the shop's booking system at that moment. What counts is what we confirm when you book. Details marked with an asterisk are a guide only.",
      "If you pay online, payment happens on Stripe's secure page: we never see or store your card number.",
    ],
  },
  {
    titol: 'Intellectual property',
    paragrafs: [
      "The website's text, design and own photos belong to Tecnibike or their authors. You may not copy them or use them commercially without permission.",
      'Bike, component, gear and nutrition brands and logos belong to their owners and appear here because we stock them. Some photos come from Wikimedia Commons, with authors and licences on the credits page.',
    ],
  },
  {
    titol: 'Links and liability',
    paragrafs: [
      "We do our best to keep the information accurate and the website working, but there may be errors or outages. We are not liable for any resulting damage unless it is our fault.",
      'Links to other websites (Google Maps, WhatsApp, Instagram, the brands) take you away from Tecnibike: each has its own terms, and we are not responsible for them.',
    ],
  },
  {
    titol: 'Your data and cookies',
    paragrafs: ['How we handle your data is in the privacy policy, and which cookies the website uses, in the cookie policy.'],
  },
  {
    titol: 'Governing law',
    paragrafs: ['This notice is governed by Spanish law. If you are a consumer, any dispute may be brought before the courts where you live; otherwise, before the courts of Girona.'],
  },
];

const avisFr: Seccio[] = [
  {
    titol: 'Qui sommes-nous',
    paragrafs: [
      `Ce site appartient à ${R.rao}, NIF ${R.nif}, dont le siège social est situé ${R.domicili}. La boutique se trouve ${R.botiga}.`,
      `Vous pouvez nous écrire à ${R.correu} ou nous appeler au ${R.telefon}.`,
    ],
  },
  {
    titol: 'À quoi sert le site',
    paragrafs: [
      "Nous y présentons ce que nous faisons (location de vélos, atelier et boutique), et vous pouvez y réserver un vélo, prendre rendez-vous à l'atelier ou vous renseigner sur un vélo à vendre. L'utiliser vaut acceptation de ces mentions.",
      "Merci de l'utiliser de bonne foi : sans chercher à accéder là où vous ne devriez pas, sans envoyer de données qui ne sont pas les vôtres et en n'utilisant les formulaires que pour échanger avec la boutique.",
    ],
  },
  {
    titol: 'Réservations, rendez-vous et prix',
    paragrafs: [
      "Les prix, les horaires et les disponibilités affichés sont ceux du système de réservation de la boutique à ce moment-là. Seul compte ce que nous vous confirmons lors de la réservation. Les données marquées d'un astérisque sont indicatives.",
      'Si vous payez en ligne, le paiement se fait sur la page sécurisée de Stripe : nous ne voyons ni ne conservons votre numéro de carte.',
    ],
  },
  {
    titol: 'Propriété intellectuelle',
    paragrafs: [
      'Les textes, le design et les photos propres du site appartiennent à Tecnibike ou à leurs auteurs. Vous ne pouvez pas les copier ni les utiliser à des fins commerciales sans autorisation.',
      "Les marques et logos de vélos, composants, équipement et nutrition appartiennent à leurs titulaires et figurent ici parce que nous les proposons en boutique. Certaines photos proviennent de Wikimedia Commons, avec les auteurs et les licences sur la page des crédits.",
    ],
  },
  {
    titol: 'Liens et responsabilité',
    paragrafs: [
      "Nous faisons de notre mieux pour que l'information soit exacte et que le site fonctionne, mais des erreurs ou des interruptions sont possibles. Nous ne sommes pas responsables des dommages qui en découleraient, sauf faute de notre part.",
      "Les liens vers d'autres sites (Google Maps, WhatsApp, Instagram, les marques) vous font quitter Tecnibike : chacun a ses propres conditions, dont nous ne sommes pas responsables.",
    ],
  },
  {
    titol: 'Vos données et les cookies',
    paragrafs: ['La façon dont nous traitons vos données figure dans la politique de confidentialité, et les cookies utilisés par le site, dans la politique de cookies.'],
  },
  {
    titol: 'Droit applicable',
    paragrafs: ["Ces mentions sont régies par le droit espagnol. Si vous êtes consommateur, tout litige peut être porté devant les tribunaux de votre domicile ; à défaut, devant ceux de Gérone."],
  },
];

// ── Galetes ─────────────────────────────────────────────────────────────────────────────────────

const galetesCa: Seccio[] = [
  {
    titol: 'Què són',
    paragrafs: ["Les galetes (cookies) són petits fitxers que una web desa al teu navegador per recordar alguna cosa entre una pàgina i una altra."],
  },
  {
    titol: 'La que fa servir aquesta web',
    paragrafs: ['Només una, pròpia i tècnica:'],
    llista: [
      `${GALETA_IDIOMA}: recorda l'idioma que has triat. Només es desa si el tries diferent del del teu navegador, i s'esborra quan el tanques.`,
    ],
    despres: ["No en fem servir cap d'analítica, de publicitat ni de xarxes socials, i no et seguim d'una web a una altra."],
  },
  {
    titol: 'Serveis de fora',
    llista: [
      "Els mapes es dibuixen amb les imatges d'OpenFreeMap. El teu navegador les demana a aquell servei, que veu la teva adreça IP, però no s'hi desa cap galeta.",
      'Si pagues una reserva en línia, ho fas a la pàgina de Stripe, que fa servir les seves pròpies galetes per al pagament i per evitar fraus.',
      "Els enllaços a Google Maps, WhatsApp o Instagram porten a aquelles webs, que tenen les seves pròpies galetes i polítiques.",
    ],
  },
  {
    titol: 'Per què no et demanem permís',
    paragrafs: [
      "La galeta de l'idioma només serveix perquè la web faci el que tu li demanes, i la llei no exigeix consentiment per a aquestes (art. 22.2 de la Llei 34/2002, LSSI). Si mai n'afegim d'altres, et demanarem permís abans.",
    ],
  },
  {
    titol: 'Com esborrar-la',
    paragrafs: ["La pots esborrar o bloquejar des de la configuració del teu navegador. La web funcionarà igual: simplement, et sortirà en l'idioma del navegador."],
  },
];

const galetesEs: Seccio[] = [
  {
    titol: 'Qué son',
    paragrafs: ['Las cookies son pequeños archivos que una web guarda en tu navegador para recordar algo de una página a otra.'],
  },
  {
    titol: 'La que usa esta web',
    paragrafs: ['Solo una, propia y técnica:'],
    llista: [`${GALETA_IDIOMA}: recuerda el idioma que has elegido. Solo se guarda si eliges uno distinto al de tu navegador, y se borra al cerrarlo.`],
    despres: ['No usamos ninguna de análisis, de publicidad ni de redes sociales, y no te seguimos de una web a otra.'],
  },
  {
    titol: 'Servicios externos',
    llista: [
      'Los mapas se dibujan con las imágenes de OpenFreeMap. Tu navegador las pide a ese servicio, que ve tu dirección IP, pero no se guarda ninguna cookie.',
      'Si pagas una reserva en línea, lo haces en la página de Stripe, que usa sus propias cookies para el pago y para evitar fraudes.',
      'Los enlaces a Google Maps, WhatsApp o Instagram llevan a esas webs, que tienen sus propias cookies y políticas.',
    ],
  },
  {
    titol: 'Por qué no te pedimos permiso',
    paragrafs: [
      'La cookie del idioma solo sirve para que la web haga lo que tú le pides, y la ley no exige consentimiento para estas (art. 22.2 de la Ley 34/2002, LSSI). Si algún día añadimos otras, te pediremos permiso antes.',
    ],
  },
  {
    titol: 'Cómo borrarla',
    paragrafs: ['Puedes borrarla o bloquearla desde la configuración de tu navegador. La web funcionará igual: simplemente te saldrá en el idioma del navegador.'],
  },
];

const galetesEn: Seccio[] = [
  {
    titol: 'What they are',
    paragrafs: ['Cookies are small files a website stores in your browser to remember something from one page to the next.'],
  },
  {
    titol: 'The one this website uses',
    paragrafs: ['Just one, our own and strictly technical:'],
    llista: [`${GALETA_IDIOMA}: remembers the language you chose. It is only stored if you pick a different one from your browser's, and it is deleted when you close the browser.`],
    despres: ["We use no analytics, advertising or social media cookies, and we don't track you across websites."],
  },
  {
    titol: 'Outside services',
    llista: [
      'Maps are drawn with OpenFreeMap tiles. Your browser requests them from that service, which sees your IP address, but no cookie is stored.',
      "If you pay for a booking online, you do it on Stripe's page, which uses its own cookies for the payment and to prevent fraud.",
      'Links to Google Maps, WhatsApp or Instagram take you to those websites, which have their own cookies and policies.',
    ],
  },
  {
    titol: "Why we don't ask for consent",
    paragrafs: [
      "The language cookie only lets the website do what you ask it to, and the law does not require consent for such cookies (art. 22.2 of Spanish Law 34/2002, LSSI). If we ever add others, we will ask you first.",
    ],
  },
  {
    titol: 'How to delete it',
    paragrafs: ["You can delete or block it in your browser settings. The website will work just the same: it will simply show in your browser's language."],
  },
];

const galetesFr: Seccio[] = [
  {
    titol: 'Ce que sont les cookies',
    paragrafs: ["Les cookies sont de petits fichiers qu'un site enregistre dans votre navigateur pour se souvenir de quelque chose d'une page à l'autre."],
  },
  {
    titol: 'Celui qu’utilise ce site',
    paragrafs: ['Un seul, propre et technique :'],
    llista: [`${GALETA_IDIOMA} : retient la langue que vous avez choisie. Il n'est enregistré que si vous choisissez une langue différente de celle de votre navigateur, et il est supprimé à sa fermeture.`],
    despres: ["Nous n'utilisons aucun cookie de mesure d'audience, de publicité ou de réseaux sociaux, et nous ne vous suivons pas d'un site à l'autre."],
  },
  {
    titol: 'Services externes',
    llista: [
      "Les cartes sont dessinées avec les images d'OpenFreeMap. Votre navigateur les demande à ce service, qui voit votre adresse IP, mais aucun cookie n'est enregistré.",
      'Si vous payez une réservation en ligne, vous le faites sur la page de Stripe, qui utilise ses propres cookies pour le paiement et la lutte contre la fraude.',
      'Les liens vers Google Maps, WhatsApp ou Instagram mènent à ces sites, qui ont leurs propres cookies et politiques.',
    ],
  },
  {
    titol: 'Pourquoi nous ne demandons pas votre consentement',
    paragrafs: [
      "Le cookie de langue sert uniquement à ce que le site fasse ce que vous lui demandez, et la loi n'exige pas de consentement pour ce type de cookie (art. 22.2 de la loi espagnole 34/2002, LSSI). Si nous en ajoutons d'autres un jour, nous vous le demanderons d'abord.",
    ],
  },
  {
    titol: 'Comment le supprimer',
    paragrafs: ['Vous pouvez le supprimer ou le bloquer dans les réglages de votre navigateur. Le site fonctionnera de la même façon : il s’affichera simplement dans la langue du navigateur.'],
  },
];

export const SECCIONS_AVIS_LEGAL: Record<Locale, Seccio[]> = { ca: avisCa, es: avisEs, en: avisEn, fr: avisFr };
export const SECCIONS_GALETES: Record<Locale, Seccio[]> = { ca: galetesCa, es: galetesEs, en: galetesEn, fr: galetesFr };
