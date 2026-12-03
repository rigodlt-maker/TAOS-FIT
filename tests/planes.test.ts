// TAOS Nube · Tao Fit, opción (b): en Gratis no hay progresión automática (se ve «la última vez»); los recordatorios
// diarios solo van a Pro.
import assert from "node:assert/strict";
import { test } from "node:test";
import { sinProgresion, sugerir } from "../lib/progresion";
import type { EjercicioPlan, Serie } from "../lib/tipos";

const plan = { ejercicio: "press-banca", series: 3, reps_min: 8, reps_max: 10 } as unknown as EjercicioPlan;
const serie = (fecha: string, n: number, peso: number, reps: number) => ({ ejercicio: "press-banca", fecha, serie: n, peso_kg: peso, reps }) as unknown as Serie;
const historial = [serie("2026-12-01", 1, 40, 10), serie("2026-12-01", 2, 40, 10), serie("2026-12-01", 3, 40, 10)];

test("Gratis: muestra la última vez y NO sugiere subir; Pro sí sugiere (progresión automática)", () => {
  const pro = sugerir(plan, historial, null, "2026-12-03");
  assert.equal(pro.tipo, "subir");
  assert.ok((pro.peso ?? 0) > 40);
  const gratis = sinProgresion(plan, historial);
  assert.equal(gratis.tipo, "mantener");
  assert.equal(gratis.peso, 40);
  assert.match(gratis.mensaje, /La última vez: 40 kg · 10, 10, 10 reps/);
  assert.match(gratis.mensaje, /🔒 La sugerencia automática de cuánto subir es de Pro/);
  assert.equal(sinProgresion(plan, []).tipo, "nuevo"); // primera vez: igual en los dos planes
});

test("los recordatorios diarios solo van a quien es Pro", async () => {
  const { usuariosDelCron } = await import("../lib/cron");
  const listar = async () => [
    { id: "pro", email: "p@demo.mx", email_confirmed_at: "2026-11-01" },
    { id: "gratis", email: "g@demo.mx", email_confirmed_at: "2026-11-01" },
  ];
  const proDe = async (ids: string[]) => new Set(ids.filter((i) => i === "pro"));
  assert.deepEqual((await usuariosDelCron({ modo: "nube", listar, proDe, soloPro: true })).map((u) => u.id), ["pro"]);
});
