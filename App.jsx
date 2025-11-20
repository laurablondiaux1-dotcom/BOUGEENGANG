import React from "react";

const logo = "https://i.postimg.cc/0bk089Q7/LOGO-BEG.png";

export default function App() {
  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans">
      {/* Hero */}
      <section className="w-full bg-[#0D1B2A] py-20 px-6 text-center">
        <img
          src={logo}
          alt="Bouge En Gang Logo"
          className="w-36 mx-auto mb-4 rounded-full p-0 shadow-lg ring-4 ring-[#FF6F00] animate-pulse"
        />
        <h1 className="text-3xl sm:text-4xl font-bold tracking-normal mb-4 text-white">
          Bouge En Gang
        </h1>
        <p className="text-xl sm:text-2xl text-[#FF6F00] font-semibold mb-4 tracking-normal">
          Bougez. Souriez. Performez. Ensemble.
        </p>

        <button className="mt-8 px-8 py-3 bg-[#FF6F00] hover:bg-[#CC5800] text-white font-semibold tracking-normal rounded-xl shadow-md hover:scale-105 transform transition w-full sm:w-auto">
          Demander une soumission
        </button>
      </section>

      {/* Services */}
      <section className="py-20 px-6 max-w-6xl mx-auto bg-white">
        <h2 className="text-3xl font-semibold tracking-normal text-center mb-12 text-[#0D1B2A] flex items-center justify-center gap-3">
          <img
            src={logo}
            className="w-24 h-24 rounded-full p-0 shadow-md ring-4 ring-[#FF6F00] hover:scale-110 transition"
            alt="Bouge En Gang badge"
          />
          Nos services
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-6 bg-[#FFB366] border border-[#FF6F00] rounded-3xl shadow-lg">
            <h3 className="text-xl font-semibold tracking-normal mb-4 flex items-center gap-2">
              <span className="bg-white text-[#FF6F00] p-2 rounded-full shadow-md">🏢</span>
              Séances en entreprise
            </h3>
            <p>
              Workouts de 30 à 60 minutes, adaptés à tous les niveaux, directement dans vos bureaux.
            </p>
          </div>

          <div className="p-6 bg-[#FFB366] border border-[#FF6F00] rounded-3xl shadow-lg">
            <h3 className="text-xl font-semibold tracking-normal mb-4 flex items-center gap-2">
              <span className="bg-white text-[#FF6F00] p-2 rounded-full shadow-md">🏋️‍♂️</span>
              Bootcamps extérieurs
            </h3>
            <p>
              Séances de groupe en plein air pour renforcer l&apos;esprit d&apos;équipe et la motivation.
            </p>
          </div>

          <div className="p-6 bg-[#FFB366] border border-[#FF6F00] rounded-3xl shadow-lg">
            <h3 className="text-xl font-semibold tracking-normal mb-4 flex items-center gap-2">
              <span className="bg-white text-[#FF6F00] p-2 rounded-full shadow-md">🌿</span>
              Programmes bien-être
            </h3>
            <p>
              Ateliers : mobilité, posture, gestion du stress, prévention des blessures.
            </p>
          </div>
        </div>
      </section>

      {/* À propos */}
      <section className="py-20 px-6 max-w-4xl mx-auto text-center bg-[#0D1B2A] text-white">
        <h2 className="text-3xl font-semibold tracking-normal mb-8 text-white flex items-center justify-start gap-3">
          <img
            src={logo}
            className="w-24 h-24 rounded-full p-0 shadow-md ring-4 ring-[#FF6F00] hover:scale-110 transition"
            alt="Bouge En Gang badge à propos"
          />
          À propos
        </h2>

        <p className="mb-4 text-lg">
          <strong>« Bouge En Gang »</strong> est né de l’initiative d’un duo débordant d’énergie positive :{" "}
          <strong>Armelle</strong>, avocate et ancienne joueuse professionnelle de soccer au{" "}
          <strong>Paris Saint‑Germain</strong>, et <strong>Laura</strong>, ancienne cheffe de projet devenue
          ensuite entraineure sportive certifiée.
        </p>

        <p className="mb-4 text-lg">
          Toutes deux ont constaté les impacts négatifs — physiques et mentaux — de la sédentarité en milieu
          professionnel, et ont expérimenté que même quelques minutes d’activité physique par jour suffisent
          pour réduire significativement ces effets.
        </p>

        <p className="mb-4 text-lg">
          Passionnées de sport, elles ont toujours trouvé le moyen de placer une séance de conditionnement
          physique sur l’heure du dîner pour évacuer la pression et rester performantes dans leurs
          responsabilités. Conscientes toutefois que ce n’est pas possible pour tous les employés, elles ont
          décidé d’amener directement les séances <strong>au sein des entreprises</strong>.
        </p>

        <p className="text-lg">
          Devenue entraineure certifiée, <strong>Laura</strong> possède aujourd’hui une solide expérience : elle
          offre déjà des cours collectifs à plusieurs entreprises montréalaises, dont de grands groupes bancaires
          et des acteurs du divertissement interactif.
        </p>
      </section>

      {/* Notre mission */}
      <section className="py-20 px-6 max-w-4xl mx-auto text-center bg-white text-[#0D1B2A]">
        <h2 className="text-3xl font-semibold mb-6 tracking-normal flex items-center justify-center gap-3">
          🎯 Notre mission
        </h2>
        <p className="text-lg mb-4">
          Offrir aux entreprises des séances sportives accessibles, motivantes et sécuritaires afin d’améliorer
          la santé, la cohésion et le mieux‑être des employés.
        </p>
        <p className="text-lg mb-4">
          Bouge En Gang s’engage à rendre l’activité physique simple, flexible et intégrée au quotidien professionnel.
        </p>
        <div className="flex justify-center mt-6">
          <img
            src={logo}
            alt="Équipe Bouge En Gang"
            className="w-40 h-40 rounded-full shadow-md ring-4 ring-[#FF6F00]"
          />
        </div>
      </section>

      {/* Pourquoi nous */}
      <section className="bg-[#F7F7F7] py-20 px-6">
        <h2 className="text-3xl font-semibold tracking-normal text-center mb-12 text-[#0D1B2A] flex items-center justify-center gap-3">
          <img
            src={logo}
            className="w-24 h-24 rounded-full p-0 shadow-md ring-4 ring-[#FF6F00] hover:scale-110 transition"
            alt="Bouge En Gang badge pourquoi"
          />
          Pourquoi Bouge En Gang ?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div className="p-6 bg-[#FFB366] border border-[#FF6F00] rounded-3xl shadow-lg">
            <h4 className="font-semibold tracking-normal text-lg mb-2">
              <span className="bg-white text-[#FF6F00] p-2 rounded-full shadow-md">🚀</span> Productivité
            </h4>
            <p>Des employés plus en forme, plus concentrés et plus motivés.</p>
          </div>
          <div className="p-6 bg-[#FFB366] border border-[#FF6F00] rounded-3xl shadow-lg">
            <h4 className="font-semibold tracking-normal text-lg mb-2">
              <span className="bg-white text-[#FF6F00] p-2 rounded-full shadow-md">👥</span> Cohésion
            </h4>
            <p>Des activités qui renforcent les liens et réduisent le stress.</p>
          </div>
          <div className="p-6 bg-[#FFB366] border border-[#FF6F00] rounded-3xl shadow-lg">
            <h4 className="font-semibold tracking-normal text-lg mb-2">
              <span className="bg-white text-[#FF6F00] p-2 rounded-full shadow-md">🎯</span> Adapté à tous
            </h4>
            <p>Entraineurs certifiés, séances modulables et sécuritaires.</p>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="py-20 px-6 max-w-xl mx-auto text-center">
        <img
          src={logo}
          alt="Bouge En Gang Logo contact"
          className="w-20 mx-auto mb-4 rounded-full p-0 shadow-md ring-4 ring-[#FF6F00]"
        />
        <h2 className="text-3xl font-semibold tracking-normal mb-6 flex items-center justify-center gap-3">
          <img
            src={logo}
            className="w-24 h-24 rounded-full p-0 shadow-md ring-4 ring-[#FF6F00] hover:scale-110 transition"
            alt="Bouge En Gang badge contact"
          />
          Contactez‑nous
        </h2>
        <p className="mb-4">Intéressé à offrir du mieux‑être à vos employés ?</p>
        <p className="mb-2 font-medium">📧 bougeengang@entreprise.com</p>
        <p className="font-medium">📞 514-000-0000</p>
      </section>

      {/* Footer */}
      <footer className="py-6 text-center border-t bg-[#0D1B2A] text-white">
        © {new Date().getFullYear()} Bouge En Gang — Séances sportives en entreprise
      </footer>
    </div>
  );
}