// TAOS Nube · Tu plan (Tao Fit): Gratis o Pro, qué incluye cada uno y la prueba de Pro de 7 días. Fuera de Nube no aparece.
import { Ofertas } from "@/components/solo-pro";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { esNube } from "@/lib/modo";
import { FUNCIONES_PRO } from "@/lib/planes";
import { planActual } from "@/lib/sesion";
import { supabaseConfigurado } from "@/lib/supabase/config";

export async function TuPlan() {
  if (!esNube() || !supabaseConfigurado()) return null;
  const plan = await planActual();
  return (
    <Card id="plan" className="scroll-mt-24">
      <CardTitle className="mb-1">Tu plan: {plan === "pro" ? "Pro" : "Gratis"}</CardTitle>
      <CardDescription className="mb-3">
        Gratis: tu plan de entrenamiento sin tope de entrenamientos, tus metas de calorías y proteína y el registro de series, peso y reps.
        {plan === "gratis" ? ` Con Pro: ${Object.values(FUNCIONES_PRO).join(" · ")}.` : " Tienes todo incluido."}
      </CardDescription>
      {plan === "gratis" && <Ofertas />}
    </Card>
  );
}
