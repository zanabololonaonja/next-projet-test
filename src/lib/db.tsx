import { Pool } from "pg";

// Le Pool récupère automatiquement les variables du fichier .env.local
const pool = new Pool();

// Initialisation de la table PostgreSQL
const initialiserTable = async () => {
  const requeteSQL = `
    CREATE TABLE IF NOT EXISTS elements (
      id UUID PRIMARY KEY,
      nom VARCHAR(255) NOT NULL,
      quantite INTEGER NOT NULL,
      date_ajout DATE NOT NULL,
      categorie VARCHAR(100) NOT NULL,
      disponible BOOLEAN NOT NULL DEFAULT FALSE
    );
  `;
  try {
    await pool.query(requeteSQL);
  } catch (error) {
    console.error("Erreur lors de la création de la table PostgreSQL :", error);
  }
};

// On lance la vérification de la table au démarrage
initialiserTable();

// Fonction générique pour exécuter tes requêtes SQL
export const requete = (text: string, params?: any[]) => pool.query(text, params);