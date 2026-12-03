// TAOS Nube · Planes Gratis y Pro de Tao Fit (freemium aprobado por Rigo; para Fit, opción (b) del 2 dic 2026).
// Gratis: tu plan de entrenamiento, SIN tope de entrenamientos, tus metas de calorías y proteína, registro de series,
// peso, reps y RIR, clases fijas, personaje y medallas. NO se cobra por registrar peso, reps o series.
// Pro: lo que ya era Pro en el diseño aprobado: progresión automática, menú semanal (con lista del súper y menú
// económico) y recordatorios (aviso diario al celular y evento en tu calendario). Al tocarlos sale el candado con la
// prueba de 7 días. Fit no tiene límites con número.
import { puedeEscribir, type Suscripcion } from "./suscripcion";

export type Plan = "gratis" | "pro";
export const planDe = (s: Suscripcion | null, ahora = Date.now()): Plan => (puedeEscribir(s, ahora) ? "pro" : "gratis");

export const FUNCIONES_PRO = {
  progresion: "Progresión automática (cuánto subir de peso o reps en cada ejercicio)",
  menu: "Menú semanal con lista del súper y menú económico",
  recordatorios: "Recordatorios: aviso diario al celular y evento en tu calendario",
} as const;
export type FuncionPro = keyof typeof FUNCIONES_PRO;

// Métodos del repositorio solo de Pro: ninguno (lo Pro de Fit se ve en pantalla o lo mandan procesos automáticos;
// registrar tus series, peso y reps nunca se bloquea)
export const METODOS_PRO: Record<string, FuncionPro> = {};

export function mensajeFuncionPro(f: FuncionPro): string {
  return `🔒 Pro · ${FUNCIONES_PRO[f]}. Pruébalo 7 días gratis para usarlo.`;
}

// Fit no tiene límites con número: no hay avisos de la base que traducir
export const mensajeDeLimite = (_texto: string): string | null => null;
