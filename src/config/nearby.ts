import entries from '../data/alrededores.tsv?raw';
import visitNotes from '../data/alrededores-visita.tsv?raw';
import visitPlan from '../data/alrededores-plan.tsv?raw';
import accessNotes from '../data/alrededores-acceso.tsv?raw';
import photos from '../data/alrededores-fotos.json';
import opinions from '../data/alrededores-opiniones.json';
import mapListings from '../data/alrededores-mapas.json';

export const nearbySource = 'https://www.asuncion.gov.py/turismo-en-asuncion';

const photoSources: Record<string, string> = photos;
type ReviewSource = {
  rating: number;
  count: number;
  source: string;
  checkedAt: string;
};

const reviewSources: Record<string, ReviewSource | undefined> = opinions;
const maps: Record<string, { placeId: string } | undefined> = mapListings;

const editorial = new Map(visitNotes.trim().split(/\r?\n/).map((row) => {
  const [slug, history, detail, finish, question, answer] = row.split('|');
  return [slug, { history, detail, finish, question, answer }] as const;
}));

const managementByPlace: Record<string, { body: string; source: string }> = {
  'loma-san-jeronimo': {
    body: 'La Dirección de Servicios Urbanos de la Municipalidad de Asunción realiza tareas de limpieza y mantenimiento en espacios públicos del barrio.',
    source: 'https://www.asuncion.gov.py/servicios-urbanos/mas-de-60-operarios-de-servicios-urbanos-participaron-de-un-mega-operativo-de-limpieza-en-el-noroeste-de-asuncion',
  },
  'cine-canisa': {
    body: 'La Municipalidad de Asunción apoyó la recuperación del cine. La etapa de revitalización de 2024 fue coordinada por el cineasta Joaquín Pedretti junto a miembros de la familia Cañisá.',
    source: 'https://www.pausa.com.py/cultura/la-vuelta-del-cine-canisa/8996/',
  },
  panteon: {
    body: 'El decreto de protección patrimonial de 2018 creó una comisión interinstitucional con participación de la Secretaría Nacional de Cultura y el Ministerio de Defensa Nacional, entre otros organismos.',
    source: 'https://cultura.gov.py/2018/08/ejecutivo-declara-patrimonio-historico-nacional-al-panteon-de-los-heroes-y-oratorio-de-la-asuncion-y-crea-comision/',
  },
};

const mapNames: Record<string, string> = {
  'bellas-artes': 'Museo Nacional de Bellas Artes, Eligio Ayala 1345',
  'casa-independencia': 'Museo Casa de la Independencia, 14 de Mayo y Presidente Franco',
  'estacion-central': 'Estación Central del Ferrocarril Carlos Antonio López, Plaza Uruguaya',
  'escalinata-antequera': 'Escalinata de Antequera, Antequera y Fulgencio R. Moreno',
  'costanera': 'Costanera de Asunción, Avenida José Asunción Flores',
  'cine-canisa': 'Cine Cañisá, Teniente Mendoza y Vía Férrea, Trinidad',
  'museo-cana': 'Centro Histórico Aristócrata CAPASA, Museo de la Caña Paraguaya',
  'museo-memorias': 'Museo de las Memorias, Chile 1066',
  'iglesia-trinidad': 'Iglesia de la Santísima Trinidad, Santísimo Sacramento, barrio Trinidad',
};

const plans = new Map(visitPlan.trim().split(/\r?\n/).map((row) => {
  const [slug, tagline, advice, courtesy, question, answer, experience] = row.split('|');
  return [slug, { tagline, advice, courtesy, question, answer, experience }] as const;
}));

const admissions = new Map(accessNotes.trim().split(/\r?\n/).map((row) => {
  const [slug, hours, admission, source] = row.split('|');
  return [slug, { hours, admission, source }] as const;
}));

export const stayByArea: Record<string, string> = {
  'Centro Histórico': 'Buscá alojamiento cerca del corredor de Palma si organizás varias paradas a pie. Si volvés desde la Costanera, reservá un traslado o dejá margen para la subida hacia el centro.',
  'Bahía y puerto': 'Para combinar la ribera con los museos, usá el Centro Histórico como base. Elegí el traslado de vuelta desde la avenida o el acceso público donde termine tu paseo.',
  'Pettirossi y alrededores': 'Elegí el Centro Histórico si vas a combinar varios museos y la Costanera; para una primera parada temprano en el Mercado 4, priorizá la llegada a Pettirossi y planificá aparte el traslado al museo.',
  'Parques y barrios': 'Elegí la base según tu recorrido. El Centro Histórico sirve si esta visita acompaña un paseo por el casco antiguo; quedarte cerca del barrio te conviene si tenés un evento o varias paradas en la misma zona.',
  'Gran Asunción': 'Si tu plan se concentra en Luque, elegí alojamiento cerca de ese itinerario. Si combinás con museos del Centro Histórico, quedate en Asunción y organizá la ida y vuelta al parque en vehículo.',
};

export const places = entries.trim().split(/\r?\n/).map((row) => {
  const [slug, name, area, address, kind, manager, source, summary, visit, photoTip, duration, transport] = row.split('|');
  const photoSource = photoSources[slug];
  const notes = editorial.get(slug);
  const plan = plans.get(slug);
  const access = admissions.get(slug);
  if (!notes || !plan || !access) throw new Error(`Falta la guía de visita de ${slug}`);
  const management = managementByPlace[slug] ?? { body: `Gestión del lugar · ${manager.trim()}.`, source };
  return {
    slug, name, area, address, kind, manager: manager.trim(), source, summary,
    route: [transport, visit, notes.finish],
    notes, management,
    photoTip, duration, transport,
    photoSource,
    photo: photoSource ? `/images/alrededores/${slug}.jpg` : undefined,
    review: reviewSources[slug],
    mapPlaceId: maps[slug]?.placeId,
    plan, access,
  };
});

export const groups = [...new Set(places.map((place) => place.area))];

export const nearbyHref = (slug: string) => `/alrededores/${slug}`;

export function mapQuery(place: (typeof places)[number]) {
  // Pin the Asunción cemetery by coordinates because its name returns an inconsistent Maps address.
  if (place.slug === 'recoleta') return '-25.2927,-57.5894';
  const locality = place.area === 'Gran Asunción' ? 'Luque' : 'Asunción';
  return `${mapNames[place.slug] ?? place.name}, ${locality}, Paraguay`;
}
