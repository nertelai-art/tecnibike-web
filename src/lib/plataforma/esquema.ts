import { z } from 'zod';

// Esquema del domini que la web llegeix de la plataforma. Els tipus en deriven: no s'escriuen a
// mà. Quan app.nertel.ai publiqui la seva API per a webs, aquest fitxer s'ha de generar o
// validar contra el seu contracte.

/** Import en cèntims d'euro, sempre enter. */
const centims = z.number().int().nonnegative();

export const categoriaLloguer = z.enum(['muntanya', 'carretera', 'gravel', 'passeig']);

export const tarifa = z.object({
  dia: centims,
  migDia: centims.optional(),
  de2a6: centims.optional(),
  mesDe6: centims.optional(),
});

export const biciLloguer = z.object({
  id: z.string(),
  nom: z.string(),
  categoria: categoriaLloguer,
  electrica: z.boolean(),
  imatge: z.string(),
  talles: z.array(z.string()).min(1),
  tarifa,
  /** Model concret de la flota. Mentre el client no ens el doni, és inventat. */
  model: z.object({ valor: z.string(), ficticia: z.boolean() }),
  /** El text de la botiga, si n'hi ha posat (un de sol, en l'idioma en què l'hagi escrit). */
  descripcio: z.string().optional(),
});

/** Peça de la bici de l'escena d'anatomia a la qual pertany un servei. */
export const peca = z.enum(['transmissio', 'frens', 'rodes', 'direccio', 'seient', 'quadre']);

/** El preu d'un servei del taller per peça, del catàleg de la plataforma (o de mostra, a les proves). */
export const serveiTaller = z.object({
  id: z.string(),
  peca,
  /** Nul si és a consultar o la botiga no el vol dir. */
  preu: centims.nullable(),
  /** Preu tancat, «des de» o a consultar, com l'ha posat la botiga. */
  preuBase: z.enum(['exacte', 'desDe', 'consultar']),
  ficticia: z.boolean(),
});

/** Producte de la botiga (accessori o recanvi) que millora una peça de la bici. */
export const producte = z.object({
  id: z.string(),
  peca,
  marca: z.string(),
  nom: z.string(),
  preu: centims,
  ficticia: z.boolean(),
});

/** Categoria de la botiga d'equipament (casc, roba, nutrició…). */
export const categoriaEquipament = z.enum(['cascs', 'ulleres', 'roba', 'sabates', 'nutricio', 'accessoris']);

/** Article de la botiga d'equipament: el que es vendrà en línia quan la plataforma ho permeti. */
export const article = z.object({
  id: z.string(),
  categoria: categoriaEquipament,
  marca: z.string(),
  nom: z.string(),
  /** Nul si el preu és a consultar. */
  preu: centims.nullable(),
  /** Preu tancat, «des de» o a consultar, com l'ha posat la botiga. Sense, tancat. */
  preuBase: z.enum(['exacte', 'desDe', 'consultar']).optional(),
  descripcio: z.string().optional(),
  imatge: z.string().optional(),
  ficticia: z.boolean(),
});

/** Una variant d'una bici en venda (la talla, el color), amb el seu preu si no és el de la bici. */
export const varianteVenda = z.object({
  nom: z.string(),
  preu: centims.nullable(),
  /** Quantes n'hi ha d'aquesta talla. Nul: la botiga no en porta el compte (no vol dir que no n'hi hagi). */
  estoc: z.number().int().nonnegative().nullable(),
});

/**
 * Una bici en venda: un producte de venda del catàleg de la plataforma, de la categoria de bicis. No
 * té res a veure amb la flota de lloguer.
 */
export const biciVenda = z.object({
  /** L'adreça llegible: `orbea-oiz-m30`. */
  id: z.string(),
  nom: z.string(),
  marca: z.string(),
  /** Nul si és a consultar. */
  preu: centims.nullable(),
  preuBase: z.enum(['exacte', 'desDe', 'consultar']),
  ivaInclos: z.boolean(),
  descripcio: z.string().optional(),
  /** La foto principal. */
  imatge: z.string().optional(),
  /** Totes les fotos, la principal la primera. Buida si la plataforma no en dona la llista. */
  imatges: z.array(z.string()),
  /** Si es pot comprar: hi és, no n'hi ha, o per encàrrec. Sense, la plataforma no ho diu. */
  disponibilitat: z.enum(['disponible', 'esgotada', 'perEncarrec']).optional(),
  /** Quantes n'hi ha (la suma de les talles). Nul: no se'n porta el compte. */
  estoc: z.number().int().nonnegative().nullable(),
  /** Com en diu la botiga, de les variants: «Talles», «Colors». */
  nomVariants: z.string().optional(),
  variants: z.array(varianteVenda),
  /** La fitxa tècnica: els camps del catàleg (quadre, grup, any…), com els ha escrit la botiga. */
  fitxa: z.array(z.object({ camp: z.string(), valor: z.union([z.string(), z.boolean()]) })),
  ficticia: z.boolean(),
});

export const ressenya = z.object({
  autor: z.string(),
  estrelles: z.number().int().min(1).max(5),
  text: z.string(),
  quan: z.string(),
});

export const valoracio = z.object({
  mitjana: z.number(),
  total: z.number().int(),
  font: z.literal('google'),
});

// ── Horari de la botiga ─────────────────────────────────────────────────────────────────────

const data = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);
const hora = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/);

export const blocHorari = z.object({ obre: hora, tanca: hora });
/** Blocs d'obertura de cada dia de la setmana: índex 0 diumenge … 6 dissabte. */
const setmana = z.array(z.array(blocHorari)).length(7);

export const horariBotiga = z.object({
  setmana,
  /** Temporades amb un altre horari (estiu, Setmana Santa…), dates incloses. */
  periodes: z.array(z.object({ des: data, fins: data, setmana })),
  /** Dies que la botiga tanca encara que li toqui obrir (festius, vacances). */
  tancats: z.array(z.object({ dia: data, ficticia: z.boolean() })),
  /** Cada quants minuts es pot recollir o tornar una bici. */
  pasMinuts: z.number().int().positive(),
});

// ── Extres del lloguer ──────────────────────────────────────────────────────────────────────

/** Una variant d'un extra (la talla d'un casc): el nom que es tria i les unitats, si se'n porta el compte. */
export const varianteExtra = z.object({
  nom: z.string().trim().min(1).max(40),
  estoc: z.number().int().nonnegative().nullable(),
});

/**
 * Pedals, casc, cadenat… Els pedals són un grup obligatori (se'n tria un per bici); la resta,
 * opcionals.
 */
export const extra = z.object({
  id: z.string(),
  grup: z.enum(['pedals', 'extres']),
  /** El nom que hi ha posat la botiga. Sense, el nom surt dels missatges de la web per l'`id`. */
  nom: z.string().optional(),
  /** Si el nom de la botiga és d'un extra que la web té traduït, la seva clau (`reserva.extresNoms`). */
  clau: z.string().optional(),
  /** El grup d'opcions de la plataforma: dels extres d'un mateix grup se'n pot triar un com a molt. */
  grupId: z.string().optional(),
  /** El nom del grup a la plataforma («Pedals», «Accessoris»): el formulari els agrupa per aquest nom. */
  grupNom: z.string().optional(),
  /** Si el nom del grup és un dels que la web té traduïts, la seva clau (`reserva.grupsNoms`). */
  grupClau: z.string().optional(),
  imatge: z.string().optional(),
  preu: centims,
  cobrament: z.enum(['perReserva', 'perDia']),
  /**
   * Unitats que té la botiga; `null` si no se'n porta el compte o no se sap (la plataforma no diu el
   * total). El que queda lliure per a unes dates surt de `disponibilitat`.
   */
  estoc: z.number().int().nonnegative().nullable(),
  /** Si en té (talles d'un casc), cal triar-ne una en afegir l'extra. */
  variants: z.array(varianteExtra).optional(),
  ficticia: z.boolean(),
});

// ── Nutrició esportiva ──────────────────────────────────────────────────────────────────────

/** Quan es pren: abans de sortir, durant la ruta o després, per recuperar. */
export const momentNutricio = z.enum(['abans', 'durant', 'despres']);
export const tipusNutricio = z.enum(['gel', 'barreta', 'beguda', 'pastilles', 'gominoles', 'recuperacio', 'shot']);

/** Un sabor d'un producte, amb les unitats que en queden a la botiga (`null` si no se'n porta el compte). */
export const saborNutricio = z.object({
  id: z.string().min(1).max(40),
  /** El nom que hi ha posat la botiga. Sense, surt dels missatges de la web per l'`id`. */
  nom: z.string().optional(),
  /** Si el nom de la botiga és d'un sabor que la web té traduït, la seva clau (`nutricio.sabors`). */
  clau: z.string().optional(),
  /** La foto d'aquest sabor, si l'envàs canvia. Sense, la del producte. */
  imatge: z.string().optional(),
  /** El preu d'aquest sabor, si no és el del producte. */
  preu: centims.optional(),
  estoc: z.number().int().nonnegative().nullable(),
});

/**
 * Gel, barreta, beguda… de la botiga, que es pot afegir a una reserva de lloguer. És un producte que
 * es ven i es consumeix: l'estoc no torna quan s'acaba el lloguer.
 */
export const producteNutricio = z.object({
  id: z.string(),
  marca: z.string(),
  nom: z.string(),
  tipus: tipusNutricio,
  moments: z.array(momentNutricio).min(1),
  /** El format de venda: «40 g», «sobre de 80 g», «tub de 20 pastilles». */
  format: z.string(),
  carbohidratsG: z.number().nonnegative().optional(),
  cafeinaMg: z.number().nonnegative().optional(),
  /** Valors per unitat que la botiga posa al catàleg (camps `kcal`, `sucres`, `proteines`, `sodi`). */
  kcal: z.number().nonnegative().optional(),
  sucresG: z.number().nonnegative().optional(),
  proteinesG: z.number().nonnegative().optional(),
  sodiMg: z.number().nonnegative().optional(),
  /** Textos de la fitxa, tal com els escriu la botiga (camps `ingredients`, `al·lèrgens`, `ús`). */
  ingredients: z.string().optional(),
  alergens: z.string().optional(),
  modeUs: z.string().optional(),
  /** El text de la botiga. Sense, surt dels missatges de la web per l'`id`. */
  descripcio: z.string().optional(),
  imatge: z.string().optional(),
  /** Preu per unitat. */
  preu: centims,
  sabors: z.array(saborNutricio).min(1),
  ficticia: z.boolean(),
});

/** Una línia de nutrició de la reserva: és de la reserva sencera, no d'una bici. */
export const liniaNutricio = z.object({
  producteId: z.string().min(1),
  sabor: z.string().min(1).max(40),
  quantitat: z.number().int().min(1).max(10),
});

// ── Reserves (el que la web envia) ──────────────────────────────────────────────────────────

const telefon = z.string().trim().regex(/^\+?[\d\s().-]{9,20}$/);

export const durada = z.discriminatedUnion('tipus', [
  z.object({ tipus: z.literal('dies'), dies: z.number().int().min(1).max(30) }),
  z.object({ tipus: z.literal('migDia') }),
]);

export const moment = z.object({ dia: data, hora });

const client = {
  nom: z.string().trim().min(2).max(80),
  telefon,
  correu: z.email(),
  idioma: z.enum(['ca', 'es', 'en', 'fr']),
  privacitat: z.literal(true),
};

/** Qui farà servir la bici: amb l'alçada se suggereix la talla i la bici es prepara a mida. */
export const ciclista = z.object({
  nom: z.string().trim().max(60).optional(),
  alcadaCm: z.number().int().min(100).max(220).optional(),
  /** Alçada del seient (de l'eix del pedaler a dalt del seient), si ja la sap. */
  alcadaSeientCm: z.number().int().min(50).max(100).optional(),
});

/** Una bici de la reserva. Totes comparteixen les dates i la botiga. */
export const biciReserva = z.object({
  biciId: z.string(),
  talla: z.string(),
  /** Id de l'extra del grup «pedals». Res si la botiga no en té cap de configurat. */
  pedals: z.string().min(1).optional(),
  extres: z.array(z.string()).max(8),
  /** La variant triada de cada extra que en té (la talla del casc), per l'id de l'extra. */
  variants: z.record(z.string(), z.string().trim().min(1).max(40)).optional(),
  ciclista,
});

export const reservaLloguer = z.object({
  recollida: moment,
  retorn: moment,
  bicis: z.array(biciReserva).min(1).max(8),
  /** Gels, barretes i begudes per a la ruta, de la reserva sencera. */
  nutricio: z.array(liniaNutricio).max(20).optional(),
  comentaris: z.string().trim().max(500).optional(),
  ...client,
});

/** Una hora d'arribada al taller. `places`: les que queden, o nul si la plataforma només diu que és lliure. */
export const franjaTaller = z.object({ inici: hora, places: z.number().int().nonnegative().nullable() });

export const citaTaller = z.object({
  tipusBici: z.enum(['carretera', 'muntanya', 'gravel', 'electrica', 'urbana']),
  serveis: z.array(peca).min(1),
  nota: z.string().trim().max(500).optional(),
  dia: data,
  hora,
  ...client,
});

/** Algú que vol que la botiga li truqui per una bici en venda (el formulari de la fitxa). */
export const contacteVenda = z.object({
  biciId: z.string().min(1),
  /** La talla o l'opció que li interessa, si la bici en té. */
  variant: z.string().trim().min(1).max(60).optional(),
  missatge: z.string().trim().max(1000),
  nom: client.nom,
  telefon: client.telefon,
  /** Opcional: amb el telèfon n'hi ha prou perquè l'equip truqui. */
  correu: z.email().optional(),
  idioma: client.idioma,
  privacitat: client.privacitat,
});

export const confirmacio = z.object({
  codi: z.string(),
  totalCentims: z.number().int().optional(),
  /** Una reserva de lloguer pot quedar pendent que la botiga la confirmi. */
  estat: z.enum(['pendent', 'confirmada']).optional(),
});

// ── Pagament i participants (preparats, apagats fins que la plataforma ho permeti) ─────────────

/** Les que es paguen en línia, per la passarel·la. */
export const modalitatEnLinia = z.enum(['senyal', 'total']);
/** «botiga»: reservar ara i pagar-ho tot en recollir la bici, si la botiga ho deixa (`payment.payAtShop`). */
export const modalitatPagament = z.enum([...modalitatEnLinia.options, 'botiga']);

export const configuracioReserves = z.object({
  pagament: z.object({
    actiu: z.boolean(),
    /** Senyal (un percentatge ara i la resta a la botiga), tot per avançat o, si la botiga ho deixa, tot a la botiga. */
    modalitats: z.array(modalitatPagament).min(1),
    senyalPercent: z.number().int().min(1).max(100),
  }),
  /** Dades de cada ciclista i signatura del contracte abans de recollir. */
  participants: z.object({ actiu: z.boolean() }),
  /** Afegir nutrició a la reserva: només quan la plataforma en porta l'estoc. */
  nutricio: z.object({ actiu: z.boolean() }),
  /** Quant temps es guarden les bicis mentre es paga. */
  retencioMinuts: z.number().int().positive(),
  /** Amb quanta antelació, com a mínim, s'ha de reservar: abans d'això no s'ofereix cap hora. */
  antelacioMinuts: z.number().int().min(0),
});

/** Bicis i extres guardats mentre el client paga. Si caduca, tornen a estar lliures. */
export const retencio = z.object({
  id: z.string(),
  caducaA: z.iso.datetime(),
  totalCentims: centims,
});

export const participant = z.object({
  nom: z.string().trim().min(2).max(80),
  document: z.string().trim().min(5).max(20),
  /** Signatura feta amb el dit o el ratolí, en PNG. */
  signatura: z.string().max(300_000).regex(/^data:image\/png;base64,[A-Za-z0-9+/=]+$/),
});

export const participantsReserva = z.object({
  codi: z.string(),
  participants: z.array(participant).min(1).max(8),
  condicions: z.literal(true),
});

export type BlocHorari = z.infer<typeof blocHorari>;
export type HorariBotiga = z.infer<typeof horariBotiga>;
export type Extra = z.infer<typeof extra>;
export type VarianteExtra = z.infer<typeof varianteExtra>;
export type MomentNutricio = z.infer<typeof momentNutricio>;
export type TipusNutricio = z.infer<typeof tipusNutricio>;
export type SaborNutricio = z.infer<typeof saborNutricio>;
export type ProducteNutricio = z.infer<typeof producteNutricio>;
export type LiniaNutricio = z.infer<typeof liniaNutricio>;
export type Moment = z.infer<typeof moment>;
export type Ciclista = z.infer<typeof ciclista>;
export type BiciReserva = z.infer<typeof biciReserva>;
export type ConfiguracioReserves = z.infer<typeof configuracioReserves>;
export type ModalitatPagament = z.infer<typeof modalitatPagament>;
export type ModalitatEnLinia = z.infer<typeof modalitatEnLinia>;
export type Retencio = z.infer<typeof retencio>;
export type Participant = z.infer<typeof participant>;
export type ParticipantsReserva = z.infer<typeof participantsReserva>;

export type Durada = z.infer<typeof durada>;
export type ReservaLloguer = z.infer<typeof reservaLloguer>;
export type FranjaTaller = z.infer<typeof franjaTaller>;
export type CitaTaller = z.infer<typeof citaTaller>;
export type ContacteVenda = z.infer<typeof contacteVenda>;
export type Confirmacio = z.infer<typeof confirmacio>;

export type CategoriaLloguer = z.infer<typeof categoriaLloguer>;
export type Tarifa = z.infer<typeof tarifa>;
export type BiciLloguer = z.infer<typeof biciLloguer>;
export type Peca = z.infer<typeof peca>;
export type ServeiTaller = z.infer<typeof serveiTaller>;
export type Ressenya = z.infer<typeof ressenya>;
export type Producte = z.infer<typeof producte>;
export type CategoriaEquipament = z.infer<typeof categoriaEquipament>;
export type Article = z.infer<typeof article>;
export type BiciVenda = z.infer<typeof biciVenda>;
export type Valoracio = z.infer<typeof valoracio>;
