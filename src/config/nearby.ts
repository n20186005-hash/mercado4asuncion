import entries from '../data/alrededores.tsv?raw';
import visitNotes from '../data/alrededores-visita.tsv?raw';
import photos from '../data/alrededores-fotos.json';
import opinions from '../data/alrededores-opiniones.json';

export const nearbySource = 'https://www.asuncion.gov.py/turismo-en-asuncion';

const photoSources: Record<string, string> = photos;
const reviewSources: Record<string, { rating: number; count: number; source: string }> = opinions;
export const opinionsConsulted = '8 de diciembre de 2026';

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

const accessByPlace: Record<string, string> = {
  'bellas-artes': 'La Secretaría Nacional de Cultura publica de martes a viernes de 9:00 a 19:00 y los sábados de 9:00 a 20:00. Entrada gratuita.',
  'museo-caballero': 'La Secretaría Nacional de Cultura publica de martes a viernes de 8:00 a 14:00 y los sábados de 9:00 a 17:00. Entrada gratuita.',
  'museo-barro': 'De martes a sábado de 14:00 a 20:00. Entrada de 50.000 guaraníes de martes a jueves; viernes y sábados, acceso gratuito. El Gabinete del Cabichuí requiere cita.',
  'arte-sacro': 'Visit Paraguay indica viernes y sábados de 9:00 a 18:00. Consultá la tarifa con el museo al (021) 497 781.',
  'casa-independencia': 'Entrada libre. La Secretaría Nacional de Cultura publica de lunes a viernes de 7:30 a 16:30 y sábados de 8:00 a 21:00; revisá su agenda en feriados.',
  'museo-barbero': 'El museo y la biblioteca abren de lunes a viernes de 8:00 a 17:00. Para grupos, agendá al (021) 441 696.',
  'palacio-lopez': 'El recorrido propuesto es por el exterior. Para entrar, consultá las convocatorias de Presidencia.',
  'cine-canisa': 'Parada exterior durante un paseo por el barrio Trinidad.',
  'costanera': 'Paseo en el espacio público junto a la bahía.',
  'loma-san-jeronimo': 'Paseo por calles públicas. Consultá por separado los horarios de los comercios.',
  'teatro-municipal': 'Consultá la cartelera para ver la hora, el precio y la modalidad de reserva de cada función.',
  'defensores-del-chaco': 'Para un partido, consultá horario, precio, sector y puerta en el anuncio de la organización.',
};

const accessSources: Record<string, string> = {
  'arte-sacro': 'https://visitparaguay.travel/places/museo-de-arte-sacro',
  'museo-barro': 'https://www.museodelbarro.org/contacto/como-llegar',
};

export const places = entries.trim().split(/\r?\n/).map((row) => {
  const [slug, name, area, address, kind, manager, source, summary, visit, photoTip, duration, transport] = row.split('|');
  const photoSource = photoSources[slug];
  const notes = editorial.get(slug);
  if (!notes) throw new Error(`Falta la guía de visita de ${slug}`);
  const management = managementByPlace[slug] ?? { body: `Gestión del lugar · ${manager.trim()}.`, source };
  return {
    slug, name, area, address, kind, manager: manager.trim(), source, summary,
    route: [transport, visit, notes.finish],
    notes, management,
    photoTip, duration, transport,
    photoSource,
    photo: photoSource ? `/images/alrededores/${slug}.jpg` : undefined,
    review: reviewSources[slug],
    access: accessByPlace[slug],
    accessSource: accessSources[slug],
  };
});

export const groups = [...new Set(places.map((place) => place.area))];

export const nearbyHref = (slug: string) => `/alrededores/${slug}`;

export function mapQuery(place: (typeof places)[number]) {
  const locality = place.area === 'Gran Asunción' ? 'Luque' : 'Asunción';
  return `${mapNames[place.slug] ?? place.name}, ${locality}, Paraguay`;
}
