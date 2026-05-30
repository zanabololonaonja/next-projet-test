import { NextResponse } from "next/server";
import { requete } from "@/src/lib/db";

export async function POST(request: Request) {
  try {
    const corps = await request.json();

    // Validation stricte des données du formulaire
    if (!corps.nom || !corps.categorie) {
      return NextResponse.json({ erreur: "Champs requis manquants" }, { status: 400 });
    }

    const nouvelId = crypto.randomUUID();
    const requeteSQL = `
      INSERT INTO elements (id, nom, quantite, date_ajout, categorie, disponible)
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING *;
    `;

    const valeurs = [
      nouvelId,
      corps.nom,
      Number(corps.quantite),
      corps.dateAjout,
      corps.categorie,
      Boolean(corps.disponible),
    ];

    const resultat = await requete(requeteSQL, valeurs);

    // On renvoie la ligne insérée avec succès
    return NextResponse.json(resultat.rows[0], { status: 201 });
  } catch (error) {
    console.error("Erreur POST /api/elements/ajouter :", error);
    return NextResponse.json({ erreur: "Erreur lors de l'insertion en base de données" }, { status: 500 });
  }
}