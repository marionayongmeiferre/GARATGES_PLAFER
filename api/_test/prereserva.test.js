// Prueba la función entera con un Supabase de mentira: no sale nada a internet.
import { test, beforeEach } from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";

process.env.SUPABASE_URL = "http://supabase.prueba";
process.env.SUPABASE_SERVICE_ROLE_KEY = "clave-de-prueba";
delete process.env.RESEND_API_KEY; // sin clave no se envía ningún correo
delete process.env.CORREO_PLAFER;

let filas, fallaElRecuento;
globalThis.fetch = async (url, { method, body }) => {
  assert.ok(String(url).startsWith("http://supabase.prueba/"), `llamada inesperada: ${url}`);
  if (method === "HEAD") {
    if (fallaElRecuento) return new Response(null, { status: 500 });
    const q = new URL(url).searchParams;
    assert.match(q.get("created_at"), /^gte\./); // solo cuenta la última hora
    const n = filas.filter((f) => `eq.${f.ip_hash}` === q.get("ip_hash")).length;
    return new Response(null, { status: 200, headers: { "content-range": `*/${n}` } });
  }
  filas.push(JSON.parse(body));
  return Response.json(filas.at(-1), { status: 201 });
};

const { default: handler } = await import("../prereserva.js");

const BUENA = {
  garaje: "Prueba", entrada: "2027-01-10", salida: "2027-01-12", matricula: "1234abc",
  nombre: "Ana", telefono: "600000000", email: "ana@example.com", web: "",
};

async function pedir(cambios = {}, ip = "203.0.113.7") {
  const res = {
    setHeader() {},
    status(c) { this.codigo = c; return this; },
    json(c) { this.cuerpo = c; return this; },
  };
  await handler({ method: "POST", headers: { "x-forwarded-for": ip, host: "x" }, body: { ...BUENA, ...cambios } }, res);
  return res;
}

beforeEach(() => { filas = []; fallaElRecuento = false; });

test("una solicitud normal se guarda", async () => {
  const res = await pedir();
  assert.equal(res.codigo, 200);
  assert.equal(res.cuerpo.referencia, filas[0].referencia);
});

test("el cebo relleno se rechaza y no guarda nada", async () => {
  assert.equal((await pedir({ web: "http://spam" })).codigo, 400);
  assert.equal(filas.length, 0);
});

test("la sexta desde la misma conexión se frena, otra conexión no", async () => {
  for (let i = 0; i < 5; i++) assert.equal((await pedir()).codigo, 200);
  assert.equal((await pedir()).codigo, 429);
  assert.equal(filas.length, 5);
  assert.equal((await pedir({}, "203.0.113.8")).codigo, 200);
});

test("si falla el recuento, se deja pasar", async () => {
  fallaElRecuento = true;
  assert.equal((await pedir()).codigo, 200);
});

test("la huella no se puede sacar solo con la IP", async () => {
  await pedir();
  const sinClave = createHash("sha256").update("203.0.113.7").digest("hex").slice(0, 16);
  assert.match(filas[0].ip_hash, /^[0-9a-f]{16}$/);
  assert.notEqual(filas[0].ip_hash, sinClave);
});
