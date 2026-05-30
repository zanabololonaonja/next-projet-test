import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#ffffff] font-sans text-zinc-900 overflow-hidden">
      
      {/* EFFET DE LUMIÈRE EN ARRIÈRE-PLAN */}
      <div className="absolute top-0 left-1/2 -z-10 h-[600px] w-[1000px] -translate-x-1/2 bg-[radial-gradient(ellipse_at_top,rgba(213,108,27,0.08),transparent_50%)]" />

      {/* HEADER COMPACT AVEC LE LOGO MADIGICOM */}
      <header className="mx-auto max-w-7xl px-6 py-5 flex items-center justify-between border-b border-zinc-100">
        <div className="flex items-center gap-3">
          {/* Logo personnalisé depuis le dossier public */}
          <Image 
            src="/logo/madigicomlogo.png" 
            alt="MADIGICom Logo" 
            width={140} 
            height={40} 
            className="object-contain"
            priority
          />
        </div>
       
      </header>

      {/* SECTION HERO PRINCIPALE */}
      <main className="mx-auto max-w-5xl px-6 pt-24 pb-16 text-center flex flex-col items-center">
        
        {/* Badge Flottant */}
        <div className="inline-flex items-center gap-2 rounded-full border border-[#d56c1b]/20 bg-[#d56c1b]/5 px-4 py-1.5 text-xs font-medium text-[#d56c1b] mb-6 animate-pulse">
          🚀 Next.js & PostgreSQL Stack ready
        </div>

        {/* Titre Principal */}
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl max-w-3xl leading-tight bg-gradient-to-b from-zinc-900 to-zinc-700 bg-clip-text text-transparent">
          Bienvenue sur mon projet test
        </h1>

        {/* Description */}
        <p className="mt-6 text-lg text-zinc-600 max-w-2xl leading-relaxed">
          Une interface de gestion complète structurée avec l'App Router. Pilotez vos stocks, 
          analysez vos indicateurs de performance et gérez vos données en temps réel.
        </p>

        {/* BOUTON UNIQUE ET CENTRÉ */}
        <div className="mt-10 flex justify-center w-full">
          <Link
            href="/formulaire/dashboard"
            className="flex items-center gap-2 rounded-xl bg-[#d56c1b] px-10 py-4 text-sm font-semibold text-white shadow-lg shadow-[#d56c1b]/20 transition-all hover:bg-[#b85a14] hover:shadow-[#d56c1b]/30 active:scale-95"
          >
            <span>🚀</span>
            <span>Commencer</span>
          </Link>
        </div>

        {/* GRILLE DES FEATURES */}
        {/* <div className="mt-24 grid gap-6 sm:grid-cols-3 text-left w-full">
          
          <div className="rounded-2xl border border-zinc-100 bg-white p-6 shadow-sm transition-all hover:border-[#d56c1b]/30">
            <div className="text-xl mb-3">📈</div>
            <h3 className="font-bold text-base mb-1">Analyses Avancées</h3>
            <p className="text-sm text-zinc-500">Suivi des volumes globaux, références distinctes et alertes de ruptures calculées en direct.</p>
          </div>

          <div className="rounded-2xl border border-zinc-100 bg-white p-6 shadow-sm transition-all hover:border-[#d56c1b]/30">
            <div className="text-xl mb-3">🗂️</div>
            <h3 className="font-bold text-base mb-1">Gestion en Tableau</h3>
            <p className="text-sm text-zinc-500">Affichage fluide de vos données avec édition dynamique via modale isolée.</p>
          </div>

          <div className="rounded-2xl border border-zinc-100 bg-white p-6 shadow-sm transition-all hover:border-[#d56c1b]/30">
            <div className="text-xl mb-3">🛡️</div>
            <h3 className="font-bold text-base mb-1">Architecture Pro</h3>
            <p className="text-sm text-zinc-500">Séparation stricte des layouts globaux et des composants pour des performances optimales.</p>
          </div>

        </div> */}

      </main>
    </div>
  );
}