"use client";

import { ChangeEvent, FormEvent } from "react";

// Typage des props reçues depuis la page parente
interface FormulaireAjoutProps {
  formData: {
    nom: string;
    quantite: number;
    dateAjout: string;
    categorie: string;
    disponible: boolean;
  };
  handleChange: (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
  handleSubmit: (e: FormEvent<HTMLFormElement>) => Promise<void>;
  editId?: string | null;
}

export default function FormulaireAjout({ formData, handleChange, handleSubmit, editId }: FormulaireAjoutProps) {
  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm dark:bg-zinc-900">
      <h2 className="mb-4 text-xl font-bold">{editId ? "Modifier la donnée" : ""}</h2>
      
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {/* Champ Nom */}
        <div>
          <label className="block text-xs font-medium uppercase text-zinc-500 mb-1">Nom</label>
          <input
            type="text"
            name="nom"
            value={formData.nom}
            onChange={handleChange}
            required
            placeholder="Ex: Clavier Mécanique"
            className="w-full rounded-lg border border-zinc-200 bg-transparent p-2.5 text-sm outline-none focus:border-blue-500 dark:border-zinc-700"
          />
        </div>

        {/* Champs Quantité et Date */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium uppercase text-zinc-500 mb-1">Quantité</label>
            <input
              type="number" 
              name="quantite" 
              value={formData.quantite} 
              onChange={handleChange} 
              min="1" 
              required 
              className="w-full rounded-lg border border-zinc-200 bg-transparent p-2.5 text-sm outline-none focus:border-blue-500 dark:border-zinc-700" 
            />
          </div>
          <div>
            <label className="block text-xs font-medium uppercase text-zinc-500 mb-1">Date</label>
            <input 
              type="date" 
              name="dateAjout" 
              value={formData.dateAjout} 
              onChange={handleChange} 
              required 
              className="w-full rounded-lg border border-zinc-200 bg-transparent p-2.5 text-sm outline-none focus:border-blue-500 dark:border-zinc-700" 
            />
          </div>
        </div>

        {/* Champ Catégorie */}
        <div>
          <label className="block text-xs font-medium uppercase text-zinc-500 mb-1">Catégorie</label>
          <select 
            name="categorie" 
            value={formData.categorie} 
            onChange={handleChange} 
            required 
            className="w-full rounded-lg border border-zinc-200 bg-white p-2.5 text-sm outline-none focus:border-blue-500 dark:border-zinc-700 dark:bg-zinc-900"
          >
            <option value="">-- Choisir --</option>
            <option value="Électronique">Électronique</option>
            <option value="Composants">Composants</option>
            <option value="Périphériques">Périphériques</option>
          </select>
        </div>

        {/* Checkbox Disponible */}
        <label className="flex items-center gap-2 text-sm cursor-pointer py-2">
          <input 
            type="checkbox" 
            name="disponible" 
            checked={formData.disponible} 
            onChange={handleChange} 
            className="h-4 w-4 rounded border-zinc-300 accent-blue-600" 
          />
          <span>En stock immédiatement</span>
        </label>

        {/* Bouton unique dynamique et balises correctement fermées */}
        <button
          type="submit"
          className="w-full rounded-lg bg-blue-600 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 transition-colors"
        >
          {editId ? "Enregistrer les modifications" : "Sauvegarder la donnée"}
        </button>
        
      </form>
    </div>
  );
}