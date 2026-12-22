// Fitxer GPX 1.1 d'una ruta, per seguir-la amb el ciclocomputador, el rellotge o el mòbil. El traçat surt
// d'OpenStreetMap (llicència ODbL), i per això el fitxer en porta l'atribució a dins.

type Punt = readonly [number, number, number];

const xml = (text: string) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function gpx({ nom, descripcio, url, punts }: { nom: string; descripcio: string; url: string; punts: readonly Punt[] }): string {
  const traçat = punts.map(([lon, lat, alt]) => `      <trkpt lat="${lat}" lon="${lon}"><ele>${alt}</ele></trkpt>`).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<gpx version="1.1" creator="Tecnibike Costa Brava" xmlns="http://www.topografix.com/GPX/1/1" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:schemaLocation="http://www.topografix.com/GPX/1/1 http://www.topografix.com/GPX/1/1/gpx.xsd">
  <metadata>
    <name>${xml(nom)}</name>
    <desc>${xml(descripcio)}</desc>
    <copyright author="OpenStreetMap contributors"><license>https://www.openstreetmap.org/copyright</license></copyright>
    <link href="${xml(url)}"><text>Tecnibike Costa Brava</text></link>
  </metadata>
  <trk>
    <name>${xml(nom)}</name>
    <type>cycling</type>
    <trkseg>
${traçat}
    </trkseg>
  </trk>
</gpx>
`;
}
