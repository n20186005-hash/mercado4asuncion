import { mapQuery, nearbyHref, places } from './nearby';

export const centroWalkPath = '/alrededores/ruta-centro-costanera';

export const centroWalkStops = [
  { slug: 'casa-independencia', duration: '35–45 min', transfer: '5–10 min', text: 'Empezá en 14 de Mayo y Presidente Franco. Entrá a la casa y dejá unos minutos para el Callejón Histórico antes de salir hacia la calle Palma.', next: 'Tomá 14 de Mayo hasta Palma y seguí por Palma hasta Chile.' },
  { slug: 'panteon', duration: '20–30 min', transfer: '5–10 min', text: 'Desde Palma y Chile, mirá el pórtico y la cúpula. Si hay una ceremonia o poco tiempo, hacé una parada exterior breve.', next: 'Seguí por Chile en dirección a la bahía hasta avenida República, frente a la Plaza de Armas.' },
  { slug: 'cabildo', duration: '40–55 min', transfer: '15 min', text: 'Cruzá hacia el Centro Cultural de la República y elegí una muestra para recorrer con calma. Desde la Plaza de Armas podés apreciar la fachada y sus arcadas.', next: 'Buscá la bajada peatonal señalizada hacia avenida Costanera José Asunción Flores. Seguí los cruces habilitados hasta el paseo junto al agua.' },
  { slug: 'costanera', duration: '45–60 min', text: 'Terminá en el paseo junto a la bahía. Caminá por la franja peatonal y elegí un punto de retorno antes de alejarte del acceso por el que llegaste.' },
].map((stop) => {
  const place = places.find(({ slug }) => slug === stop.slug);
  if (!place) throw new Error(`Falta la parada ${stop.slug}`);
  return { ...stop, place, href: nearbyHref(place.slug), map: mapQuery(place) };
});
