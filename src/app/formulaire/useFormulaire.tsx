import { useState, useEffect, ChangeEvent, FormEvent } from "react";

// 1. On déclare l'interface directement ici pour éviter l'erreur d'importation
export interface ElementData {
  id: string;
  nom: string;
  quantite: number;
  dateAjout: string;
  categorie: string;
  disponible: boolean;
}

export function useFormulaireAjout() {
  // Liste des éléments récupérés dynamiquement
  const [elements, setElements] = useState<ElementData[]>([]);
  // État des champs du formulaire
  const [formData, setFormData] = useState({
    nom: "",
    quantite: 1,
    dateAjout: new Date().toISOString().split('T')[0],
    categorie: "",
    disponible: false,
  });
  // Pour gérer l'édition
  const [editId, setEditId] = useState<string | null>(null);

  // Fonction pour charger les données depuis l'API
  const chargerElements = async () => {
    try {
      const res = await fetch("/api/elements/liste");
      if (res.ok) {
        const data = await res.json();
        setElements(data);
      }
    } catch (err) {
      console.error("Erreur chargement:", err);
    }
  };

  // Charger les données dès que la page s'affiche
  useEffect(() => {
    chargerElements();
  }, []);

  // Gestionnaire des changements d'inputs
  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    if (type === "checkbox") {
      const target = e.target as HTMLInputElement;
      setFormData((prev) => ({ ...prev, [name]: target.checked }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  // Soumission du formulaire (ajout ou modification)
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      let res;
      if (editId) {
        // Modification
        res = await fetch("/api/elements/modifier", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...formData, id: editId }),
        });
      } else {
        // Ajout
        res = await fetch("/api/elements/ajouter", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });
      }
      if (res && res.ok) {
        await chargerElements();
        setFormData({
          nom: "",
          quantite: 1,
          dateAjout: new Date().toISOString().split('T')[0],
          categorie: "",
          disponible: false,
        });
        setEditId(null);
      }
    } catch (err) {
      alert("Erreur lors de l'enregistrement");
    }
  };

  // Suppression d'un élément
  const supprimerElement = async (id: string) => {
    try {
      const res = await fetch("/api/elements/supprimer", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
      if (res.ok) {
        await chargerElements();
      }
    } catch (err) {
      alert("Erreur lors de la suppression");
    }
  };

  // Préparer la modification (remplir le formulaire avec les données à modifier)
  const preparerModification = (element: ElementData) => {
    setFormData({
      nom: element.nom,
      quantite: element.quantite,
      dateAjout: element.dateAjout,
      categorie: element.categorie,
      disponible: element.disponible,
    });
    setEditId(element.id);
  };

  // Fonction de mise à jour pour la modale
  const mettreAjourElement = async (id: string, data: Omit<ElementData, "id">) => {
    try {
      const res = await fetch("/api/elements/modifier", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, id }),
      });
      if (res.ok) {
        await chargerElements();
      }
    } catch (err) {
      alert("Erreur lors de la modification");
    }
  };

  return {
    formData,
    elements,
    handleChange,
    handleSubmit,
    supprimerElement,
    preparerModification,
    editId,
    mettreAjourElement,
  };
}