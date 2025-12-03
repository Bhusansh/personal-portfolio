export default function HomePage() {
  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-16 px-4 pb-16 pt-10">
      <section className="grid gap-10 md:grid-cols-[3fr,2fr] md:items-center">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-blue-400">
            Mathematics · Data Science · Biology
          </p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-purple-400 bg-clip-text text-transparent">
              Ph.D. student in Mathematics
            </span>
            <span className="block text-slate-100 mt-2">
              exploring data‑driven models of real‑world systems.
            </span>
          </h1>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-slate-300">
            Passionate about mathematical biology, biostatistics, and
            computational modeling. This portfolio shares research, teaching
            experience, and projects built at the intersection of theory and
            applications.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href="/projects"
              className="rounded-full bg-blue-500 px-5 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-400 transition-colors"
            >
              View projects
            </a>
            <a
              href="/about"
              className="rounded-full border border-slate-700 px-5 py-2 text-sm font-medium text-slate-100 hover:bg-slate-800/60 transition-colors"
            >
              About & CV
            </a>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900 to-slate-950 p-5 shadow-lg">
          <h2 className="text-sm font-semibold text-slate-100">
            Snapshot
          </h2>
          <dl className="mt-4 space-y-3 text-xs text-slate-300">
            <div className="flex justify-between gap-4">
              <dt className="text-slate-400">Current</dt>
              <dd className="text-right">Ph.D. Mathematics, Texas A&amp;M University</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-slate-400">Interests</dt>
              <dd className="text-right">
                Mathematical biology, data science, functional analysis
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-slate-400">Experience</dt>
              <dd className="text-right">10+ years teaching and mentoring students</dd>
            </div>
          </dl>
        </div>
      </section>
    </div>
  );
}
