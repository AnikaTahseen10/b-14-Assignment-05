const projects = [
  {
    title: 'SaaS Dashboard',
    stack: 'React · TypeScript · Tailwind CSS · PostgreSQL',
    text: 'An analytics dashboard with role-based access, charts, and exportable reports.',
  },
  {
    title: 'E-commerce Storefront',
    stack: 'Next.js · Node.js · Redis · Docker',
    text: 'A server-rendered shop with cached catalog queries and containerized deployment.',
  },
  {
    title: 'Realtime Chat App',
    stack: 'Svelte · Node.js · Redis',
    text: 'A low-latency messaging app using pub/sub channels and presence tracking.',
  },
]

const InfoSections = () => (
  <>
    <section id="projects" className="bg-slate-50/60">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
          Stacks in <span className="text-brand-gradient">Action</span>
        </h2>
        <p className="mt-2 text-sm text-slate-500">
          Real-world project types and the technology combinations that power them.
        </p>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {projects.map((p) => (
            <div key={p.title} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <h3 className="font-bold text-slate-900">{p.title}</h3>
              <p className="mt-1 text-xs font-medium text-pink-600">{p.stack}</p>
              <p className="mt-3 text-sm leading-relaxed text-slate-500">{p.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section id="about">
      <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
          About <span className="text-brand-gradient">Dev Stack</span>
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
          Choosing a stack shouldn't mean opening twenty tabs. Dev Stack brings
          ratings, difficulty levels, and categories for popular technologies into
          one place, so you can compare your options and assemble a stack that
          matches your project and your experience.
        </p>
      </div>
    </section>

    <section id="contact" className="bg-slate-50/60">
      <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">Get in Touch</h2>
        <p className="mt-3 text-sm text-slate-600">
          Have a suggestion for a technology we should add? Send us a note.
        </p>
        <a
          href="mailto:hello@devstack.dev"
          className="btn-gradient mt-6 inline-block rounded-full px-6 py-3 text-sm font-semibold"
        >
          hello@devstack.dev
        </a>
      </div>
    </section>
  </>
)

export default InfoSections