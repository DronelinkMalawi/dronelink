import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Play,
  Radar,
  ShieldCheck,
  LockKeyhole,
  Database,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useSiteSettings } from '@/contexts/SiteSettingsContext';
import heroDrone from '@/assets/hero-drone.jpg';

const HeroSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const { settings } = useSiteSettings();

  useEffect(() => setIsVisible(true), []);

  const stats = [
    { value: settings.stat_1_value, label: settings.stat_1_label },
    { value: settings.stat_2_value, label: settings.stat_2_label },
    { value: settings.stat_3_value, label: settings.stat_3_label },
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden bg-slate-950 pt-20"
      aria-label="Hero"
    >
      {/* Ambient background */}
      <div className="absolute inset-0" aria-hidden>
        <div className="absolute inset-0 bg-[radial-gradient(120%_120%_at_80%_-10%,rgba(14,165,233,0.18),transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(80%_80%_at_0%_110%,rgba(34,211,238,0.12),transparent_60%)]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-8 grid lg:grid-cols-12 gap-12 lg:gap-16 py-20 items-center">
        {/* Text column */}
        <div className="lg:col-span-6">
          <div
            className={`inline-flex items-center gap-3 transition-all duration-700 ease-out ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            <span className="h-px w-10 bg-cyan-400/70" aria-hidden />
            <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.28em] text-cyan-300/90">
              <Radar className="w-3.5 h-3.5" aria-hidden />
              {settings.company_tagline}
            </span>
          </div>

          <h1
            className={`mt-8 text-5xl sm:text-6xl lg:text-[4.5rem] font-bold text-white tracking-tight leading-[1.02] transition-all duration-700 delay-100 ease-out ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            {settings.hero_title_1}{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-cyan-300 to-sky-400">
              {settings.hero_title_highlight}
            </span>
          </h1>

          <p
            className={`mt-7 text-lg md:text-xl text-slate-300/90 max-w-xl leading-relaxed transition-all duration-700 delay-200 ease-out ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            {settings.hero_subtitle}
          </p>
          <a
            href="#security"
            className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-cyan-200 transition-colors hover:text-white"
          >
            <ShieldCheck className="h-4 w-4" aria-hidden />
            Security and privacy are part of the brief
            <ArrowRight className="h-3.5 w-3.5" aria-hidden />
          </a>

          <div
            className={`mt-10 flex flex-col sm:flex-row items-start sm:items-center gap-4 transition-all duration-700 delay-300 ease-out ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <Link to="/services" aria-label="Explore solutions">
              <Button size="lg" className="group px-9 bg-cyan-500 text-slate-950 hover:bg-cyan-400 shadow-lg shadow-cyan-500/25">
                <span className="flex items-center">
                  {settings.hero_cta_primary}
                  <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Button>
            </Link>
            <Link to="/demo" aria-label="Watch demo">
              <Button size="lg" variant="outline" className="px-9 border border-white/15 text-white hover:bg-slate-800/70 hover:border-white/25">
                <Play className="w-4 h-4 mr-2" />
                {settings.hero_cta_secondary}
              </Button>
            </Link>
          </div>

          {/* Stats band */}
          <div
            className={`mt-14 grid grid-cols-3 gap-8 border-t border-white/10 pt-10 max-w-xl transition-all duration-700 delay-400 ease-out ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            {stats.map((stat) => (
              <div key={stat.label} className="text-left">
                <div className="text-3xl md:text-4xl font-bold text-white tracking-tight">{stat.value}</div>
                <div className="mt-1.5 text-xs sm:text-sm text-slate-400 uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Real mission imagery with security details grounded in the application */}
        <div
          className={`lg:col-span-6 transition-all duration-700 delay-300 ease-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-slate-900/70 shadow-2xl shadow-black/30">
            <div className="relative aspect-[4/3] sm:aspect-[16/10]">
              <img
                src={heroDrone}
                alt="Drone surveying farmland at sunset"
                className="absolute inset-0 h-full w-full object-cover"
                fetchPriority="high"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/15 to-slate-950/10" />
              <div className="absolute inset-x-0 top-0 flex items-center justify-between gap-4 p-5 sm:p-7">
                <span className="inline-flex items-center gap-2 border border-white/20 bg-slate-950/55 px-3 py-2 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
                  <ShieldCheck className="h-4 w-4 text-cyan-300" aria-hidden />
                  Security matters
                </span>
                <span className="text-xs font-medium uppercase tracking-wider text-white/80">{settings.company_name}</span>
              </div>
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan-300">From flight planning to delivery</p>
                <h2 className="mt-2 max-w-lg text-2xl font-semibold leading-tight text-white sm:text-3xl">
                  Good data starts with responsible operations.
                </h2>
              </div>
            </div>
            <div className="grid gap-4 p-5 sm:grid-cols-2 sm:p-6">
              <div className="flex items-start gap-3">
                <LockKeyhole className="mt-0.5 h-5 w-5 shrink-0 text-cyan-300" aria-hidden />
                <div>
                  <p className="text-sm font-semibold text-white">Verified admin access</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">Protected sessions are checked against the authentication server.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Database className="mt-0.5 h-5 w-5 shrink-0 text-cyan-300" aria-hidden />
                <div>
                  <p className="text-sm font-semibold text-white">Database access rules</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">Public site settings are limited by row-level security policies.</p>
                </div>
              </div>
            </div>
          </div>
      </div>
      </div>
    </section>
  );
};

export default HeroSection;