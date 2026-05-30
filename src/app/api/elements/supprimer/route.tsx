import { NextResponse } from "next/server";
import { requete } from "@/src/lib/db";

export async function DELETE(request: Request) {
  try {
    const { id } = await request.json();
    if (!id) {
      return NextResponse.json({ erreur: "ID manquant" }, { status: 400 });
    }
    await requete("DELETE FROM elements WHERE id = $1", [id]);
    return NextResponse.json({ message: "Élément supprimé" }, { status: 200 });
  } catch (error) {
    console.error("Erreur DELETE /api/elements/supprimer :", error);
    return NextResponse.json({ erreur: "Erreur lors de la suppression" }, { status: 500 });
  }
}
