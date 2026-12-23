import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { getPathForRoute } from '../utils/routes';

export default function Navbar({ activePage, setActivePage }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'how-it-works', label: 'How It Works' },
    { id: 'treatments', label: 'Treatments' },
    { id: 'hospitals-packages', label: 'Hospitals & Packages' },
    { id: 'patient-journey', label: 'Your Journey' },
    { id: 'faqs', label: 'FAQs' },
    { id: 'blog', label: 'Blog' },
    { id: 'about-us', label: 'About Us' },
    { id: 'contact', label: 'Contact' },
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
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs transition-all">
      {/* Main Navbar - Strictly Single Line Height */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 xl:h-20 flex-nowrap gap-2">

          {/* Logo */}
          <a
            href="/"
            onClick={(e) => handleNavClick(e, 'home')}
            className="flex items-center gap-2.5 text-left group shrink-0"
          >
            <img
              src="/logo.jpg"
              alt="Aarogyatra Global Care Logo"
              width="48"
              height="48"
              className="h-10 xl:h-12 w-auto object-contain rounded-lg shadow-xs group-hover:scale-105 transition-transform bg-white p-0.5"
            />
            <div className="flex flex-col justify-center">
              <span className="font-extrabold text-base xl:text-lg tracking-tight text-slate-900 font-outfit leading-tight">
                AAROGYATRA
              </span>
              <span className="text-[10px] xl:text-[11px] text-teal-700 font-bold tracking-wider uppercase leading-none mt-0.5">
                GLOBAL CARE LLP
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links - Single Line, No Wrap */}
          <nav aria-label="Main Navigation" className="hidden lg:flex items-center gap-0.5 xl:gap-1 flex-nowrap">
            {navLinks.map((link) => {
              const href = link.id === 'how-it-works' ? '/#how-it-works-section' : getPathForRoute(link.id);
              const isBlogActive =
                link.id === 'blog' &&
                (activePage === 'blog' ||
                  activePage === 'medical-tourism-india-guide' ||
                  activePage === 'why-international-patients-choose-india' ||
                  activePage === 'medical-treatment-cost-india' ||
                  activePage === 'medical-visa-india-guide');
              const isActive = activePage === link.id || isBlogActive;
              return (
                <a
                  key={link.id}
                  href={href}
                  onClick={(e) => handleNavClick(e, link.id)}
                  className={`px-2 xl:px-2.5 py-1.5 rounded-lg text-xs xl:text-sm font-medium whitespace-nowrap transition-all ${isActive
                      ? 'text-teal-700 bg-teal-50 font-semibold'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/70'
                    }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Right CTA Buttons - Single Line */}
          <div className="hidden lg:flex items-center shrink-0">
            <a
              href={getPathForRoute('free-opinion')}
              onClick={(e) => handleNavClick(e, 'free-opinion')}
              className="relative inline-flex items-center justify-center px-4 xl:px-5 py-2 text-xs xl:text-sm font-semibold text-white whitespace-nowrap transition-all bg-gradient-to-r from-teal-700 to-teal-800 rounded-xl shadow-md hover:from-teal-800 hover:to-teal-900 hover:shadow-lg hover:shadow-teal-700/25 active:scale-95"
            >
              Get Free Medical Opinion
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center lg:hidden gap-2 shrink-0">
            <a
              href={getPathForRoute('free-opinion')}
              onClick={(e) => handleNavClick(e, 'free-opinion')}
              className="px-3 py-1.5 text-xs font-semibold text-white bg-teal-700 rounded-lg shadow-xs whitespace-nowrap"
            >
              Free Opinion
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 focus:outline-hidden"
              aria-label="Toggle Navigation"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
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
          <div className="pt-2">
            <a
              href={getPathForRoute('free-opinion')}
              onClick={(e) => handleNavClick(e, 'free-opinion')}
              className="block w-full text-center py-3 text-base font-semibold text-white bg-teal-700 rounded-xl shadow-md"
            >
              Get a Free Medical Opinion
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
