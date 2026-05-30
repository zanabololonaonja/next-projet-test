import { NextResponse } from "next/server";
import { requete } from "@/src/lib/db";

export async function PUT(request: Request) {
  try {
    const { id, nom, quantite, dateAjout, categorie, disponible } = await request.json();
    if (!id) {
      return NextResponse.json({ erreur: "ID manquant" }, { status: 400 });
    }
    await requete(
      "UPDATE elements SET nom = $1, quantite = $2, date_ajout = $3, categorie = $4, disponible = $5 WHERE id = $6",
      [nom, quantite, dateAjout, categorie, disponible, id]
    );
    return NextResponse.json({ message: "Élément modifié" }, { status: 200 });
  } catch (error) {
    console.error("Erreur PUT /api/elements/modifier :", error);
    return NextResponse.json({ erreur: "Erreur lors de la modification" }, { status: 500 });
  }
}
