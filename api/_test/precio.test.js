// Prueba de cómo se lee el precio que teclea Plafer.
// Ejecutar con:  npm test
import test from "node:test";
import assert from "node:assert/strict";
import { aNumero } from "../decidir.js";

test("precios que valen", () => {
  assert.equal(aNumero("99,23"), 99.23);          // lo normal
  assert.equal(aNumero("1.234,56"), 1234.56);     // con punto de millar
  assert.equal(aNumero("1.234"), 1234);           // millar sin decimales
  assert.equal(aNumero("99.23"), 99.23);          // punto como decimal
  assert.equal(aNumero("1234"), 1234);
  assert.equal(aNumero("27,4"), 27.4);            // un solo decimal
  assert.equal(aNumero(" 99,23 € "), 99.23);      // con espacios y símbolo
  assert.equal(aNumero("99.999,99"), 99999.99);   // el máximo que admite la tabla
});

test("precios que no valen", () => {
  for (const malo of ["", "   ", "abc", "-5", "1e5", "99,235", "99,", ",50", "100000", null, undefined]) {
    assert.equal(aNumero(malo), null, `debería rechazar ${JSON.stringify(malo)}`);
  }
});
