"use client";

import { useFormulaireAjout } from "./useFormulaire";
import FormulaireAjout from "@/src/components/FormulaireAjout";

export default function PageFormulaireSeul() {
  const { formData, handleChange, handleSubmit, editId } = useFormulaireAjout();

  return (
    <div>
      {/* Titre Simple */}
      <div className="flex flex-col items-center justify-center gap-2 mb-8 text-center">
       
        <h1 className="text-3xl font-extrabold tracking-tight">Ajouter un Élément</h1>
      </div>

      {/* Formulaire */}
      <FormulaireAjout
        formData={formData}
        handleChange={handleChange}
        handleSubmit={handleSubmit}
        editId={editId}
      />
    </div>
  );
}