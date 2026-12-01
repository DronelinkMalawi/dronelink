import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Link } from 'react-router-dom';
import { ArrowLeft, Mail, ShieldCheck } from 'lucide-react';
import { useSiteSettings } from '@/contexts/SiteSettingsContext';

const PrivacyPolicy = () => {
  const { settings } = useSiteSettings();

  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />
      <main className="mx-auto max-w-5xl px-6 pb-24 pt-32 lg:px-8">
        <Link to="/" className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 transition-colors hover:text-white">
          <ArrowLeft className="h-4 w-4" aria-hidden />
          Back to home
        </Link>
        <div className="mt-10 max-w-3xl">
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-cyan-300">
            <ShieldCheck className="h-4 w-4" aria-hidden />
            Privacy &amp; project data
          </p>
          <h1 className="mt-5 text-4xl font-semibold leading-tight text-white sm:text-5xl">Privacy Policy</h1>
          <div className="mt-8 border-l-2 border-cyan-400/70 bg-slate-900/60 px-5 py-4 sm:px-6">
            <p className="text-sm font-semibold text-white">This page is being updated.</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              We are preparing a complete privacy notice and do not want to publish generic wording that misrepresents how project information is handled.
            </p>
          </div>
          <p className="mt-8 text-base leading-relaxed text-slate-300">
            Before sharing personal or sensitive project information, contact our team. We can discuss what information is needed for your work, who should receive the outputs, and expectations for delivery and retention.
          </p>
          <a
            href={`mailto:${settings.contact_email}`}
            className="mt-7 inline-flex items-center gap-2 border border-cyan-400/30 bg-cyan-400/10 px-4 py-3 text-sm font-semibold text-cyan-200 transition-colors hover:bg-cyan-400/15"
          >
            <Mail className="h-4 w-4" aria-hidden />
            Contact {settings.company_name}
          </a>
          <p className="mt-4 text-xs text-slate-500">{settings.contact_email}</p>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default PrivacyPolicy;