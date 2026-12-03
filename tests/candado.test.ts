// TAOS Nube · Planes en Tao Fit (opción (b)): sin suscripción eres Gratis y SÍ guardas (ya no hay «solo lectura");
// registrar tu plan, series, peso y reps nunca se bloquea. Lo Pro (progresión automática, menú semanal y
// recordatorios) se ve en pantalla con el candado, no aquí.
import assert from "node:assert/strict";
import { test } from "node:test";
import { conPlan } from "../lib/candado";
import { METODOS_PRO } from "../lib/planes";

const AHORA = Date.parse("2026-12-03T12:00:00Z");

test("Gratis guarda su perfil, su plan y sus series (nada de Fit se bloquea por no pagar)", async () => {
  const llamadas: string[] = [];
  const repo = {
    async guardarPerfil() { llamadas.push("guardarPerfil"); },
    async crearPlan() { llamadas.push("crearPlan"); },
    async guardarSerie() { llamadas.push("guardarSerie"); },
    async guardarMedida() { llamadas.push("guardarMedida"); },
    async perfil() { return { nombre: "Prueba" }; },
  };
  const r = conPlan(repo, async () => null, () => AHORA);
  assert.equal(await r.plan(), "gratis");
  await r.guardarPerfil();
  await r.crearPlan();
  await r.guardarSerie();
  await r.guardarMedida();
  assert.deepEqual(await r.perfil(), { nombre: "Prueba" });
  assert.deepEqual(llamadas, ["guardarPerfil", "crearPlan", "guardarSerie", "guardarMedida"]);
  assert.deepEqual(METODOS_PRO, {}, "en Fit no hay métodos solo Pro: no se cobra por registrar");
});

test("vencida, pausada o retenida = Gratis; activa = Pro (una consulta por petición)", async () => {
  for (const estado of ["vencida", "pausada", "retenida", "pendiente"] as const)
    assert.equal(await conPlan({}, async () => ({ estado, vence: null }), () => AHORA).plan(), "gratis", estado);
  let consultas = 0;
  const r = conPlan({ async guardarSerie() {} }, async () => (consultas++, { estado: "activa" as const, vence: null }), () => AHORA);
  await r.guardarSerie();
  assert.equal(await r.plan(), "pro");
  assert.equal(consultas, 1);
});
