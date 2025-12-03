// src/app/blog/page.tsx

type BlogPost = {
  title: string;
  date: string;
  tag: string;
  summary: string;
  readingTime: string;
};

const posts: BlogPost[] = [
  {
    title: 'Why mathematical models matter in real-world decisions',
    date: 'January 2025',
    tag: 'Mathematical modeling',
    summary:
      'A short reflection on how carefully designed models help us reason about uncertainty, test scenarios, and communicate trade‑offs to non‑experts.',
    readingTime: '6 min read',
  },
  {
    title: 'Teaching analysis to build intuition, not fear',
    date: 'December 2024',
    tag: 'Teaching & pedagogy',
    summary:
      'Thoughts on guiding students from epsilon‑delta definitions to a more intuitive feeling for limits, continuity, and convergence.',
    readingTime: '5 min read',
  },
  {
    title: 'Connecting topology with data science',
    date: 'October 2024',
    tag: 'Topology & data',
    summary:
      'An informal note on how ideas from topology and compactness shape the way we think about function spaces, optimization, and learning algorithms.',
    readingTime: '7 min read',
  },
];

export default function BlogPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 pb-16 pt-10 space-y-8">
      <header className="space-y-3">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Notes &amp; reflections
        </h1>
        <p className="text-sm leading-relaxed text-slate-300">
          Occasional writing on research, teaching, and how abstract mathematics
          connects back to real problems. These short pieces are meant to be
          readable for motivated students and colleagues from nearby fields.
        </p>
      </header>

      <section className="space-y-4">
        {posts.map((post) => (
          <article
            key={post.title}
            className="rounded-xl border border-slate-800 bg-slate-950/60 p-5 hover:border-slate-700 transition-colors"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg font-semibold text-slate-100">
                {post.title}
              </h2>
              <span className="text-[11px] text-slate-400">
                {post.date} • {post.readingTime}
              </span>
            </div>

            <p className="mt-2 inline-flex items-center rounded-full bg-slate-900 px-3 py-1 text-[11px] text-blue-300">
              {post.tag}
            </p>

            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              {post.summary}
            </p>

            <button
              type="button"
              className="mt-3 text-xs font-medium text-blue-300 hover:text-blue-200"
              onClick={() => {
                alert(
                  'This is a static blog list. Later you can replace it with real posts or a dynamic blog system.'
                );
              }}
            >
              Read more (coming soon)
            </button>
          </article>
        ))}
      </section>
    </div>
  );
}
