import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { getPathForRoute } from '../utils/routes';
import { useLanguage } from '../i18n/LanguageContext';
import LanguageSwitcher from './LanguageSwitcher';

export default function Navbar({ activePage, setActivePage }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { t } = useLanguage();

  const navLinks = [
    { id: 'home', label: t.nav.home },
    { id: 'how-it-works', label: t.nav.howItWorks },
    { id: 'treatments', label: t.nav.treatments },
    { id: 'hospitals-packages', label: t.nav.hospitals },
    { id: 'patient-journey', label: t.nav.journey },
    { id: 'faqs', label: t.nav.faqs },
    { id: 'blog', label: t.nav.blog },
    { id: 'about-us', label: t.nav.about },
    { id: 'contact', label: t.nav.contact },
  ];

  const handleNavClick = (e, pageId) => {
    e.preventDefault();
    if (pageId === 'how-it-works') {
      setActivePage('home');
      setMobileMenuOpen(false);
      setTimeout(() => {
        const el = document.getElementById('how-it-works-section');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
      return;
    }
    setActivePage(pageId);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-[#E3DFD7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-18 lg:h-20 gap-4">
          {/* Logo */}
          <a
            href="/"
            onClick={(e) => handleNavClick(e, 'home')}
            className="flex items-center gap-3 text-left shrink-0 group"
          >
            <img
              src="/logo.jpg"
              alt="Aarogyatra Global Care Logo"
              width="48"
              height="48"
              className="h-10 lg:h-11 w-auto object-contain"
            />
            <div className="flex flex-col justify-center">
              <span className="font-serif-display font-semibold text-lg lg:text-[1.15rem] tracking-[0.06em] text-[#0F2537] leading-none">
                AAROGYATRA
              </span>
              <span className="text-[10px] text-[#0E6B63] font-semibold tracking-[0.18em] uppercase leading-none mt-1.5">
                Global Care LLP
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Main Navigation" className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => {
              const href =
                link.id === 'how-it-works' ? '/#how-it-works-section' : getPathForRoute(link.id);
              const isBlogActive =
                link.id === 'blog' &&
                (activePage === 'blog' ||
                  activePage === 'medical-tourism-india-guide' ||
                  activePage === 'why-international-patients-choose-india' ||
                  activePage === 'medical-treatment-cost-india' ||
                  activePage === 'medical-visa-india-guide');
              const isActive =
                activePage === link.id ||
                (link.id === 'treatments' && activePage === 'specialty-detail') ||
                isBlogActive;
              return (
                <a
                  key={link.id}
                  href={href}
                  onClick={(e) => handleNavClick(e, link.id)}
                  className={`relative px-2 xl:px-2.5 py-2 text-[13px] xl:text-[13.5px] whitespace-nowrap transition-colors ${isActive
                    ? 'text-[#0F2537] font-semibold'
                    : 'text-[#5A6B78] hover:text-[#0F2537] font-medium'
                    }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute left-2 right-2 -bottom-[1px] h-[2px] bg-[#0E6B63]" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Desktop Primary Action */}
          <div className="hidden lg:flex items-center gap-2 shrink-0">
            <LanguageSwitcher />
            <a
              href={getPathForRoute('free-opinion')}
              onClick={(e) => handleNavClick(e, 'free-opinion')}
              className="relative inline-flex items-center justify-center px-3.5 xl:px-4 py-2 text-xs xl:text-sm font-semibold text-white whitespace-nowrap transition-all bg-gradient-to-r from-teal-700 to-teal-800 rounded-xl shadow-md hover:from-teal-800 hover:to-teal-900 hover:shadow-lg hover:shadow-teal-700/25 active:scale-95"
            >
              {t.nav.freeOpinionShort}
            </a>
          </div>

          {/* Mobile Actions */}
          <div className="flex items-center lg:hidden gap-2 shrink-0">
            <a
              href={getPathForRoute('free-opinion')}
              onClick={(e) => handleNavClick(e, 'free-opinion')}
              className="px-3 py-1.5 text-xs font-semibold text-white bg-[#0F2537] hover:bg-[#0E6B63] rounded-md whitespace-nowrap transition-colors"
            >
              {t.nav.freeOpinionShort}
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-md text-[#0F2537] hover:bg-[#F2EFE9] focus:outline-hidden"
              aria-label="Toggle Navigation"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-6 space-y-2 animate-in slide-in-from-top duration-200">
          {navLinks.map((link) => {
            const href = link.id === 'how-it-works' ? '/#how-it-works-section' : getPathForRoute(link.id);
            return (
              <a
                key={link.id}
                href={href}
                onClick={(e) => handleNavClick(e, link.id)}
                className={`block w-full text-left px-4 py-3 rounded-lg text-base font-medium ${activePage === link.id
                    ? 'text-teal-700 bg-teal-50 font-semibold'
                    : 'text-slate-700 hover:bg-slate-50'
                  }`}
              >
                {link.label}
              </a>
            );
          })}
          <LanguageSwitcher mobile />
          <div className="pt-2">
            <a
              href={getPathForRoute('free-opinion')}
              onClick={(e) => handleNavClick(e, 'free-opinion')}
              className="block w-full text-center py-3 text-sm font-semibold text-white bg-[#0F2537] hover:bg-[#0E6B63] rounded-md transition-colors"
            >
              {t.nav.freeOpinion}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
