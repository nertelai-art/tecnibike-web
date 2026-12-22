import type { Locale } from '@/i18n/routing';
import type { Peca } from '@/lib/plataforma/esquema';

// Els textos de la pàgina del taller (/taller). Els noms dels serveis són als missatges (`anatomia.peces`) i
// els preus surten sempre de la plataforma. El que el client encara no ha confirmat (el pressupost abans de
// començar, l'avís per WhatsApp i els terminis) porta `*`, i així no arriba a les dades estructurades.

type Pas = { titol: string; text: string };
/** `sensePreus`: la resposta mentre la botiga no tingui cap preu del taller a la plataforma. */
type Pregunta = { pregunta: string; resposta: string; sensePreus?: string };

export type TextosTaller = {
  metaTitol: string;
  metaDescripcio: string;
  titol: string;
  intro: string;
  serveis: string;
  serveisIntro: string;
  peces: Record<Peca, string>;
  citaPeca: string;
  electriques: { titol: string; text: string[]; trucar: string };
  com: { titol: string; passos: Pas[] };
  preguntesTitol: string;
  preguntes: Pregunta[];
  /** La nota al peu de tot el que porta `*`. */
  nota: string;
};

export const PAGINA_TALLER: Record<Locale, TextosTaller> = {
  ca: {
    metaTitol: 'Taller de bicicletes a Sant Antoni de Calonge · Tecnibike',
    metaDescripcio: 'Reparació i posada a punt de bicis de carretera, muntanya, gravel i elèctriques, a prop de Palamós i Platja d’Aro. Mira els serveis i demana cita en línia.',
    titol: 'Taller de bicicletes a Sant Antoni de Calonge',
    intro: 'Més de 15 anys reparant bicis de carretera, de muntanya i elèctriques, a 2 km de Palamós i a uns 5,5 de Platja d’Aro. Tria què li passa a la teva i demana hora.',
    serveis: 'Serveis del taller',
    serveisIntro: 'Els preus són els que té posats la botiga.',
    peces: {
      rodes: 'Si has punxat, si la roda fa esses o si vols passar a tubeless. Reparem la punxada, centrem la roda i mirem la coberta, que és on sovint hi ha la causa.',
      frens: 'Si la maneta s’enfonsa, si xiscla o si frena menys que abans. Canviem les pastilles, purguem el circuit i deixem el disc centrat.',
      transmissio: 'Si salta de pinyó, fa soroll o no entra una marxa. Mesurem el desgast de la cadena i del cassette, ajustem els canvis i et diem què aguanta i què no.',
      direccio: 'Si notes joc en frenar o el manillar va dur. Ajustem la direcció, canviem la potència si la posició no et va bé i posem cinta nova.',
      seient: 'Si et fan mal els genolls, l’esquena o les mans després d’una estona. Ajustem l’alçada, el retrocés i l’abast perquè la bici s’adapti a tu.',
      quadre: 'Si fa temps que no la mira ningú o tens una sortida important. Repassem la bici sencera: neteja, collat, frens, canvis, rodes i direcció.',
    },
    citaPeca: 'Demana cita',
    electriques: {
      titol: 'També bicis elèctriques',
      text: [
        'Una e-bike pesa més i empeny més, i per això es menja abans les pastilles, la cadena i les cobertes. Li fem el mateix manteniment que a qualsevol altra bici, i convé fer-lo més sovint.',
        'Si el problema és del motor, de la bateria o de la pantalla, truca’ns abans de venir i digue’ns la marca del motor i el codi d’error que surt. Així et direm si ho podem resoldre aquí.',
      ],
      trucar: 'Truca al {telefon}',
    },
    com: {
      titol: 'Com va',
      passos: [
        { titol: 'Demana hora', text: 'En línia, des d’aquesta pàgina, o per telèfon. Ens dius quina bici és i què li passa.' },
        { titol: 'Porta-la', text: 'La mirem amb tu i et diem què li cal, el pressupost i quan la tindràs*.' },
        { titol: 'Recull-la', text: 'T’avisem per WhatsApp quan està llesta*. Si t’esperes, tenim una zona de cafè.' },
      ],
    },
    preguntesTitol: 'Preguntes sobre el taller',
    preguntes: [
      { pregunta: 'Com demano cita al taller?', resposta: 'En línia, amb el botó «Demana cita» d’aquesta pàgina: tries la bici, el servei i l’hora. També pots trucar al 972 66 29 51.' },
      { pregunta: 'Repareu bicicletes elèctriques?', resposta: 'Sí. Fem el manteniment de rodes, frens, transmissió i direcció de les e-bikes. Si l’avaria és del motor o de la bateria, truca’ns abans amb la marca i el codi d’error.' },
      { pregunta: 'Quant costa reparar una bici?', resposta: 'Depèn del que calgui canviar. A la llista de serveis d’aquesta pàgina hi ha els preus que la botiga té publicats; la resta es diu en veure la bici.', sensePreus: 'Depèn del que calgui canviar. Truca’ns al 972 66 29 51 o porta-la, i t’ho direm en veure la bici.' },
      { pregunta: 'Quant de temps us la quedeu?', resposta: 'Et diem el termini quan la portes, segons la feina i les peces, i t’avisem per WhatsApp quan està llesta*.' },
      { pregunta: 'On és el taller i quin horari té?', resposta: 'A la botiga, al carrer de l’Empordà, 29, de Sant Antoni de Calonge, entre Palamós i Platja d’Aro. Obrim de dilluns a dissabte, de 9 a 13 h i de 16 a 20 h.' },
    ],
    nota: '* Pendent de confirmar per la botiga.',
  },
  es: {
    metaTitol: 'Taller de bicicletas en Sant Antoni de Calonge · Tecnibike',
    metaDescripcio: 'Reparación y puesta a punto de bicis de carretera, montaña, gravel y eléctricas, cerca de Palamós y Platja d’Aro. Mira los servicios y pide cita en línea.',
    titol: 'Taller de bicicletas en Sant Antoni de Calonge',
    intro: 'Más de 15 años reparando bicis de carretera, de montaña y eléctricas, a 2 km de Palamós y a unos 5,5 de Platja d’Aro. Elige qué le pasa a la tuya y pide hora.',
    serveis: 'Servicios del taller',
    serveisIntro: 'Los precios son los que tiene puestos la tienda.',
    peces: {
      rodes: 'Si has pinchado, si la rueda hace eses o si quieres pasar a tubeless. Reparamos el pinchazo, centramos la rueda y miramos la cubierta, que es donde suele estar la causa.',
      frens: 'Si la maneta se hunde, si chirría o si frena menos que antes. Cambiamos las pastillas, purgamos el circuito y dejamos el disco centrado.',
      transmissio: 'Si salta de piñón, hace ruido o no entra una marcha. Medimos el desgaste de la cadena y del cassette, ajustamos los cambios y te decimos qué aguanta y qué no.',
      direccio: 'Si notas holgura al frenar o el manillar va duro. Ajustamos la dirección, cambiamos la potencia si la posición no te va bien y ponemos cinta nueva.',
      seient: 'Si te duelen las rodillas, la espalda o las manos al cabo de un rato. Ajustamos la altura, el retroceso y el alcance para que la bici se adapte a ti.',
      quadre: 'Si hace tiempo que no la mira nadie o tienes una salida importante. Repasamos la bici entera: limpieza, aprietes, frenos, cambios, ruedas y dirección.',
    },
    citaPeca: 'Pide cita',
    electriques: {
      titol: 'También bicis eléctricas',
      text: [
        'Una e-bike pesa más y empuja más, y por eso gasta antes las pastillas, la cadena y las cubiertas. Le hacemos el mismo mantenimiento que a cualquier otra bici, y conviene hacerlo más a menudo.',
        'Si el problema es del motor, de la batería o de la pantalla, llámanos antes de venir y dinos la marca del motor y el código de error que sale. Así te diremos si podemos resolverlo aquí.',
      ],
      trucar: 'Llama al {telefon}',
    },
    com: {
      titol: 'Cómo funciona',
      passos: [
        { titol: 'Pide hora', text: 'En línea, desde esta página, o por teléfono. Nos dices qué bici es y qué le pasa.' },
        { titol: 'Tráela', text: 'La miramos contigo y te decimos qué necesita, el presupuesto y cuándo la tendrás*.' },
        { titol: 'Recógela', text: 'Te avisamos por WhatsApp cuando está lista*. Si te esperas, tenemos una zona de café.' },
      ],
    },
    preguntesTitol: 'Preguntas sobre el taller',
    preguntes: [
      { pregunta: '¿Cómo pido cita en el taller?', resposta: 'En línea, con el botón «Pide cita» de esta página: eliges la bici, el servicio y la hora. También puedes llamar al 972 66 29 51.' },
      { pregunta: '¿Reparáis bicicletas eléctricas?', resposta: 'Sí. Hacemos el mantenimiento de ruedas, frenos, transmisión y dirección de las e-bikes. Si la avería es del motor o de la batería, llámanos antes con la marca y el código de error.' },
      { pregunta: '¿Cuánto cuesta reparar una bici?', resposta: 'Depende de lo que haya que cambiar. En la lista de servicios de esta página están los precios que la tienda tiene publicados; el resto se dice al ver la bici.', sensePreus: 'Depende de lo que haya que cambiar. Llámanos al 972 66 29 51 o tráela, y te lo diremos al ver la bici.' },
      { pregunta: '¿Cuánto tiempo os la quedáis?', resposta: 'Te decimos el plazo cuando la traes, según el trabajo y las piezas, y te avisamos por WhatsApp cuando está lista*.' },
      { pregunta: '¿Dónde está el taller y qué horario tiene?', resposta: 'En la tienda, en el carrer de l’Empordà, 29, de Sant Antoni de Calonge, entre Palamós y Platja d’Aro. Abrimos de lunes a sábado, de 9 a 13 h y de 16 a 20 h.' },
    ],
    nota: '* Pendiente de confirmar por la tienda.',
  },
  en: {
    metaTitol: 'Bike repair shop in Sant Antoni de Calonge · Tecnibike',
    metaDescripcio: 'Repairs and servicing for road, mountain, gravel and electric bikes, close to Palamós and Platja d’Aro. See the services and book online.',
    titol: 'Bike workshop in Sant Antoni de Calonge',
    intro: 'Over 15 years repairing road, mountain and electric bikes, 2 km from Palamós and about 5.5 km from Platja d’Aro. Tell us what is wrong with yours and book a slot.',
    serveis: 'Workshop services',
    serveisIntro: 'These are the prices set by the shop.',
    peces: {
      rodes: 'For a puncture, a wheel that wobbles or a switch to tubeless. We fix the puncture, true the wheel and check the tyre, which is often where the cause is.',
      frens: 'For a lever that pulls to the bar, squealing, or brakes that are weaker than they were. We change the pads, bleed the system and centre the rotor.',
      transmissio: 'For skipping gears, noise or a gear that will not engage. We measure chain and cassette wear, tune the shifting and tell you what will last and what will not.',
      direccio: 'For play when you brake or steering that feels stiff. We adjust the headset, swap the stem if your position is off and fit new bar tape.',
      seient: 'For knees, back or hands that hurt after a while. We set saddle height, setback and reach so the bike fits you.',
      quadre: 'For a bike nobody has checked in a while, or before a big ride. We go over the whole bike: cleaning, bolts, brakes, gears, wheels and headset.',
    },
    citaPeca: 'Book a slot',
    electriques: {
      titol: 'Electric bikes too',
      text: [
        'An e-bike is heavier and pushes harder, so it goes through pads, chains and tyres sooner. It gets the same servicing as any other bike, and it is worth doing more often.',
        'If the problem is the motor, the battery or the display, call before you come and tell us the motor brand and the error code you see. We will tell you whether we can sort it out here.',
      ],
      trucar: 'Call +34 {telefon}',
    },
    com: {
      titol: 'How it works',
      passos: [
        { titol: 'Book a slot', text: 'Online from this page, or by phone. Tell us which bike it is and what is wrong.' },
        { titol: 'Bring it in', text: 'We look at it with you and tell you what it needs, the quote and when it will be ready*.' },
        { titol: 'Pick it up', text: 'We message you on WhatsApp when it is ready*. If you would rather wait, there is a coffee corner.' },
      ],
    },
    preguntesTitol: 'Workshop questions',
    preguntes: [
      { pregunta: 'How do I book the workshop?', resposta: 'Online, with the “Book a slot” button on this page: choose the bike, the service and the time. You can also call +34 972 66 29 51.' },
      { pregunta: 'Do you repair electric bikes?', resposta: 'Yes. We service e-bike wheels, brakes, drivetrain and headset. If the fault is in the motor or the battery, call first with the brand and the error code.' },
      { pregunta: 'How much does a bike repair cost?', resposta: 'It depends on what needs replacing. The list of services on this page has the prices the shop has published; for anything else, we tell you once we have seen the bike.', sensePreus: 'It depends on what needs replacing. Call +34 972 66 29 51 or bring it in, and we will tell you once we have seen the bike.' },
      { pregunta: 'How long do you keep the bike?', resposta: 'We give you a time when you bring it in, depending on the work and the parts, and message you on WhatsApp when it is ready*.' },
      { pregunta: 'Where is the workshop and when is it open?', resposta: 'At the shop, Carrer de l’Empordà 29, Sant Antoni de Calonge, between Palamós and Platja d’Aro. Open Monday to Saturday, 9:00–13:00 and 16:00–20:00.' },
    ],
    nota: '* To be confirmed by the shop.',
  },
  fr: {
    metaTitol: 'Atelier vélo à Sant Antoni de Calonge · Tecnibike',
    metaDescripcio: 'Réparation et entretien de vélos de route, VTT, gravel et électriques, près de Palamós et Platja d’Aro. Voyez les services et prenez rendez-vous en ligne.',
    titol: 'Atelier vélo à Sant Antoni de Calonge',
    intro: 'Plus de 15 ans à réparer des vélos de route, des VTT et des vélos électriques, à 2 km de Palamós et à environ 5,5 km de Platja d’Aro. Dites-nous ce qu’a le vôtre et prenez rendez-vous.',
    serveis: 'Les services de l’atelier',
    serveisIntro: 'Les prix sont ceux fixés par le magasin.',
    peces: {
      rodes: 'En cas de crevaison, de roue voilée ou pour passer au tubeless. Nous réparons, dévoilons la roue et vérifions le pneu, d’où vient souvent le problème.',
      frens: 'Si le levier s’enfonce, si ça grince ou si ça freine moins qu’avant. Nous changeons les plaquettes, purgeons le circuit et recentrons le disque.',
      transmissio: 'Si la chaîne saute, fait du bruit ou si une vitesse ne passe pas. Nous mesurons l’usure de la chaîne et de la cassette, réglons les vitesses et vous disons ce qui tiendra ou non.',
      direccio: 'Si vous sentez du jeu au freinage ou si le guidon est dur. Nous réglons la direction, changeons la potence si la position ne convient pas et posons une guidoline neuve.',
      seient: 'Si les genoux, le dos ou les mains font mal au bout d’un moment. Nous réglons la hauteur, le recul et l’allonge pour que le vélo s’adapte à vous.',
      quadre: 'Si personne ne l’a regardé depuis longtemps ou avant une grande sortie. Nous revoyons tout le vélo : nettoyage, serrages, freins, vitesses, roues et direction.',
    },
    citaPeca: 'Prendre rendez-vous',
    electriques: {
      titol: 'Les vélos électriques aussi',
      text: [
        'Un vélo électrique est plus lourd et pousse plus fort : il use donc plus vite les plaquettes, la chaîne et les pneus. Il reçoit le même entretien que tout autre vélo, et mieux vaut le faire plus souvent.',
        'Si le problème vient du moteur, de la batterie ou de l’écran, appelez avant de venir et donnez-nous la marque du moteur et le code d’erreur affiché. Nous vous dirons si nous pouvons le résoudre ici.',
      ],
      trucar: 'Appelez le +34 {telefon}',
    },
    com: {
      titol: 'Comment ça se passe',
      passos: [
        { titol: 'Prenez rendez-vous', text: 'En ligne, depuis cette page, ou par téléphone. Dites-nous quel vélo c’est et ce qu’il a.' },
        { titol: 'Apportez-le', text: 'Nous le regardons avec vous et vous disons ce qu’il lui faut, le devis et quand il sera prêt*.' },
        { titol: 'Récupérez-le', text: 'Nous vous prévenons sur WhatsApp quand il est prêt*. Si vous attendez sur place, il y a un coin café.' },
      ],
    },
    preguntesTitol: 'Questions sur l’atelier',
    preguntes: [
      { pregunta: 'Comment prendre rendez-vous à l’atelier ?', resposta: 'En ligne, avec le bouton « Prendre rendez-vous » de cette page : vous choisissez le vélo, le service et l’heure. Vous pouvez aussi appeler le +34 972 66 29 51.' },
      { pregunta: 'Réparez-vous les vélos électriques ?', resposta: 'Oui. Nous entretenons les roues, les freins, la transmission et la direction des vélos électriques. Si la panne vient du moteur ou de la batterie, appelez d’abord avec la marque et le code d’erreur.' },
      { pregunta: 'Combien coûte une réparation ?', resposta: 'Cela dépend de ce qu’il faut changer. La liste des services de cette page donne les prix publiés par le magasin ; pour le reste, nous vous le disons en voyant le vélo.', sensePreus: 'Cela dépend de ce qu’il faut changer. Appelez le +34 972 66 29 51 ou apportez-le : nous vous le dirons en voyant le vélo.' },
      { pregunta: 'Combien de temps gardez-vous le vélo ?', resposta: 'Nous vous donnons le délai au dépôt, selon le travail et les pièces, et vous prévenons sur WhatsApp quand il est prêt*.' },
      { pregunta: 'Où est l’atelier et quels sont les horaires ?', resposta: 'Au magasin, Carrer de l’Empordà 29, Sant Antoni de Calonge, entre Palamós et Platja d’Aro. Ouvert du lundi au samedi, de 9 h à 13 h et de 16 h à 20 h.' },
    ],
    nota: '* À confirmer par le magasin.',
  },
};

/** Les preguntes de la pàgina: si no hi ha cap preu a la vista, cap resposta no en promet. */
export function preguntesTaller(locale: Locale, ambPreus: boolean): { pregunta: string; resposta: string }[] {
  return PAGINA_TALLER[locale].preguntes.map(({ pregunta, resposta, sensePreus }) => ({ pregunta, resposta: ambPreus ? resposta : (sensePreus ?? resposta) }));
}
