import entries from '../data/alrededores.tsv?raw';
import photos from '../data/alrededores-fotos.json';
import opinions from '../data/alrededores-opiniones.json';

export const nearbySource = 'https://www.asuncion.gov.py/turismo-en-asuncion';

const photoSources: Record<string, string> = photos;
const reviewSources: Record<string, { rating: number; count: number; source: string }> = opinions;
export const opinionsConsulted = '8 de diciembre de 2026';

const accessByPlace: Record<string, string> = {
  'casa-independencia': 'Entrada libre. La Secretaría Nacional de Cultura publica de lunes a viernes de 7:30 a 16:30 y sábados de 8:00 a 21:00; revisá su agenda en feriados.',
  'museo-barbero': 'El museo y la biblioteca abren de lunes a viernes de 8:00 a 17:00. Para grupos, agendá al (021) 441 696.',
  'palacio-lopez': 'El recorrido propuesto es por el exterior. Para entrar, consultá las convocatorias de Presidencia.',
  'cine-canisa': 'Parada exterior durante un paseo por el centro.',
  'costanera': 'Paseo en el espacio público junto a la bahía.',
  'loma-san-jeronimo': 'Paseo por calles públicas. Consultá por separado los horarios de los comercios.',
  'teatro-municipal': 'Consultá la cartelera para ver la hora, el precio y la modalidad de reserva de cada función.',
  'defensores-del-chaco': 'Para un partido, consultá horario, precio, sector y puerta en el anuncio de la organización.',
};

export const places = entries.trim().split(/\r?\n/).map((row) => {
  const [slug, name, area, address, kind, manager, source, summary, visit, photoTip, duration, transport] = row.split('|');
  const photoSource = photoSources[slug];
  return {
    slug, name, area, address, kind, manager: manager.trim(), source, summary,
    route: [transport, visit],
    photoTip, duration, transport,
    photoSource,
    photo: photoSource ? `/images/alrededores/${slug}.jpg` : undefined,
    review: reviewSources[slug],
    access: accessByPlace[slug],
  };
});

export const groups = [...new Set(places.map((place) => place.area))];

export const nearbyHref = (slug: string) => `/alrededores/${slug}`;

export function mapQuery(place: (typeof places)[number]) {
  const locality = place.area === 'Gran Asunción' ? 'Luque' : 'Asunción';
  return `${place.name}, ${locality}, Paraguay`;
}
