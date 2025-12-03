export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 pb-16 pt-10 space-y-12">
      <section>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          About Tara Prasad Sharma
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-300">
          Tara is a Ph.D. student in Mathematics at Texas A&amp;M University
          with a strong background in pure and applied mathematics. His work
          focuses on building mathematical and statistical models that explain
          complex biological and real‑world systems.
        </p>
        <p className="mt-2 text-sm leading-relaxed text-slate-300">
          He enjoys connecting rigorous theory with practical questions, whether
          that means studying compactness in topology, analyzing data from
          experiments, or designing models that help scientists reason about
          uncertainty.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-slate-100">Research interests</h2>
        <ul className="list-disc pl-5 text-sm text-slate-300 space-y-1">
          <li>Mathematical biology and biostatistics</li>
          <li>Data science and computational modeling</li>
          <li>Functional analysis and algebraic topology</li>
          <li>Bridging rigorous proofs with numerical experimentation</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-slate-100">Education</h2>
        <ul className="space-y-2 text-sm text-slate-300">
          <li>
            <span className="font-semibold">Ph.D. in Mathematics</span>, Texas A&amp;M University
            – focus on data‑driven modeling.
          </li>
          <li>
            <span className="font-semibold">M.Sc. in Mathematics</span>, Sikkim University –
            thesis on Stone–Čech compactification and its applications.
          </li>
          <li>
            <span className="font-semibold">B.Ed. in Mathematics</span>, Sikkim University.
          </li>
          <li>
            <span className="font-semibold">B.Sc. (Hons) in Mathematics</span>, Sikkim University.
          </li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-slate-100">Teaching & mentoring</h2>
        <p className="text-sm text-slate-300">
          Tara has taught mathematics at multiple levels, from secondary school
          to undergraduate courses. He has guided students through algebra,
          analysis, calculus, and topology, with a focus on intuitive
          explanations and problem‑solving strategies that build long‑term
          confidence.
        </p>
        <p className="text-sm text-slate-300">
          Outside formal classrooms, he regularly mentors students preparing for
          competitive exams and higher studies in mathematics, helping them
          connect abstract concepts with exam‑oriented practice.
        </p>
      </section>
    </div>
  );
}
