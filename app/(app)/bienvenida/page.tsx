import { redirect } from "next/navigation";
import { Bienvenida } from "@/components/bienvenida";
import { obtenerRepo } from "@/lib/sesion";

export default async function PaginaBienvenida() {
  if (await (await obtenerRepo()).perfil()) redirect("/");
  // Nube: con el plan Gratis tu plan sí se guarda (ya no hay «solo lectura»)
  return <Bienvenida />;
}
