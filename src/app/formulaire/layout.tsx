"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

export default function FormulaireLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  // Fonction utilitaire pour surligner le menu actif
  const estActif = (chemin: string) => pathname === chemin;

  return (
    <div className="flex min-h-screen bg-zinc-50 dark:bg-black font-sans text-zinc-900 dark:text-zinc-50">
      
      {/* 1. SIDEBAR VERTICALE FIXE */}
      <aside className="fixed inset-y-0 left-0 z-20 flex w-64 flex-col border-r border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
        
        {/* LOGO EN HAUT */}
        <div className="mb-10 flex items-center justify-center px-2 py-3 border-b border-zinc-100 dark:border-zinc-800 pb-6">
          <Image 
            src="/logo/madigicomlogo.png" 
            alt="MADIGICom Logo" 
            width={140} 
            height={40} 
            className="object-contain"
            priority
          />
        </div>

        {/* MENU DE NAVIGATION */}
        <nav className="flex flex-1 flex-col gap-1.5">
          
          {/* 1. Lien Dashboard */}
          <Link
            href="/formulaire/dashboard"
            className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition-all ${
              estActif("/formulaire/dashboard")
                ? "bg-[#d56c1b]/10 text-[#d56c1b]"
                : "text-zinc-500 hover:bg-zinc-50 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800/60"
            }`}
          >
            <svg className="h-5 w-5 stroke-current" fill="none" viewBox="0 0 24 24" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
            </svg>
            <span>Dashboard</span>
          </Link>
          
          {/* 2. Lien Ajouter une donnée */}
          <Link
            href="/formulaire"
            className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition-all ${
              estActif("/formulaire")
                ? "bg-[#d56c1b]/10 text-[#d56c1b]"
                : "text-zinc-500 hover:bg-zinc-50 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800/60"
            }`}
          >
            <svg className="h-5 w-5 stroke-current" fill="none" viewBox="0 0 24 24" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
            <span>Ajouter une donnée</span>
          </Link>

          {/* 3. Lien Liste des données */}
          <Link
            href="/formulaire/liste"
            className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition-all ${
              estActif("/formulaire/liste")
                ? "bg-[#d56c1b]/10 text-[#d56c1b]"
                : "text-zinc-500 hover:bg-zinc-50 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800/60"
            }`}
          >
            <svg className="h-5 w-5 stroke-current" fill="none" viewBox="0 0 24 24" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 10h16M4 14h16M4 18h16" />
            </svg>
            <span>Liste des données</span>
          </Link>

        </nav>

        {/* RETOUR ACCUEIL EN BAS */}
        <div className="mt-auto border-t border-zinc-100 pt-4 dark:border-zinc-800">
          <Link
            href="/"
            className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-zinc-500 transition-all hover:bg-zinc-50 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800/60"
          >
            <svg className="h-5 w-5 stroke-current" fill="none" viewBox="0 0 24 24" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            <span>Retour à l'accueil</span>
          </Link>
        </div>

      </aside>

      {/* 2. ZONE CONTENU (DÉCALÉE À DROITE POUR LA SIDEBAR) */}
      <main className="flex-1 pl-64">
        <div className="p-8 mx-auto max-w-4xl">
          {children}
        </div>
      </main>

    </div>
  );
}