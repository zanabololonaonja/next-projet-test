"use client";

import { useFormulaireAjout } from "../useFormulaire";
import ListeElements from "@/src/components/ListeElements";

export default function PageListeSeule() {
  const { elements, supprimerElement, mettreAjourElement } = useFormulaireAjout();

  return (
    <div>
      <div className="flex flex-col items-center justify-center gap-2 mb-8 text-center">
        <h1 className="text-3xl font-extrabold tracking-tight">Données Enregistrées</h1>
      </div>

      <ListeElements
        elements={elements}
        supprimerElement={supprimerElement}
        mettreAjourElement={mettreAjourElement}
      />
    </div>
  );
}