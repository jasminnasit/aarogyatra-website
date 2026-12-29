import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  ChevronDown,
  ExternalLink,
  FileText,
  Globe,
  HelpCircle,
  Stethoscope
} from 'lucide-react';
import EnquiryForm from '../components/EnquiryForm';
import { treatmentsData } from '../data/treatmentsData';
import { getPathForRoute } from '../utils/routes';

const arrivalStats2025 = [
  { country: 'Bangladesh', arrivals: '325,127' },
  { country: 'Iraq', arrivals: '30,989' },
  { country: 'Uzbekistan', arrivals: '13,699' },
  { country: 'Somalia', arrivals: '11,506' },
  { country: 'Turkmenistan', arrivals: '10,231' },
  { country: 'Oman', arrivals: '9,738' },
  { country: 'Kenya', arrivals: '9,357' }
];

const blogFaqs = [
  {
    q: 'Why do international patients travel to India for medical treatment?',
    a: 'Patients consider India for its range of medical specialities, multispecialty hospitals, experienced doctors and different treatment options.'
  },
  {
    q: 'Which treatments can international patients explore in India?',
    a: 'Options include cardiac care, cancer treatment, orthopaedics, neurosurgery, organ transplantation, fertility care and dental treatment.'
  },
  {
    q: 'Is medical treatment in India affordable?',
    a: 'Costs may be comparatively lower for certain procedures, but actual expenses depend on the treatment, hospital and individual medical requirements.'
  },
  {
    q: 'Can patients consult Indian doctors before travelling?',
    a: 'Yes. International patients can explore online consultations and medical opinions from Indian specialists, subject to doctor and hospital availability.'
  },
  {
    q: 'How can Aarogyatra Global Care help?',
    a: 'Aarogyatra assists international patients with hospital coordination, specialist consultations, treatment estimates, visa guidance, travel arrangements and follow-up coordination.'
  }
];

export default function MedicalTourismGuidePage({ setActivePage, setSelectedSpecialtyId }) {
  const [openFaq, setOpenFaq] = useState(0);

  const handleSpecialtyNav = (e, specialtyId) => {
    e.preventDefault();
    if (setSelectedSpecialtyId) {
      setSelectedSpecialtyId(specialtyId);
    }
  };

  const handlePageNav = (e, pageId) => {
    e.preventDefault();
    if (setActivePage) {
      setActivePage(pageId);
    }
  };

  return (
    <article className="pb-20 bg-slate-50">
      {/* Hero Banner */}
      <header className="bg-slate-900 text-white py-16 px-4 sm:px-6 lg:px-8 hero-radial-bg border-b border-slate-800">
        <div className="max-w-5xl mx-auto text-center space-y-4">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-teal-300 bg-teal-950/80 px-3.5 py-1.5 rounded-full border border-teal-500/30">
            <BookOpen className="w-3.5 h-3.5" />
            BLOG 01
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold font-outfit text-white leading-tight">
            Medical Tourism in India: A Complete Guide for International Patients
          </h1>
          <p className="text-slate-200 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed font-normal">
            An informative guide for patients exploring healthcare options in India
          </p>
          <p className="text-xs sm:text-sm text-teal-200/90 pt-1">
            Published <time dateTime="2026-11-29">29 Nov 2026</time> · Updated <time dateTime="2026-12-09">9 Dec 2026</time> · Reviewed by{' '}
            <a href={getPathForRoute('about-us')} onClick={(e) => handlePageNav(e, 'about-us')} className="underline decoration-teal-400/60 underline-offset-2 hover:text-white">
              Dr. Dhyani Rathi &amp; Dr. Nensi Savani
            </a>
          </p>
        </div>
      </header>

      {/* Main Article Body + Sticky Sidebar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-10">
        {/* Introduction */}
        <section id="introduction" className="bg-white rounded-3xl p-6 sm:p-10 shadow-xs border border-slate-200/80 space-y-5 scroll-mt-24">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-outfit">
            Introduction: What Is Medical Tourism?
          </h2>
          <p className="text-slate-700 leading-relaxed">
            Medical tourism means travelling to another country to receive medical treatment, surgery or specialised healthcare. People may consider treatment abroad to access specialist care, explore different treatment options or manage healthcare expenses.
          </p>
          <p className="text-slate-700 leading-relaxed">
            India is an important destination for international medical travellers. According to the Government of India, 507,244 foreign nationals arrived in India for medical treatment in 2025, accounting for approximately 5.5% of all foreign tourist arrivals.
          </p>
          <p className="text-slate-700 leading-relaxed font-medium">
            The leading source countries reported for 2025 included:
          </p>

          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th className="py-3.5 px-5 font-semibold">Country</th>
                  <th className="py-3.5 px-5 font-semibold text-right">Medical-purpose arrivals in 2025</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {arrivalStats2025.map((row) => (
                  <tr key={row.country} className="hover:bg-slate-50 transition-colors">
                    <td className="py-3 px-5 font-medium text-slate-900">{row.country}</td>
                    <td className="py-3 px-5 text-slate-700 text-right tabular-nums">{row.arrivals}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-slate-700 leading-relaxed">
            India offers care across several specialities, including cardiac surgery, orthopaedics, cancer treatment, organ transplantation, neurological procedures, cosmetic surgery, dental care and fertility treatment. The published country figures do not specify which treatments visitors from each country received.
          </p>
          <p className="text-xs sm:text-sm text-slate-600 bg-slate-50 border border-slate-200 rounded-xl p-4 leading-relaxed">
            <strong>Note:</strong> These are foreign arrivals recorded for medical purposes, not necessarily unique individual patients. The figures are reported by the Government of India.
          </p>

          <div className="rounded-2xl overflow-hidden border border-slate-200 bg-slate-50">
            <img
              src="/images/medical-tourism-india-overview.jpg"
              alt="Medical Tourism in India: A Simple Guide for International Patients infographic covering 2025 arrivals, why choose India, key treatments, and the 6-step medical journey"
              width="1024"
              height="682"
              className="w-full h-auto object-contain"
              loading="eager"
              decoding="async"
            />
          </div>
        </section>

        {/* Section 1 */}
        <section id="why-india" className="bg-white rounded-3xl p-6 sm:p-10 shadow-xs border border-slate-200/80 space-y-5 scroll-mt-24">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-outfit">
            1. Why Do International Patients Choose India for Medical Treatment?
          </h2>
          <p className="text-slate-700 leading-relaxed">
            Patients and families consider several factors when choosing a country for medical treatment. India offers a range of healthcare facilities and specialised medical services.
          </p>
          <ul className="space-y-3 text-slate-700 leading-relaxed list-disc pl-6">
            <li>
              <strong className="text-slate-900">Experienced specialists:</strong> Doctors working across many medical specialities.
            </li>
            <li>
              <strong className="text-slate-900">Multispecialty hospitals:</strong> Facilities offering several medical departments under one roof.
            </li>
            <li>
              <strong className="text-slate-900">Modern medical infrastructure:</strong> Access to diagnostic and treatment facilities at many hospitals.
            </li>
            <li>
              <strong className="text-slate-900">Different treatment options:</strong> Availability of surgical and non-surgical approaches.
            </li>
            <li>
              <strong className="text-slate-900">Cost considerations:</strong> Some treatments may cost less than in other countries, depending on the hospital and individual requirements.
            </li>
            <li>
              <strong className="text-slate-900">International patient support:</strong> Some hospitals provide assistance with appointments, accommodation and other arrangements.
            </li>
          </ul>
          <p className="text-slate-700 leading-relaxed">
            Patients should evaluate hospitals and doctors according to their individual medical needs.
          </p>
        </section>

        {/* Section 2 - Medical Treatments Available in India (with hyperlinks to all treatment pages) */}
        <section id="treatments-india" className="bg-white rounded-3xl p-6 sm:p-10 shadow-xs border border-slate-200/80 space-y-5 scroll-mt-24">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-outfit">
            2. Medical Treatments Available in India
          </h2>
          <p className="text-slate-700 leading-relaxed">
            International patients can explore treatment across a wide range of specialities, including:
          </p>
          <ul className="space-y-3 text-slate-700 leading-relaxed list-disc pl-6">
            <li>
              <a
                href={getPathForRoute('specialty-detail', 'cardiac-care')}
                onClick={(e) => handleSpecialtyNav(e, 'cardiac-care')}
                className="font-semibold text-teal-700 hover:text-teal-800 underline decoration-teal-300 underline-offset-4"
              >
                Cardiac care
              </a>
              : Heart surgery, angioplasty and other cardiovascular treatments.
            </li>
            <li>
              <a
                href={getPathForRoute('specialty-detail', 'oncology')}
                onClick={(e) => handleSpecialtyNav(e, 'oncology')}
                className="font-semibold text-teal-700 hover:text-teal-800 underline decoration-teal-300 underline-offset-4"
              >
                Cancer care
              </a>
              : Chemotherapy, radiation therapy and cancer surgery.
            </li>
            <li>
              <a
                href={getPathForRoute('specialty-detail', 'orthopedics-joint-replacement')}
                onClick={(e) => handleSpecialtyNav(e, 'orthopedics-joint-replacement')}
                className="font-semibold text-teal-700 hover:text-teal-800 underline decoration-teal-300 underline-offset-4"
              >
                Orthopaedics
              </a>
              : Knee and hip replacement, and spine surgery.
            </li>
            <li>
              <a
                href={getPathForRoute('treatments')}
                onClick={(e) => handlePageNav(e, 'treatments')}
                className="font-semibold text-teal-700 hover:text-teal-800 underline decoration-teal-300 underline-offset-4"
              >
                Neurosurgery
              </a>
              : Brain- and spine-related surgical procedures.
            </li>
            <li>
              <strong className="text-slate-900">Organ transplantation:</strong>{' '}
              <a
                href={getPathForRoute('specialty-detail', 'kidney-urology')}
                onClick={(e) => handleSpecialtyNav(e, 'kidney-urology')}
                className="font-semibold text-teal-700 hover:text-teal-800 underline decoration-teal-300 underline-offset-4"
              >
                Kidney
              </a>{' '}
              and liver transplantation, subject to legal requirements and eligibility.
            </li>
            <li>
              <strong className="text-slate-900">Fertility and{' '}
                <a
                  href={getPathForRoute('specialty-detail', 'dentistry')}
                  onClick={(e) => handleSpecialtyNav(e, 'dentistry')}
                  className="font-semibold text-teal-700 hover:text-teal-800 underline decoration-teal-300 underline-offset-4"
                >
                  dental care
                </a>
                :</strong> IVF, dental implants, root canal treatment and other services.
            </li>
          </ul>

          <p className="text-slate-700 leading-relaxed">
            The appropriate treatment depends on the patient's condition and the recommendation of a qualified specialist.
          </p>

          {/* Direct links to all treatment pages on our website */}
          <div className="bg-teal-50/70 border border-teal-200/80 rounded-2xl p-5 space-y-3">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900 font-outfit">
              <Stethoscope className="w-4 h-4 text-teal-700" />
              <span>Explore Our Dedicated Treatment Pages</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {treatmentsData.map((treatment) => (
                <a
                  key={treatment.id}
                  href={getPathForRoute('specialty-detail', treatment.id)}
                  onClick={(e) => handleSpecialtyNav(e, treatment.id)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-teal-200 text-xs sm:text-sm font-semibold text-teal-800 hover:bg-teal-700 hover:text-white hover:border-teal-700 transition-colors shadow-2xs"
                >
                  <span>{treatment.pageTitle || treatment.title}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              ))}
              <a
                href={getPathForRoute('treatments')}
                onClick={(e) => handlePageNav(e, 'treatments')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 text-xs sm:text-sm font-semibold text-white hover:bg-teal-700 transition-colors shadow-2xs"
              >
                <span>All Treatments Overview</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </section>

        {/* Section 3 */}
        <section id="choosing-hospital" className="bg-white rounded-3xl p-6 sm:p-10 shadow-xs border border-slate-200/80 space-y-5 scroll-mt-24">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-outfit">
            3. How to Choose the Right Hospital in India?
          </h2>
          <p className="text-slate-700 leading-relaxed">
            Selecting a suitable hospital is an important part of planning medical treatment abroad. Before making a decision, patients should consider:
          </p>
          <ul className="space-y-3 text-slate-700 leading-relaxed list-disc pl-6">
            <li>Hospital accreditation and quality standards.</li>
            <li>The doctor's qualifications and experience.</li>
            <li>Availability of the required medical facilities.</li>
            <li>Treatment recommendations and cost estimates.</li>
            <li>Patient safety standards and follow-up arrangements.</li>
          </ul>
          <p className="text-slate-700 leading-relaxed">
            Patients should discuss their condition with qualified doctors before deciding on a treatment plan.
          </p>
        </section>

        {/* Section 4 */}
        <section id="treatment-costs" className="bg-white rounded-3xl p-6 sm:p-10 shadow-xs border border-slate-200/80 space-y-5 scroll-mt-24">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-outfit">
            4. Understanding Medical Treatment Costs in India
          </h2>
          <p className="text-slate-700 leading-relaxed">
            Treatment costs vary depending on the patient's condition, recommended procedure and hospital. An estimate may include:
          </p>
          <ul className="space-y-3 text-slate-700 leading-relaxed list-disc pl-6">
            <li>Doctor and specialist consultation fees.</li>
            <li>Diagnostic investigations.</li>
            <li>Hospitalisation and room charges.</li>
            <li>Surgery, medicines and medical consumables.</li>
            <li>Rehabilitation and follow-up care.</li>
          </ul>
          <p className="text-slate-700 leading-relaxed">
            Patients should request an individual estimate and confirm what is included before making travel arrangements.
          </p>
        </section>

        {/* Section 5 */}
        <section id="planning-journey" className="bg-white rounded-3xl p-6 sm:p-10 shadow-xs border border-slate-200/80 space-y-6 scroll-mt-24">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-outfit">
            5. How Can International Patients Plan Medical Treatment in India?
          </h2>
          <p className="text-slate-700 leading-relaxed">
            Planning treatment abroad involves organising medical records, obtaining a specialist opinion, understanding the proposed treatment and checking the applicable medical visa requirements. The infographic below summarises the general journey from the first enquiry to treatment and follow-up care.
          </p>
          <div className="rounded-2xl overflow-hidden border border-slate-200 bg-slate-50">
            <img
              src="/images/medical-tourism-india-journey.jpg"
              alt="Infographic summarising the medical treatment journey in India from initial enquiry to treatment and follow-up care"
              width="1400"
              height="716"
              className="w-full h-auto object-contain"
              loading="lazy"
              decoding="async"
            />
          </div>
          <p className="text-slate-700 leading-relaxed">
            Check current visa requirements through the official{' '}
            <a
              href="https://indianvisaonline.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-teal-700 hover:text-teal-800 underline decoration-teal-300 underline-offset-4 inline-flex items-center gap-1"
            >
              <span>Indian Visa Portal</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            .
          </p>
        </section>

        {/* Section 6 */}
        <section id="facilitator-role" className="bg-white rounded-3xl p-6 sm:p-10 shadow-xs border border-slate-200/80 space-y-5 scroll-mt-24">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-outfit">
            6. How Can a Medical Tourism Facilitator Help?
          </h2>
          <p className="text-slate-700 leading-relaxed">
            A medical tourism facilitator helps patients coordinate the non-clinical arrangements involved in travelling abroad for treatment. Depending on the services offered, this may include:
          </p>
          <ul className="space-y-3 text-slate-700 leading-relaxed list-disc pl-6">
            <li>Identifying suitable hospitals and specialists.</li>
            <li>Coordinating medical records for specialist review.</li>
            <li>Arranging consultations and treatment estimates.</li>
            <li>Coordinating hospital appointments.</li>
            <li>Providing medical visa guidance and assisting with travel arrangements.</li>
            <li>Coordinating post-treatment follow-up.</li>
          </ul>
          <p className="text-slate-700 leading-relaxed">
            A facilitator does not replace a doctor or hospital. Medical decisions and treatment remain the responsibility of qualified healthcare professionals.
          </p>
        </section>

        {/* Section 7 */}
        <section id="aarogyatra-support" className="bg-white rounded-3xl p-6 sm:p-10 shadow-xs border border-slate-200/80 space-y-5 scroll-mt-24">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-outfit">
            7. How Aarogyatra Global Care Supports International Patients
          </h2>
          <p className="text-slate-700 leading-relaxed">
            At Aarogyatra Global Care, we understand that planning medical treatment in another country can be challenging for patients and their families. Founded by doctors, Aarogyatra helps international patients explore healthcare options in India and coordinate their medical journey.
          </p>
          <p className="text-slate-700 leading-relaxed">
            Our assistance includes hospital coordination, specialist consultations, medical report coordination, treatment estimates, medical visa guidance, travel assistance and post-treatment follow-up coordination. Our aim is to make the process easier to understand and help patients take informed steps towards accessing healthcare in India.
          </p>
        </section>

        {/* Conclusion & Embedded Enquiry Form */}
        <section
          id="planning-medical-treatment"
          className="bg-white rounded-3xl p-6 sm:p-10 shadow-md border border-slate-200 space-y-8"
        >
          <div className="space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-outfit">
              Conclusion
            </h2>
            <p className="text-slate-700 leading-relaxed">
              Choosing another country for medical treatment is an important decision that requires reliable information, medical guidance and planning. India offers a wide range of healthcare facilities and treatment options for international patients. Understanding your medical requirements, selecting a suitable hospital and organising your journey are important steps.
            </p>
          </div>

          <div className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 space-y-3">
            <h3 className="text-xl sm:text-2xl font-bold font-outfit text-white">
              Planning medical treatment in India?
            </h3>
            <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
              Connect with Aarogyatra Global Care to explore suitable hospitals, specialist consultations and assistance with your medical journey.
            </p>
            <p className="text-teal-300 text-sm font-semibold">
              Your journey to better health.
            </p>
          </div>

          <div className="pt-2">
            <EnquiryForm
              sourceForm="Medical Tourism Guide Blog"
              idPrefix="blog-enquiry"
              title="Send Us an Enquiry"
              subtitle="Fill in your details directly below and our team will get in touch."
            />
          </div>
        </section>

        {/* Frequently Asked Questions */}
        <section id="faqs" className="bg-white rounded-3xl p-6 sm:p-10 shadow-xs border border-slate-200/80 space-y-6 scroll-mt-24">
          <div className="flex items-center gap-2.5">
            <HelpCircle className="w-6 h-6 text-teal-700 shrink-0" />
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-outfit">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {blogFaqs.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="border border-slate-200 rounded-2xl overflow-hidden bg-slate-50/60"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-semibold text-slate-900 hover:bg-slate-100/70 transition-colors cursor-pointer"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-500 shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-sm sm:text-base text-slate-700 leading-relaxed">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Sources */}
        <section className="bg-white rounded-3xl p-6 sm:p-10 shadow-xs border border-slate-200/80 space-y-4">
          <div className="flex items-center gap-2.5">
            <FileText className="w-5 h-5 text-teal-700 shrink-0" />
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 font-outfit">
              Sources
            </h2>
          </div>
          <ul className="space-y-3 text-sm text-slate-700">
            <li className="flex flex-wrap items-center gap-2">
              <Globe className="w-4 h-4 text-slate-400 shrink-0" />
              <span>Government of India, Press Information Bureau – The 2025–26 Statistical Landscape.</span>
              <a
                href="https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=158426&lang=1&reg=6"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-teal-700 hover:text-teal-800 underline inline-flex items-center gap-1"
              >
                <span>View official source</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </li>
            <li className="flex flex-wrap items-center gap-2">
              <Globe className="w-4 h-4 text-slate-400 shrink-0" />
              <span>Government of India, Press Information Bureau – Healing in India: The Post-Pandemic Rise of Medical Tourism.</span>
              <a
                href="https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/may/doc202652862301.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-teal-700 hover:text-teal-800 underline inline-flex items-center gap-1"
              >
                <span>View report (PDF)</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </li>
            <li className="flex flex-wrap items-center gap-2">
              <Globe className="w-4 h-4 text-slate-400 shrink-0" />
              <span>Indian Visa Online – Official Government Portal.</span>
              <a
                href="https://indianvisaonline.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-teal-700 hover:text-teal-800 underline inline-flex items-center gap-1"
              >
                <span>Visit portal</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </li>
          </ul>
        </section>
          </div>

          {/* Sticky Right Sidebar */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            {/* Table of Contents */}
            <div className="bg-white rounded-3xl p-6 shadow-xs border border-slate-200/80 space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 font-outfit">
                In This Guide
              </h3>
              <nav aria-label="Guide sections" className="space-y-1.5 text-sm">
                {[
                  { href: '#introduction', label: 'Introduction: What Is Medical Tourism?' },
                  { href: '#why-india', label: '1. Why Choose India?' },
                  { href: '#treatments-india', label: '2. Medical Treatments Available' },
                  { href: '#choosing-hospital', label: '3. Choosing the Right Hospital' },
                  { href: '#treatment-costs', label: '4. Understanding Treatment Costs' },
                  { href: '#planning-journey', label: '5. Planning Your Treatment' },
                  { href: '#facilitator-role', label: '6. Role of a Facilitator' },
                  { href: '#aarogyatra-support', label: '7. How Aarogyatra Supports You' },
                  { href: '#planning-medical-treatment', label: 'Enquiry Form' },
                  { href: '#faqs', label: 'Frequently Asked Questions' }
                ].map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="block px-3 py-2 rounded-xl text-slate-600 hover:text-teal-700 hover:bg-teal-50/70 font-medium transition-colors"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            </div>

            {/* Related Articles */}
            <div className="bg-white rounded-3xl p-6 shadow-xs border border-slate-200/80 space-y-3">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 font-outfit">
                Related Articles
              </h3>
              <a
                href={getPathForRoute('medical-visa-india-guide')}
                onClick={(e) => handlePageNav(e, 'medical-visa-india-guide')}
                className="block p-4 rounded-2xl bg-slate-50 hover:bg-teal-50/70 border border-slate-200/80 hover:border-teal-200 transition-colors space-y-1.5 group"
              >
                <span className="text-[11px] font-bold uppercase tracking-wider text-teal-700">
                  Blog 04
                </span>
                <p className="text-sm font-bold text-slate-900 group-hover:text-teal-800 leading-snug">
                  Medical Visa for India: A Guide for International Patients
                </p>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700 pt-1">
                  <span>Read article</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </a>
              <a
                href={getPathForRoute('why-international-patients-choose-india')}
                onClick={(e) => handlePageNav(e, 'why-international-patients-choose-india')}
                className="block p-4 rounded-2xl bg-slate-50 hover:bg-teal-50/70 border border-slate-200/80 hover:border-teal-200 transition-colors space-y-1.5 group"
              >
                <span className="text-[11px] font-bold uppercase tracking-wider text-teal-700">
                  Blog 02
                </span>
                <p className="text-sm font-bold text-slate-900 group-hover:text-teal-800 leading-snug">
                  Why Do International Patients Choose India for Medical Treatment?
                </p>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700 pt-1">
                  <span>Read article</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </a>
              <a
                href={getPathForRoute('medical-treatment-cost-india')}
                onClick={(e) => handlePageNav(e, 'medical-treatment-cost-india')}
                className="block p-4 rounded-2xl bg-slate-50 hover:bg-teal-50/70 border border-slate-200/80 hover:border-teal-200 transition-colors space-y-1.5 group"
              >
                <span className="text-[11px] font-bold uppercase tracking-wider text-teal-700">
                  Blog 03
                </span>
                <p className="text-sm font-bold text-slate-900 group-hover:text-teal-800 leading-snug">
                  Cost of Medical Treatment in India: What International Patients Should Know
                </p>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700 pt-1">
                  <span>Read article</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </a>
            </div>

            {/* Quick Treatment Pages */}
            <div className="bg-white rounded-3xl p-6 shadow-xs border border-slate-200/80 space-y-4">
              <div className="flex items-center gap-2">
                <Stethoscope className="w-4 h-4 text-teal-700" />
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 font-outfit">
                  Treatments in India
                </h3>
              </div>
              <ul className="space-y-2 text-sm">
                {treatmentsData.map((treatment) => (
                  <li key={treatment.id}>
                    <a
                      href={getPathForRoute('specialty-detail', treatment.id)}
                      onClick={(e) => handleSpecialtyNav(e, treatment.id)}
                      className="flex items-center justify-between px-3 py-2 rounded-xl text-slate-700 hover:text-teal-700 hover:bg-teal-50/70 font-medium transition-colors"
                    >
                      <span>{treatment.pageTitle || treatment.title}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Direct Enquiry Jump Card */}
            <div className="bg-slate-900 text-white rounded-3xl p-6 shadow-md space-y-4 border border-slate-800">
              <h3 className="text-lg font-bold font-outfit text-white">
                Planning medical treatment in India?
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Fill in our enquiry form directly on this page to connect with Aarogyatra Global Care.
              </p>
              <a
                href="#planning-medical-treatment"
                className="inline-flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-sm font-semibold transition-colors"
              >
                <span>Go to Enquiry Form</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </aside>
        </div>
      </div>
    </article>
  );
}
