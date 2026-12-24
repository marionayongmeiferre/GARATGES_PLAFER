// Comprobación a mano: node src/lib/distancia.test.mjs
import assert from "node:assert/strict";
import { distanciaKm } from "./distancia.js";

const mallorca = { lat: 41.3908, lon: 2.1574 };
const abanto = { lat: 41.3737, lon: 2.1429 };

assert.equal(distanciaKm(mallorca, mallorca), 0);
// Entre los dos parkings hay unos 2,2 km en línea recta.
assert.ok(Math.abs(distanciaKm(mallorca, abanto) - 2.2) < 0.4, "parking a parking");
// Barcelona–Madrid son unos 505 km.
assert.ok(
  Math.abs(distanciaKm({ lat: 41.3874, lon: 2.1686 }, { lat: 40.4168, lon: -3.7038 }) - 505) < 15,
  "Barcelona–Madrid",
);
console.log("distancia.js ok");
