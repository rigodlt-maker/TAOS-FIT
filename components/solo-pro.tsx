// TAOS Nube · Candado 🔒 Pro en pantalla (Tao Fit): dice qué incluye Pro y ofrece la prueba de 7 días.
// En Gratis, la primera vez al día que alguien topa algo de Pro se registra (para medir el piloto, sin correo ni nombre).
// Fuera de Nube (tu versión propia y la demostración) todo está incluido y esto no se muestra.
import { BotonPrueba } from "@/components/boton-prueba";
import { Suscribirme } from "@/components/suscribirme";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { esPiloto, pruebaDisponible, registrar } from "@/lib/piloto";
import { FUNCIONES_PRO, type FuncionPro } from "@/lib/planes";
import { cuentaActual, planActual } from "@/lib/sesion";
import { clienteAdmin } from "@/lib/supabase/admin";

export async function Ofertas() {
  const cuenta = await cuentaActual();
  if (cuenta && (await pruebaDisponible(clienteAdmin(), cuenta))) return <BotonPrueba />;
  if (esPiloto()) return <p className="text-xs text-muted-foreground">Durante el piloto no se cobra nada. Ya usaste tu prueba de Pro.</p>;
  return <Suscribirme />;
}

async function TarjetaPro({ funcion, detalle }: { funcion: FuncionPro; detalle?: string }) {
  const cuenta = await cuentaActual();
  if (cuenta) await registrar(clienteAdmin(), cuenta, "limite", { recurso: funcion });
  return (
    <Card className="border-primary/60">
      <CardTitle className="text-base">🔒 Pro · {FUNCIONES_PRO[funcion]}</CardTitle>
      <CardDescription className="mt-1 mb-3">{detalle ?? "Es parte de TAOS Pro. Pruébalo 7 días gratis para usarlo."}</CardDescription>
      <Ofertas />
    </Card>
  );
}

// Esa parte de la pantalla es de Pro: en Gratis se muestra el candado en su lugar
export async function SoloPro({ funcion, detalle, children }: { funcion: FuncionPro; detalle?: string; children: React.ReactNode }) {
  return (await planActual()) === "pro" ? <>{children}</> : <TarjetaPro funcion={funcion} detalle={detalle} />;
}
