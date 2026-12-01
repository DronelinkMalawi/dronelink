import { Link } from 'react-router-dom';
import { ArrowRight, Database, Eye, FileKey2, ShieldCheck } from 'lucide-react';

const dataPrinciples = [
  {
    icon: Eye,
    title: 'Define the scope',
    description: 'Agree on the area and information needed before data is collected.',
  },
  {
    icon: FileKey2,
    title: 'Plan who receives it',
    description: 'Be clear about who should have access to imagery, maps and reports.',
  },
  {
    icon: Database,
    title: 'Set delivery expectations',
    description: 'Discuss delivery and how long working files are needed for the project.',
  },
];

const SecuritySection = () => (
  <section id="security" className="border-y border-white/10 bg-slate-900/50 py-20 sm:py-24">
    <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
      <div className="lg:col-span-5">
        <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-cyan-300">
          <ShieldCheck className="h-4 w-4" aria-hidden />
          Security &amp; privacy
        </p>
        <h2 className="mt-5 max-w-xl text-3xl font-semibold leading-tight text-white sm:text-4xl">
          Trust is built into the brief, not added at the end.
        </h2>
        <p className="mt-5 max-w-lg text-base leading-relaxed text-slate-300">
          Aerial data can reveal sensitive details about land, assets and operations. Start with clear decisions about what is collected, who needs it and how it will be delivered.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          <Link to="/get-quote" className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 transition-colors hover:text-cyan-200">
            Discuss a project
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          <Link to="/privacy-policy" className="text-sm font-medium text-slate-300 underline decoration-white/20 underline-offset-4 transition-colors hover:text-white">
            Privacy information
          </Link>
        </div>
      </div>

      <div className="lg:col-span-7">
        <ol className="divide-y divide-white/10 border-y border-white/10">
          {dataPrinciples.map(({ icon: Icon, title, description }, index) => (
            <li key={title} className="grid gap-3 py-5 sm:grid-cols-[2.5rem_1fr] sm:gap-5">
              <div className="flex items-center gap-3 sm:block">
                <span className="font-mono text-xs text-slate-500">0{index + 1}</span>
                <Icon className="h-5 w-5 text-cyan-300" aria-hidden />
              </div>
              <div>
                <h3 className="text-base font-semibold text-white">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-400">{description}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="flex gap-3 border-l-2 border-cyan-400/70 pl-4">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" aria-hidden />
            <p className="text-xs leading-relaxed text-slate-400">Admin sessions are verified with the authentication server.</p>
          </div>
          <div className="flex gap-3 border-l-2 border-cyan-400/70 pl-4">
            <Database className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" aria-hidden />
            <p className="text-xs leading-relaxed text-slate-400">Public site settings are filtered by database row-level security.</p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default SecuritySection;