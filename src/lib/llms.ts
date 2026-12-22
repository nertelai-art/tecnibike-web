import { CATEGORIES_EQUIPAMENT } from '@/content/equipament';
import { FITXES_LLOGUER, tipusLloguer } from '@/content/fitxes-lloguer';
import type { BiciLloguer } from '@/lib/plataforma/esquema';
import { CORREU, MAPS, TELEFON_VISIBLE } from './contacte';
import { formatEuros, preuMinimPerDia } from './preus';
import { adreca } from './seo';

/**
 * El resum de la web per als assistents d'IA (/llms.txt), en anglès. Els preus surten de la plataforma. Les
 * condicions que el client encara no ha confirmat (fiança, cancel·lació, entrega a l'hotel) no hi són.
 */
export function llms(flota: readonly BiciLloguer[]): string {
  const lloguer = flota.map(
    (b) =>
      `- [${b.nom}](${adreca('en', `/lloguer/${b.id}`)}): ${FITXES_LLOGUER[tipusLloguer(b)].nom.en.toLowerCase()}, ${formatEuros(b.tarifa.dia, 'en')} for one day, from ${formatEuros(preuMinimPerDia(b.tarifa), 'en')} a day on longer rentals. Sizes: ${b.talles.join(', ')}.`,
  );
  return `# Tecnibike Costa Brava

> Bike rental, workshop and bike shop in Sant Antoni de Calonge (Girona, Spain), on the Costa Brava, between Palamós and Platja d'Aro. Road, gravel, mountain, city and electric bikes, booked online.

- Address: Carrer de l'Empordà, 29, 17252 Sant Antoni de Calonge (Girona), Spain ([map](${MAPS}))
- Phone: +34 ${TELEFON_VISIBLE}
- Email: ${CORREU}
- Opening hours: Monday to Saturday, 9:00-13:00 and 16:00-20:00. Closed on Sundays.
- Website languages: Catalan (${adreca('ca')}), Spanish (${adreca('es')}), English (${adreca('en')}), French (${adreca('fr')})

## Bike rental

${lloguer.join('\n')}

## Workshop

- [Workshop](${adreca('en')}#taller): repairs and servicing for road, mountain and electric bikes, by appointment online or by phone.

## Shop

- [Bikes for sale](${adreca('en', '/venda')})
${CATEGORIES_EQUIPAMENT.map((c) => `- [Guide: ${{ cascs: 'helmets', ulleres: 'eyewear', roba: 'clothing', sabates: 'shoes', nutricio: 'nutrition', accessoris: 'accessories' }[c]}](${adreca('en', `/botiga/${c}`)})`).join('\n')}

## Routes

- [Three routes from the shop](${adreca('en')}#rutes): Romanyà (road), Fitor (gravel) and Puig d'Arques (mountain), with map, distance and elevation.
`;
}
