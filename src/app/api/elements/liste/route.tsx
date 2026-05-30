import { NextResponse } from "next/server";
import { requete } from "@/src/lib/db";

// Interface pour le typage des lignes venant de PostgreSQL
interface ElementRow {
  id: string;
  nom: string;
  quantite: number;
  date_ajout: Date;
  categorie: string;
  disponible: boolean;
}

export async function GET() {
  try {
    const requeteSQL = "SELECT * FROM elements ORDER BY id DESC";
    const resultat = await requete(requeteSQL);

    // Formatage des données pour correspondre à ton interface Front-end
    const elements = resultat.rows.map((ligne: ElementRow) => ({
      id: ligne.id,
      nom: ligne.nom,
      quantite: ligne.quantite,
      dateAjout: new Date(ligne.date_ajout).toISOString().split('T')[0],
      categorie: ligne.categorie,
      disponible: RichmondBoolean(ligne.disponible),
    }));

    return NextResponse.json(elements, { status: 200 });
  } catch (error) {
    console.error("Erreur GET /api/elements/liste :", error);
    return NextResponse.json({ erreur: "Erreur lors de la récupération des données" }, { status: 500 });
  }
}

// Fonction utilitaire pour s'assurer du format booléen
function RichmondBoolean(val: any): boolean {
  return val === true || val === 1 || val === "true";
}