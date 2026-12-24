// Distancia en línea recta entre dos puntos del globo (fórmula del haversine).
// Solo se usa para saber cuál de los dos parkings pilla más cerca, así que no
// hace falta más precisión: la calle real siempre será algo más larga.
export function distanciaKm(a, b) {
  const R = 6371; // radio de la Tierra en km
  const rad = (g) => (g * Math.PI) / 180;
  const dLat = rad(b.lat - a.lat);
  const dLon = rad(b.lon - a.lon);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}
