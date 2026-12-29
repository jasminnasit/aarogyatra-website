import React from 'react';
import { 
  Stethoscope, MessageCircle, FileText, CalendarCheck, Plane, HeartHandshake, 
  ShieldCheck, Award, Heart, CheckCircle2, ArrowRight, UserCheck, DollarSign,
  Sparkles, Building2, ChevronRight, Smile, Scissors, HelpCircle
} from 'lucide-react';
import TrustStrip from '../components/TrustStrip';
import { treatmentsData } from '../data/treatmentsData';
import { getPathForRoute } from '../utils/routes';
import { useLanguage } from '../i18n/LanguageContext';

export default function HomePage({ setActivePage, setSelectedSpecialtyId }) {
  const { t } = useLanguage();
  const steps = [
    {
      num: "01",
      title: t.how.s1Title,
      desc: t.how.s1Desc,
      icon: FileText
    },
    {
      num: "02",
      title: t.how.s2Title,
      desc: t.how.s2Desc,
      icon: CalendarCheck
    },
    {
      num: "03",
      title: t.how.s3Title,
      desc: t.how.s3Desc,
      icon: Plane
    },
    {
      num: "04",
      title: t.how.s4Title,
      desc: t.how.s4Desc,
      icon: HeartHandshake
    }
  ];

  const hospitalCategoryCards = [
    {
      title: t.hosp.c1Title,
      desc: t.hosp.c1Desc,
      icon: Award,
      badge: t.hosp.c1Badge
    },
    {
      title: t.hosp.c2Title,
      desc: t.hosp.c2Desc,
      icon: Building2,
      badge: t.hosp.c2Badge
    },
    {
      title: t.hosp.c3Title,
      desc: t.hosp.c3Desc,
      icon: DollarSign,
      badge: t.hosp.c3Badge
    }
  ];

  const handleSelectSpecialty = (id) => {
    setSelectedSpecialtyId(id);
  };

  const primaryWhatsapp = "https://wa.me/917433928339?text=Hello%20Aarogyatra%20Global%20Care,%20I%20would%20like%20a%20free%20medical%20opinion.";

  return (
    <div className="space-y-20 pb-16">
      
      {/* HERO SECTION */}
      <section className="relative overflow-hidden pt-12 lg:pt-20 pb-16 lg:pb-24 hero-radial-bg">
        {/* Decorative Blurred Shapes */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-teal-200/40 to-cyan-200/30 rounded-full blur-3xl -z-10"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Hero Text */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 text-teal-300 text-xs font-semibold tracking-wide shadow-md">
                <Sparkles className="w-3.5 h-3.5 text-teal-400" />
                <span>{t.hero.badge}</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.15] font-outfit">
                {t.hero.h1}
              </h1>

              <p className="text-lg sm:text-xl font-semibold text-teal-800 leading-snug max-w-2xl mx-auto lg:mx-0">
                {t.hero.lead}
              </p>

              <p className="text-base sm:text-lg text-slate-600 font-normal leading-relaxed max-w-2xl mx-auto lg:mx-0">
                {t.hero.body}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                <a
                  href={getPathForRoute('treatments')}
                  onClick={(e) => { e.preventDefault(); setActivePage('treatments'); }}
                  className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-700 hover:to-teal-800 text-white font-bold text-base rounded-2xl shadow-lg shadow-teal-600/30 hover:shadow-xl transition-all active:scale-95 flex items-center justify-center gap-2"
                >
                  <Stethoscope className="w-5 h-5" />
                  <span>{t.hero.ctaPrimary}</span>
                </a>

                <a
                  href={primaryWhatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full sm:w-auto px-8 py-4 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-base rounded-2xl shadow-lg shadow-emerald-700/25 transition-all active:scale-95 flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-5 h-5 fill-white/20" />
                  <span>{t.hero.ctaSecondary}</span>
                </a>
              </div>

              {/* Founder Doctors Badge */}
              <div className="pt-4 flex items-center justify-center lg:justify-start gap-4 text-xs text-slate-600">
                <div className="flex -space-x-2">
                  <div className="w-9 h-9 rounded-full bg-teal-700 text-white font-bold flex items-center justify-center ring-2 ring-white text-[10px]">
                    DR
                  </div>
                  <div className="w-9 h-9 rounded-full bg-slate-800 text-white font-bold flex items-center justify-center ring-2 ring-white text-[10px]">
                    NS
                  </div>
                </div>
                <div>
                  <span className="font-bold text-slate-900">Dr. Dhyani Rathi (BHMS, MHA, FMC) & Dr. Nensi Savani (BDS, MHA)</span>
                  <p className="text-slate-500">{t.hero.foundersRole}</p>
                </div>
              </div>

            </div>

            {/* Hero Visual Card */}
            <div className="lg:col-span-5">
              <div className="relative">
                <div className="absolute -inset-1 bg-gradient-to-r from-teal-500 to-cyan-500 rounded-3xl blur-lg opacity-40"></div>
                <div className="relative bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-200/80 space-y-6">
                  
                  <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-teal-700">{t.hero.promiseEyebrow}</span>
                      <h2 className="text-xl font-bold text-slate-900 font-outfit">{t.hero.promiseTitle}</h2>
                    </div>
                    <span className="w-10 h-10 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center">
                      <ShieldCheck className="w-6 h-6" />
                    </span>
                  </div>

                  <div className="space-y-4 text-sm text-slate-600">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                      <span><strong>{t.hero.promise1Title}</strong> {t.hero.promise1Desc}</span>
                    </div>

                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                      <span><strong>{t.hero.promise2Title}</strong> {t.hero.promise2Desc}</span>
                    </div>

                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                      <span><strong>{t.hero.promise3Title}</strong> {t.hero.promise3Desc}</span>
                    </div>

                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                      <span><strong>{t.hero.promise4Title}</strong> {t.hero.promise4Desc}</span>
                    </div>
                  </div>

                  <div className="pt-2">
                    <button
                      onClick={() => { setActivePage('free-opinion'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                      className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm rounded-xl transition-colors flex items-center justify-center gap-2"
                    >
                      <span>{t.hero.promiseCta}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>

                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <TrustStrip />

      {/* HOW IT WORKS (4 STEPS) */}
      <section id="how-it-works-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-3 py-1 rounded-full">
            {t.how.badge}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-outfit mt-3">
            {t.how.title}
          </h2>
          <p className="text-slate-600 mt-2 text-base">
            {t.how.sub}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div 
                key={idx} 
                className="bg-white rounded-3xl p-6 shadow-lg border border-slate-200/80 hover:shadow-xl hover:border-teal-300 transition-all duration-300 relative group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-3xl font-black text-slate-500 font-outfit group-hover:text-teal-700 transition-colors">
                      {step.num}
                    </span>
                    <div className="w-12 h-12 rounded-2xl bg-teal-50 text-teal-700 flex items-center justify-center group-hover:bg-teal-700 group-hover:text-white transition-all">
                      <Icon className="w-6 h-6 stroke-[2]" />
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 font-outfit mb-2">
                    {step.title}
                  </h3>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-sm font-semibold">
          <a
            href={getPathForRoute('patient-journey')}
            onClick={(e) => { e.preventDefault(); setActivePage('patient-journey'); }}
            className="inline-flex items-center gap-1.5 text-teal-700 hover:text-teal-800 underline decoration-teal-500/50 underline-offset-4"
          >
            <span>{t.how.linkJourney}</span>
            <ArrowRight className="w-4 h-4" />
          </a>
          <span className="text-slate-300" aria-hidden="true">|</span>
          <a
            href={getPathForRoute('faqs')}
            onClick={(e) => { e.preventDefault(); setActivePage('faqs'); }}
            className="inline-flex items-center gap-1.5 text-teal-700 hover:text-teal-800 underline decoration-teal-500/50 underline-offset-4"
          >
            <span>{t.how.linkFaqs}</span>
            <ArrowRight className="w-4 h-4" />
          </a>
          <span className="text-slate-300" aria-hidden="true">|</span>
          <a
            href={getPathForRoute('contact')}
            onClick={(e) => { e.preventDefault(); setActivePage('contact'); }}
            className="inline-flex items-center gap-1.5 text-teal-700 hover:text-teal-800 underline decoration-teal-500/50 underline-offset-4"
          >
            <span>{t.how.linkContact}</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>

      {/* TREATMENTS WE FACILITATE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-3 py-1 rounded-full">
              {t.spec.badge}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-outfit mt-2">
              {t.spec.title}
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2 leading-relaxed">
              {t.spec.sub}
            </p>
          </div>

          <a
            href={getPathForRoute('treatments')}
            onClick={(e) => { e.preventDefault(); setActivePage('treatments'); }}
            className="inline-flex items-center gap-2 text-sm font-bold text-teal-700 hover:text-teal-800 transition-colors shrink-0"
          >
            <span>{t.spec.viewAll}</span>
            <ChevronRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {treatmentsData.map((treatment) => (
            <a
              key={treatment.id}
              href={getPathForRoute('specialty-detail', treatment.id)}
              onClick={(e) => { e.preventDefault(); handleSelectSpecialty(treatment.id); }}
              className="bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-md hover:shadow-xl hover:border-teal-400 transition-all cursor-pointer group flex flex-col justify-between"
            >
              <div className="relative h-44 overflow-hidden">
                <img
                  src={treatment.heroImage}
                  alt={`${treatment.pageTitle || treatment.title} - ${treatment.tagline}`}
                  width="640"
                  height="352"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent"></div>
                <span className="absolute bottom-3 left-3 text-white font-bold text-lg font-outfit leading-tight">
                  {treatment.title}
                </span>
              </div>

              <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                  {treatment.shortDesc}
                </p>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-teal-700 group-hover:text-teal-800">
                  <span>{t.spec.explore}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* DON'T SEE YOUR TREATMENT? BOX */}
        <div className="bg-gradient-to-r from-teal-900 to-slate-900 text-white rounded-3xl p-8 border border-teal-500/30 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl text-center md:text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-teal-500/20 text-teal-300 text-xs font-semibold rounded-full border border-teal-500/30">
              <HelpCircle className="w-3.5 h-3.5" />
              {t.spec.unlistedBadge}
            </div>
            <h3 className="text-2xl font-bold font-outfit text-white">
              {t.spec.unlistedTitle}
            </h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              {t.spec.unlistedDesc}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto shrink-0">
            <button
              onClick={() => { setActivePage('free-opinion'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="w-full sm:w-auto px-6 py-3.5 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-md"
            >
              {t.spec.unlistedCta}
            </button>
            <a
              href={primaryWhatsapp}
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto px-6 py-3.5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-md flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4 fill-white/20" />
              <span>{t.spec.askWhatsapp}</span>
            </a>
          </div>
        </div>
      </section>

      {/* HOSPITALS & PACKAGES SECTION */}
      <section className="bg-slate-900 text-white py-16 border-y border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-teal-400 bg-teal-500/10 px-3.5 py-1.5 rounded-full border border-teal-500/20">
              {t.hosp.badge}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-outfit text-white">
              {t.hosp.title}
            </h2>
            <p className="text-slate-300 text-base leading-relaxed">
              {t.hosp.sub}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {hospitalCategoryCards.map((card, idx) => {
              const Icon = card.icon;
              return (
                <div key={idx} className="bg-slate-800/90 rounded-3xl p-8 border border-slate-700/80 hover:border-teal-400 transition-all space-y-4 flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="w-12 h-12 rounded-2xl bg-teal-500/20 text-teal-300 flex items-center justify-center">
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="text-[11px] font-bold uppercase tracking-wider bg-slate-700 text-teal-300 px-2.5 py-1 rounded-full border border-slate-600">
                        {card.badge}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-white font-outfit">
                      {card.title}
                    </h3>
                    <p className="text-sm text-slate-300 leading-relaxed font-normal">
                      {card.desc}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-700/60">
                    <button
                      onClick={() => { setActivePage('free-opinion'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                      className="text-xs font-semibold text-teal-400 hover:text-teal-300 flex items-center gap-1.5"
                    >
                      <span>{t.hosp.quoteCta}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* ABOUT US PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          <div className="lg:col-span-8 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-3 py-1 rounded-full">
              {t.about.badge}
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900 font-outfit">
              {t.about.title}
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              {t.about.quote}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
                <span className="font-bold text-slate-900 block text-base font-outfit">Dr. Dhyani Rathi</span>
                <span className="text-xs font-semibold text-teal-700 block">BHMS, MHA, FMC</span>
                <p className="text-xs text-slate-600">{t.about.role}</p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
                <span className="font-bold text-slate-900 block text-base font-outfit">Dr. Nensi Savani</span>
                <span className="text-xs font-semibold text-teal-700 block">BDS, MHA</span>
                <p className="text-xs text-slate-600">{t.about.role}</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col justify-center gap-3 bg-teal-50 p-6 rounded-2xl border border-teal-200 text-center">
            <h3 className="text-sm font-bold text-slate-900 font-outfit">{t.about.regTitle}</h3>
            <p className="text-xs text-slate-600">Aarogyatra Global Care LLP<br />LLPIN: ACZ-7789<br />Modasa, Sabarkantha, Gujarat, India</p>
            <a
              href={getPathForRoute('about-us')}
              onClick={(e) => { e.preventDefault(); setActivePage('about-us'); }}
              className="mt-2 w-full py-2.5 bg-teal-700 hover:bg-teal-800 text-white font-semibold text-xs rounded-xl shadow-xs block"
            >
              {t.about.readStory}
            </a>
          </div>

        </div>
      </section>

      {/* CLOSING CTA BAND */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-teal-900 via-slate-900 to-teal-950 text-white rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden text-center sm:text-left">
          
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="space-y-3 max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-wider text-teal-400 bg-teal-500/20 px-3 py-1 rounded-full border border-teal-500/30">
                {t.closing.badge}
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold font-outfit text-white tracking-tight">
                {t.closing.title}
              </h2>
              <p className="text-teal-100/90 text-sm sm:text-base leading-relaxed">
                {t.closing.sub}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto shrink-0">
              <button
                onClick={() => { setActivePage('free-opinion'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                className="w-full sm:w-auto px-8 py-4 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-sm rounded-2xl shadow-xl transition-all active:scale-95"
              >
                {t.closing.ctaPrimary}
              </button>

              <a
                href={primaryWhatsapp}
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto px-8 py-4 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-sm rounded-2xl shadow-xl transition-all active:scale-95 flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4 fill-white/20" />
                <span>{t.closing.ctaWhatsapp}</span>
              </a>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
