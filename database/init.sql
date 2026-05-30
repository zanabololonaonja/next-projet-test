-- Création de la table 'elements'
CREATE TABLE IF NOT EXISTS elements (
    id UUID PRIMARY KEY,
    nom VARCHAR(255) NOT NULL,
    quantite INTEGER NOT NULL CHECK (quantite >= 0),
    date_ajout DATE NOT NULL,
    categorie VARCHAR(100) NOT NULL,
    disponible BOOLEAN NOT NULL DEFAULT FALSE
);

-- Création d'un index sur la catégorie
CREATE INDEX IF NOT EXISTS idx_elements_categorie ON elements(categorie);