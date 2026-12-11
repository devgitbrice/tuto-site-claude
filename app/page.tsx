// Adresse utilisée par le bouton « Me contacter » : remplacez-la par la vôtre.
const CONTACT_EMAIL = "contact@exemple.com";

export default function Home() {
  return (
    <main className="relative flex flex-1 items-center justify-center overflow-hidden bg-gradient-to-br from-[#0b1a3a] via-[#1e2a5a] to-[#f97316] px-6 py-24 font-sans text-white">
      {/* Halos lumineux décoratifs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full bg-blue-500/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -bottom-24 h-[28rem] w-[28rem] rounded-full bg-orange-400/40 blur-3xl"
      />

      <div className="relative z-10 flex max-w-4xl flex-col items-center gap-8 text-center">
        <span className="rounded-full border border-white/20 bg-white/10 px-4 py-1 text-sm font-medium tracking-wide backdrop-blur">
          Intelligence artificielle · Formation
        </span>

        <h1 className="text-4xl leading-tight font-extrabold tracking-tight sm:text-6xl lg:text-7xl">
          Bienvenue sur mon site créé avec{" "}
          <span className="bg-gradient-to-r from-orange-300 to-orange-500 bg-clip-text text-transparent">
            Claude
          </span>
        </h1>

        <p className="max-w-2xl text-lg text-white/80 sm:text-2xl">
          Formations IA par Brice Matter
        </p>

        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="mt-4 inline-flex h-14 items-center justify-center rounded-full bg-orange-500 px-10 text-lg font-semibold text-white shadow-lg shadow-orange-500/30 transition hover:-translate-y-0.5 hover:bg-orange-400 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          Me contacter
        </a>
      </div>
    </main>
  );
}
