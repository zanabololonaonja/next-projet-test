"use client";

import { useFormulaireAjout } from "../useFormulaire";

export default function DashboardPage() {
  const { elements } = useFormulaireAjout();

  // --- CALCULS STATISTIQUES AUTOMATIQUES ---
  const totalProduitsDistincts = elements.length;
  
  const quantiteTotale = elements.reduce((acc, item) => acc + Number(item.quantite), 0);
  
  const produitsEnStock = elements.filter(item => item.disponible).length;
  
  const produitsEnRupture = elements.filter(item => !item.disponible).length;

  return (
    <div className="w-full space-y-8">
      {/* En-tête du Dashboard */}
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50">
          Vue d'ensemble
        </h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
          Statistiques clés calculées en direct depuis votre base de données.
        </p>
      </div>

      {/* GRILLE DES CARTES DE STATISTIQUES (KPI) */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        
        {/* Carte 1 : Total Références */}
        <div className="rounded-2xl bg-white p-6 shadow-sm border border-zinc-100 dark:bg-zinc-900 dark:border-zinc-800 transition-all hover:shadow-md">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-zinc-500 dark:text-zinc-400">Références</span>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#d56c1b]/10 text-[#d56c1b]">
              <svg className="h-5 w-5 stroke-current" fill="none" viewBox="0 0 24 24" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-14L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
          </div>
          <div className="mt-4">
            <h3 className="text-3xl font-bold font-mono text-zinc-900 dark:text-zinc-50">
              {totalProduitsDistincts}
            </h3>
            <p className="text-xs text-zinc-400 mt-1">Articles distincts</p>
          </div>
        </div>

        {/* Carte 2 : Quantité Totale */}
        <div className="rounded-2xl bg-white p-6 shadow-sm border border-zinc-100 dark:bg-zinc-900 dark:border-zinc-800 transition-all hover:shadow-md">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-zinc-500 dark:text-zinc-400">Volume Total</span>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#d56c1b]/10 text-[#d56c1b]">
              <svg className="h-5 w-5 stroke-current" fill="none" viewBox="0 0 24 24" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
          </div>
          <div className="mt-4">
            <h3 className="text-3xl font-bold font-mono text-zinc-900 dark:text-zinc-50">
              {quantiteTotale}
            </h3>
            <p className="text-xs text-zinc-400 mt-1">Quantité physique globale</p>
          </div>
        </div>

        {/* Carte 3 : En Stock */}
        <div className="rounded-2xl bg-white p-6 shadow-sm border border-zinc-100 dark:bg-zinc-900 dark:border-zinc-800 transition-all hover:shadow-md">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-zinc-500 dark:text-zinc-400">Disponibles</span>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-400">
              <svg className="h-5 w-5 stroke-current" fill="none" viewBox="0 0 24 24" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0x" />
              </svg>
            </div>
          </div>
          <div className="mt-4">
            <h3 className="text-3xl font-bold text-emerald-600 dark:text-emerald-400 font-mono">
              {produitsEnStock}
            </h3>
            <p className="text-xs text-zinc-400 mt-1">Prêts en stock</p>
          </div>
        </div>

        {/* Carte 4 : Ruptures */}
        <div className="rounded-2xl bg-white p-6 shadow-sm border border-zinc-100 dark:bg-zinc-900 dark:border-zinc-800 transition-all hover:shadow-md">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-zinc-500 dark:text-zinc-400">En Rupture</span>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-red-600 dark:bg-red-950/40 dark:text-red-400">
              <svg className="h-5 w-5 stroke-current" fill="none" viewBox="0 0 24 24" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
          </div>
          <div className="mt-4">
            <h3 className="text-3xl font-bold text-red-600 dark:text-red-400 font-mono">
              {produitsEnRupture}
            </h3>
            <p className="text-xs text-zinc-400 mt-1">À réapprovisionner</p>
          </div>
        </div>

      </div>

      {/* Section d'information système */}
      <div className="rounded-2xl bg-white p-6 shadow-sm border border-zinc-100 dark:bg-zinc-900 dark:border-zinc-800">
        <h2 className="text-lg font-bold mb-2 text-zinc-900 dark:text-zinc-50">Note sur l'infrastructure</h2>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
          Cette page extrait dynamiquement les informations via votre hook{" "}
          <code className="font-mono text-[#d56c1b] bg-[#d56c1b]/5 px-1.5 py-0.5 rounded border border-[#d56c1b]/10">
            useFormulaire
          </code>
          . Toute modification effectuée dans la liste ou tout nouvel ajout impactera instantanément ces graphiques d'analyse.
        </p>
      </div>
    </div>
  );
}