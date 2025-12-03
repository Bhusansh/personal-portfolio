// src/app/projects/page.tsx

type Project = {
  title: string;
  period: string;
  role: string;
  stack: string[];
  summary: string;
  details: string;
};

const projects: Project[] = [
  {
    title: 'Modeling Population Dynamics in Infectious Diseases',
    period: '2024 – Ongoing',
    role: 'Lead researcher',
    stack: ['Mathematical biology', 'Differential equations', 'Python'],
    summary:
      'Explores how small changes in parameters influence long‑term behaviour of disease outbreaks.',
    details:
      'Built compartmental models to study transmission under different intervention strategies. Calibrated parameters using synthetic data and compared stability properties of equilibria to understand how control policies affect persistence or extinction of the disease.',
  },
  {
    title: 'Topology and Stone–Čech Compactification',
    period: '2022 – 2023',
    role: 'M.Sc. thesis project',
    stack: ['Topology', 'Functional analysis', 'LaTeX'],
    summary:
      'Investigated the universal property of βX and its role in analysis and algebraic topology.',
    details:
      'Studied compactification of discrete spaces and analyzed how βX interacts with continuous maps. Wrote a formal thesis in LaTeX, focusing on clear exposition and carefully structured proofs aimed at advanced undergraduates.',
  },
  {
    title: 'Concept‑Focused Mathematics Teaching Materials',
    period: '2017 – 2022',
    role: 'Designer & educator',
    stack: ['Teaching', 'Curriculum design', 'Assessment'],
    summary:
      'Developed problem sets and lesson plans that connect rigorous proofs with intuitive pictures.',
    details:
      'Designed worksheets, visual explanations, and graded exercises for algebra, calculus, and real analysis. The goal was to help students move from procedural exam preparation toward deeper structural understanding of mathematics.',
  },
];

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 pb-16 pt-10 space-y-10">
      <header className="space-y-3">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Research &amp; projects
        </h1>
        <p className="text-sm leading-relaxed text-slate-300">
          A selection of work that sits at the intersection of mathematical
          theory, data‑driven modeling, and teaching. Each project reflects a
          balance between rigorous reasoning and practical questions that arise
          in real systems or classrooms.
        </p>
      </header>

      <section className="space-y-5">
        {projects.map((project) => (
          <article
            key={project.title}
            className="rounded-xl border border-slate-800 bg-slate-950/60 p-5 shadow-sm hover:border-slate-700 transition-colors"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg font-semibold text-slate-100">
                {project.title}
              </h2>
              <span className="text-xs text-slate-400">{project.period}</span>
            </div>

            <p className="mt-1 text-xs font-medium text-blue-300">
              {project.role}
            </p>

            <p className="mt-3 text-sm text-slate-300">
              {project.summary}
            </p>

            <p className="mt-2 text-xs leading-relaxed text-slate-400">
              {project.details}
            </p>

            <div className="mt-3 flex flex-wrap gap-2">
              {project.stack.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-slate-700 bg-slate-900/70 px-3 py-1 text-[11px] text-slate-200"
                >
                  {tag}
                </span>
              ))}
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
