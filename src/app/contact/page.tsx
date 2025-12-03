// src/app/contact/page.tsx
'use client';

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 pb-16 pt-10 space-y-10">
      <header className="space-y-3">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Get in touch
        </h1>
        <p className="text-sm leading-relaxed text-slate-300">
          For questions about research, collaborations, or teaching
          opportunities, feel free to reach out. Short, focused messages with a
          clear subject make it easier to respond thoughtfully.
        </p>
      </header>

      <section className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4">
          <h2 className="text-sm font-semibold text-slate-100">Email</h2>
          <p className="mt-1 text-xs text-slate-300">
            Best for detailed discussions about research or supervision.
          </p>
          <a
            href="mailto:star2025@tamu.edu"
            className="mt-3 inline-block text-xs font-medium text-blue-300 hover:text-blue-200"
          >
            star2025@tamu.edu
          </a>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4">
          <h2 className="text-sm font-semibold text-slate-100">LinkedIn</h2>
          <p className="mt-1 text-xs text-slate-300">
            Good for professional networking, conference connections,
            and mentoring questions.
          </p>
          <a
            href="https://linkedin.com/in/taraps"
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-block text-xs font-medium text-blue-300 hover:text-blue-200"
          >
            linkedin.com/in/taraps
          </a>
        </div>
      </section>

      <section className="rounded-xl border border-slate-800 bg-slate-950/70 p-5">
        <h2 className="text-sm font-semibold text-slate-100">
          Contact form (demo)
        </h2>
        <p className="mt-1 text-xs text-slate-400">
          This example shows how a form would behave in the browser. To actually
          send emails, connect it to an API or email service later.
        </p>

        <form
          className="mt-4 space-y-4"
          onSubmit={(event) => {
            event.preventDefault();
            alert(
              'Demo form submitted. Replace this alert with a real request when you are ready.'
            );
          }}
        >
          <div className="space-y-1 text-xs">
            <label htmlFor="name" className="block text-slate-200">
              Name
            </label>
            <input
              id="name"
              name="name"
              className="w-full rounded-md border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-slate-100 outline-none focus:border-blue-500"
              placeholder="Your full name"
            />
          </div>

          <div className="space-y-1 text-xs">
            <label htmlFor="email" className="block text-slate-200">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              className="w-full rounded-md border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-slate-100 outline-none focus:border-blue-500"
              placeholder="you@example.com"
            />
          </div>

          <div className="space-y-1 text-xs">
            <label htmlFor="subject" className="block text-slate-200">
              Subject
            </label>
            <input
              id="subject"
              name="subject"
              className="w-full rounded-md border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-slate-100 outline-none focus:border-blue-500"
              placeholder="Collaboration, supervision, question…"
            />
          </div>

          <div className="space-y-1 text-xs">
            <label htmlFor="message" className="block text-slate-200">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              className="w-full rounded-md border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-slate-100 outline-none focus:border-blue-500"
              placeholder="Briefly describe what you would like to discuss."
            />
          </div>

          <button
            type="submit"
            className="mt-2 rounded-full bg-blue-500 px-5 py-2 text-xs font-medium text-white hover:bg-blue-400 transition-colors"
          >
            Send (demo)
          </button>
        </form>
      </section>
    </div>
  );
}
