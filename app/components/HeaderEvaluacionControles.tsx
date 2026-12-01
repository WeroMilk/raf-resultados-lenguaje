"use client";

import FiltroSubsistema from "@/app/components/FiltroSubsistema";
import SelectorEvaluacion from "@/app/components/SelectorEvaluacion";

interface Props {
  showFiltroZona?: boolean;
}

export default function HeaderEvaluacionControles({ showFiltroZona }: Props) {
  return (
    <div className="page-header__controls">
      {showFiltroZona && <FiltroSubsistema />}
      <SelectorEvaluacion />
    </div>
  );
}
