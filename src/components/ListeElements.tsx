"use client";

import { useState, ChangeEvent, FormEvent } from "react";
import { ElementData } from "../app/formulaire/useFormulaire";

interface ListeElementsProps {
  elements: ElementData[];
  supprimerElement: (id: string) => void;
  // On adapte le hook parent pour qu'il reçoive l'id et le body mis à jour depuis la modale
  mettreAjourElement: (id: string, data: Omit<ElementData, "id">) => Promise<void>;
}

export default function ListeElements({ elements, supprimerElement, mettreAjourElement }: ListeElementsProps) {
  // États pour contrôler la modale de modification
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [modalFormData, setModalFormData] = useState<Omit<ElementData, "id">>({
    nom: "",
    quantite: 1,
    dateAjout: "",
    categorie: "",
    disponible: false,
  });

  // Ouvre la modale et pré-remplit les champs avec l'élément sélectionné
  const ouvrirModale = (item: ElementData) => {
    setEditId(item.id);
    setModalFormData({
      nom: item.nom,
      quantite: item.quantite,
      dateAjout: item.dateAjout,
      categorie: item.categorie,
      disponible: item.disponible,
    });
    setIsModalOpen(true);
  };

  // Ferme la modale et réinitialise les états de modification
  const fermerModale = () => {
    setIsModalOpen(false);
    setEditId(null);
  };

  // Gère les changements dans les champs de la modale
  const handleModalChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    if (type === "checkbox") {
      const target = e.target as HTMLInputElement;
      setModalFormData((prev) => ({ ...prev, [name]: target.checked }));
    } else {
      setModalFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  // Soumission des modifications depuis la modale
  const handleModalSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (editId) {
      await mettreAjourElement(editId, modalFormData);
      fermerModale();
    }
  };

  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm dark:bg-zinc-900 w-full">
      {/* <h2 className="mb-4 text-xl font-bold">Données enregistrées ({elements.length})</h2>
       */}
      {elements.length === 0 ? (
        <p className="text-sm text-zinc-400 italic">Aucune donnée pour le moment. Remplis le formulaire !</p>
      ) : (
        /* TABLEAU RESPONSIVE COMPACT */
        <div className="overflow-x-auto rounded-xl border border-zinc-100 dark:border-zinc-800">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-zinc-50 dark:bg-zinc-800/50 text-zinc-500 font-semibold border-b border-zinc-100 dark:border-zinc-800">
                <th className="p-4">Nom</th>
                <th className="p-4">Catégorie</th>
                <th className="p-4 text-center">Quantité</th>
                <th className="p-4">Date</th>
                <th className="p-4 text-center">Statut</th>
                <th className="p-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
              {elements.map((item) => (
                <tr key={item.id} className="hover:bg-zinc-50/50 dark:hover:bg-zinc-800/30 transition-colors">
                  <td className="p-4 font-medium">{item.nom}</td>
                  <td className="p-4 text-zinc-500 dark:text-zinc-400">{item.categorie}</td>
                  <td className="p-4 text-center font-mono">{item.quantite}</td>
                  <td className="p-4 text-zinc-500 dark:text-zinc-400">{item.dateAjout}</td>
                  <td className="p-4 text-center">
                    <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${item.disponible ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400' : 'bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400'}`}>
                      {item.disponible ? "Disponible" : "Rupture"}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        onClick={() => ouvrirModale(item)}
                        className="rounded-lg px-2.5 py-1.5 text-xs font-medium bg-blue-50 text-blue-600 hover:bg-blue-100 dark:bg-blue-950/40 dark:text-blue-400 transition-colors"
                        title="Modifier l'élément"
                      >
                        Modifier
                      </button>
                      <button
                        onClick={() => supprimerElement(item.id)}
                        className="rounded-lg px-2.5 py-1.5 text-xs font-medium bg-red-50 text-red-600 hover:bg-red-100 dark:bg-red-950/40 dark:text-red-400 transition-colors"
                        title="Supprimer l'élément"
                      >
                        Supprimer
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* MODALE FLOTTANTE (S'affiche uniquement si isModalOpen est vrai) */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-fade-in">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800">
            
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold">Modifier les informations</h3>
              <button onClick={fermerModale} className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 text-lg">✕</button>
            </div>

            <form onSubmit={handleModalSubmit} className="flex flex-col gap-4">
              <div>
                <label className="block text-xs font-medium uppercase text-zinc-500 mb-1">Nom</label>
                <input type="text" name="nom" value={modalFormData.nom} onChange={handleModalChange} required className="w-full rounded-lg border border-zinc-200 bg-transparent p-2.5 text-sm outline-none focus:border-blue-500 dark:border-zinc-700" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium uppercase text-zinc-500 mb-1">Quantité</label>
                  <input type="number" name="quantite" value={modalFormData.quantite} onChange={handleModalChange} min="1" required className="w-full rounded-lg border border-zinc-200 bg-transparent p-2.5 text-sm outline-none focus:border-blue-500 dark:border-zinc-700" />
                </div>
                <div>
                  <label className="block text-xs font-medium uppercase text-zinc-500 mb-1">Date</label>
                  <input type="date" name="dateAjout" value={modalFormData.dateAjout} onChange={handleModalChange} required className="w-full rounded-lg border border-zinc-200 bg-transparent p-2.5 text-sm outline-none focus:border-blue-500 dark:border-zinc-700" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium uppercase text-zinc-500 mb-1">Catégorie</label>
                <select name="categorie" value={modalFormData.categorie} onChange={handleModalChange} required className="w-full rounded-lg border border-zinc-200 bg-white p-2.5 text-sm outline-none focus:border-blue-500 dark:border-zinc-700 dark:bg-zinc-900">
                  <option value="Électronique">Électronique</option>
                  <option value="Composants">Composants</option>
                  <option value="Périphériques">Périphériques</option>
                </select>
              </div>

              <label className="flex items-center gap-2 text-sm cursor-pointer py-1">
                <input type="checkbox" name="disponible" checked={modalFormData.disponible} onChange={handleModalChange} className="h-4 w-4 rounded border-zinc-300 accent-blue-600" />
                <span>Disponible immédiatement</span>
              </label>

              {/* Actions de la modale */}
              <div className="flex items-center justify-end gap-2 mt-2">
                <button type="button" onClick={fermerModale} className="rounded-lg border border-zinc-200 px-4 py-2 text-sm font-medium hover:bg-zinc-50 dark:border-zinc-700 dark:hover:bg-zinc-800">
                  Annuler
                </button>
                <button type="submit" className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
                  Enregistrer
                </button>
              </div>
            </form>

          </div>
        </div>
      )}
    </div>
  );
}