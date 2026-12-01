"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { SUBSISTEMAS, parseSubsistema } from "@/lib/zonas";

export default function FiltroSubsistema() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const actual = parseSubsistema(searchParams.get("sub")) ?? "";
  if (pathname !== "/" && pathname !== "/escuelas" && pathname !== "/por-nivel") return null;

  const cambiar = (id: string) => {
    const q = new URLSearchParams(searchParams.toString());
    if (id) q.set("sub", id);
    else q.delete("sub");
    q.delete("zona");
    const base = pathname;
    router.push(`${base}${q.toString() ? `?${q.toString()}` : ""}`);
  };

  return (
    <label className="filtro-zona">
      <span className="filtro-zona__label">Subsistema:</span>
      <select
        className="filtro-zona__trigger"
        value={actual}
        onChange={(e) => cambiar(e.target.value)}
        aria-label="Filtrar por subsistema"
      >
        <option value="">Todos</option>
        {SUBSISTEMAS.map((s) => (
          <option key={s.id} value={s.id}>
            {s.label}
          </option>
        ))}
      </select>
    </label>
  );
}
