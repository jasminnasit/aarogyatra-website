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

const blogFaqs = [
  {
    q: 'Why do international patients consider India for treatment?',
    a: 'Patients may consider India for its range of medical specialities, private hospitals, opportunities to consult specialists before travelling, and treatment options they can compare with care available in their home country.'
  },
  {
    q: 'Can I consult an Indian specialist before travelling?',
    a: 'Many hospitals and facilitators can help arrange online consultations, subject to specialist availability and the information provided. Share relevant reports securely and ask what the consultation can and cannot establish.'
  },
  {
    q: 'Can my treatment plan be confirmed before I arrive?',
    a: 'A preliminary plan may be discussed using your medical records and consultation. The treating team may change it after an in-person examination or additional investigations.'
  },
  {
    q: 'What do NABH and JCI mean?',
    a: 'NABH and JCI are healthcare accreditation programmes with standards related to quality and patient safety. Accreditation is one factor to consider and does not guarantee a particular clinical outcome.'
  },
  {
    q: 'How can I compare hospitals in India?',
    a: "Compare the relevant speciality, doctor's experience, hospital facilities, current accreditation status, written estimate, expected stay and international-patient support. Ask what is included in the estimate."
  },
  {
    q: 'How can Aarogyatra Global Care assist?',
    a: 'Aarogyatra Global Care can help coordinate hospital and specialist communication, report sharing, consultation arrangements, estimates, medical-visa guidance and travel support. Confirm the specific services available for your case.'
  }
];

const referenceLinks = [
  {
    label: 'NABH — Standards for Hospitals',
    url: 'https://www.nabh.co/',
    linkText: 'Visit NABH'
  },
  {
    label: 'Joint Commission International — Accreditation',
    url: 'https://www.jointcommissioninternational.org/',
    linkText: 'Visit JCI'
  },
  {
    label: 'Government of India — Medical tourism information',
    url: 'https://www.incredibleindia.gov.in/en/medical-tourism',
    linkText: 'Visit Incredible India'
  }
];

export default function WhyChooseIndiaPage({ setActivePage, setSelectedSpecialtyId }) {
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
            BLOG 02
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold font-outfit text-white leading-tight">
            Why Do International Patients Choose India for Medical Treatment?
          </h1>
          <p className="text-slate-200 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed font-normal">
            Specialist consultations, private hospitals, quality standards, cost planning and international patient support
          </p>
          <p className="text-xs sm:text-sm text-teal-200/90 pt-1">
            Published <time dateTime="2026-12-09">9 Dec 2026</time> · Reviewed by{' '}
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
            {/* Cover Infographic & Introduction */}
            <section id="introduction" className="bg-white rounded-3xl p-6 sm:p-10 shadow-xs border border-slate-200/80 space-y-6 scroll-mt-24">
              <div className="rounded-2xl overflow-hidden border border-slate-200 bg-slate-50">
                <img
                  src="/images/why-international-patients-choose-india.jpg"
                  alt="Why Do International Patients Choose India for Medical Treatment infographic highlighting experienced specialists, world-class private hospitals, NABH and JCI quality standards, cost-effective treatment options, teleconsultation before travel, and how Aarogyatra Global Care helps"
                  width="1024"
                  height="682"
                  className="w-full h-auto object-contain"
                  decoding="async"
                />
              </div>

              <p className="text-slate-700 leading-relaxed text-base sm:text-lg">
                When a patient needs medical treatment, finding the right specialist and understanding available treatment options are important first steps. For many international patients, travelling abroad offers an opportunity to explore specialist care and compare treatment options. India is one destination they may consider.
              </p>
            </section>

            {/* Section 1 */}
            <section id="medical-specialities" className="bg-white rounded-3xl p-6 sm:p-10 shadow-xs border border-slate-200/80 space-y-5 scroll-mt-24">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-outfit">
                1. A wide range of medical specialities
              </h2>
              <p className="text-slate-700 leading-relaxed">
                India has private hospitals and specialised healthcare centres offering treatment across many medical specialities, including{' '}
                <a
                  href={getPathForRoute('specialty-detail', 'cardiac-care')}
                  onClick={(e) => handleSpecialtyNav(e, 'cardiac-care')}
                  className="font-semibold text-teal-700 hover:text-teal-800 underline decoration-teal-300 underline-offset-4"
                >
                  cardiac care
                </a>
                ,{' '}
                <a
                  href={getPathForRoute('specialty-detail', 'oncology')}
                  onClick={(e) => handleSpecialtyNav(e, 'oncology')}
                  className="font-semibold text-teal-700 hover:text-teal-800 underline decoration-teal-300 underline-offset-4"
                >
                  cancer treatment
                </a>
                ,{' '}
                <a
                  href={getPathForRoute('specialty-detail', 'orthopedics-joint-replacement')}
                  onClick={(e) => handleSpecialtyNav(e, 'orthopedics-joint-replacement')}
                  className="font-semibold text-teal-700 hover:text-teal-800 underline decoration-teal-300 underline-offset-4"
                >
                  orthopaedics
                </a>
                ,{' '}
                <a
                  href={getPathForRoute('treatments')}
                  onClick={(e) => handlePageNav(e, 'treatments')}
                  className="font-semibold text-teal-700 hover:text-teal-800 underline decoration-teal-300 underline-offset-4"
                >
                  neurosurgery
                </a>
                ,{' '}
                <a
                  href={getPathForRoute('specialty-detail', 'kidney-urology')}
                  onClick={(e) => handleSpecialtyNav(e, 'kidney-urology')}
                  className="font-semibold text-teal-700 hover:text-teal-800 underline decoration-teal-300 underline-offset-4"
                >
                  organ transplantation
                </a>{' '}
                and fertility care. Patients can compare hospitals and specialists based on their diagnosis, clinical needs and the services available.
              </p>

              {/* Direct links to treatment pages */}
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

            {/* Section 2 */}
            <section id="specialist-consultations" className="bg-white rounded-3xl p-6 sm:p-10 shadow-xs border border-slate-200/80 space-y-5 scroll-mt-24">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-outfit">
                2. Specialist consultations before travelling
              </h2>
              <p className="text-slate-700 leading-relaxed">
                Many Indian hospitals and medical travel facilitators can coordinate online consultations with specialists before a patient travels. Patients may be able to share medical reports, discuss treatment options, understand investigations that may be needed, and receive an initial view of the likely treatment pathway, expected hospital stay and estimated costs.
              </p>
              <p className="text-slate-700 leading-relaxed">
                This advance discussion can help patients and families prepare. However, a preliminary plan is not a final treatment decision. After an in-person examination or further investigations in India, the treating team may revise the plan based on clinical findings.
              </p>
            </section>

            {/* Section 3 */}
            <section id="quality-standards" className="bg-white rounded-3xl p-6 sm:p-10 shadow-xs border border-slate-200/80 space-y-5 scroll-mt-24">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-outfit">
                3. Private hospitals and recognised quality standards
              </h2>
              <p className="text-slate-700 leading-relaxed">
                India has a wide network of private hospitals with specialised departments, advanced facilities and experienced medical teams. When comparing hospitals, patients can review specialities, the treating doctor's experience, facilities, patient support services and recognised quality accreditations.
              </p>
              <p className="text-slate-700 leading-relaxed">
                <strong className="text-slate-900">NABH</strong> (National Accreditation Board for Hospitals &amp; Healthcare Providers) is an Indian accreditation programme that assesses healthcare organisations against standards covering areas such as patient safety, infection control, patient rights and quality of care.
              </p>
              <p className="text-slate-700 leading-relaxed">
                <strong className="text-slate-900">JCI</strong> (Joint Commission International) is an international accreditation organisation whose hospital standards address patient care and safety, among other quality and management practices.
              </p>
              <p className="text-xs sm:text-sm text-slate-600 bg-slate-50 border border-slate-200 rounded-xl p-4 leading-relaxed">
                Accreditation can be a useful quality indicator, but it does not guarantee a particular treatment outcome. Patients should also review the doctor's experience, relevant facilities and whether the proposed care suits their needs. Check current accreditation status and scope directly with the hospital or accrediting organisation.
              </p>
            </section>

            {/* Section 4 */}
            <section id="treatment-costs" className="bg-white rounded-3xl p-6 sm:p-10 shadow-xs border border-slate-200/80 space-y-5 scroll-mt-24">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-outfit">
                4. Understanding treatment costs
              </h2>
              <p className="text-slate-700 leading-relaxed">
                Treatment costs in India may be competitive compared with those in some other countries, but there is no single fixed price. Total expense can depend on the patient's condition, recommended procedure, hospital, length of stay, medicines, investigations and any complications or additional care.
              </p>
              <p className="text-slate-700 leading-relaxed">
                Ask for a written estimate and check what it includes and excludes. Also budget for travel, accommodation, meals, local transport, visa-related expenses and an accompanying person, where applicable. An estimate is not a guarantee of the final bill.
              </p>
            </section>

            {/* Section 5 */}
            <section id="patient-support" className="bg-white rounded-3xl p-6 sm:p-10 shadow-xs border border-slate-200/80 space-y-5 scroll-mt-24">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-outfit">
                5. Support for international patients
              </h2>
              <p className="text-slate-700 leading-relaxed">
                Planning treatment abroad involves more than choosing a hospital. Patients may need help coordinating appointments, sharing medical records, understanding estimates, arranging accommodation and local transport, and navigating travel or medical-visa documentation. Hospital international-patient teams and medical travel facilitators may assist. Services vary, so confirm what is included before making plans.
              </p>
            </section>

            {/* How Aarogyatra Global Care can help */}
            <section id="how-aarogyatra-helps" className="bg-white rounded-3xl p-6 sm:p-10 shadow-xs border border-slate-200/80 space-y-5 scroll-mt-24">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-outfit">
                How Aarogyatra Global Care can help
              </h2>
              <p className="text-slate-700 leading-relaxed">
                At Aarogyatra Global Care, we understand that seeking treatment in another country can feel overwhelming. Founded by doctors, we help international patients coordinate their healthcare journey in India—from hospital and specialist coordination and medical report sharing to consultation arrangements, treatment estimates, medical-visa guidance and travel support. Our role is to help patients understand the process and coordinate arrangements; clinical decisions remain with the treating medical team.
              </p>
              <p className="text-slate-700 leading-relaxed">
                Patients can{' '}
                <a
                  href={getPathForRoute('contact')}
                  onClick={(e) => handlePageNav(e, 'contact')}
                  className="font-semibold text-teal-700 hover:text-teal-800 underline decoration-teal-300 underline-offset-4"
                >
                  contact Aarogyatra Global Care
                </a>{' '}
                to discuss their medical query, share relevant reports for coordination, and understand next steps for planning treatment in India.
              </p>
            </section>

            {/* Making an informed decision & Embedded Enquiry Form */}
            <section
              id="making-informed-decision"
              className="bg-white rounded-3xl p-6 sm:p-10 shadow-md border border-slate-200 space-y-8 scroll-mt-24"
            >
              <div className="space-y-4">
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-outfit">
                  Making an informed decision
                </h2>
                <p className="text-slate-700 leading-relaxed">
                  India offers a range of healthcare options for international patients. Before deciding, compare specialists and hospitals, ask questions about the proposed treatment and estimate, check relevant quality credentials, and understand what support is available before and during the visit. A clear plan and realistic expectations can help patients prepare.
                </p>
              </div>

              <div className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 space-y-4">
                <h3 className="text-xl sm:text-2xl font-bold font-outfit text-white">
                  Planning medical treatment in India?
                </h3>
                <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
                  Contact Aarogyatra Global Care to discuss your medical query and understand the coordination support available for your journey.
                </p>
                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <a
                    href={getPathForRoute('contact')}
                    onClick={(e) => handlePageNav(e, 'contact')}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-sm font-semibold transition-colors"
                  >
                    <span>Contact Us</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <span className="text-teal-300 text-sm font-semibold">
                    Your journey to better health.
                  </span>
                </div>
              </div>

              <div className="pt-2">
                <EnquiryForm
                  sourceForm="Why Choose India Blog"
                  idPrefix="blog2-enquiry"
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
                  Frequently asked questions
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

            {/* References */}
            <section className="bg-white rounded-3xl p-6 sm:p-10 shadow-xs border border-slate-200/80 space-y-4">
              <div className="flex items-center gap-2.5">
                <FileText className="w-5 h-5 text-teal-700 shrink-0" />
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 font-outfit">
                  References
                </h2>
              </div>
              <ul className="space-y-3 text-sm text-slate-700">
                {referenceLinks.map((ref) => (
                  <li key={ref.url} className="flex flex-wrap items-center gap-2">
                    <Globe className="w-4 h-4 text-slate-400 shrink-0" />
                    <span>{ref.label}:</span>
                    <a
                      href={ref.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-teal-700 hover:text-teal-800 underline inline-flex items-center gap-1"
                    >
                      <span>{ref.linkText}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Sticky Right Sidebar */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            {/* Table of Contents */}
            <div className="bg-white rounded-3xl p-6 shadow-xs border border-slate-200/80 space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 font-outfit">
                In This Article
              </h3>
              <nav aria-label="Article sections" className="space-y-1.5 text-sm">
                {[
                  { href: '#introduction', label: 'Overview' },
                  { href: '#medical-specialities', label: '1. Wide Range of Specialities' },
                  { href: '#specialist-consultations', label: '2. Pre-Travel Consultations' },
                  { href: '#quality-standards', label: '3. Hospitals & Quality Standards' },
                  { href: '#treatment-costs', label: '4. Understanding Costs' },
                  { href: '#patient-support', label: '5. International Patient Support' },
                  { href: '#how-aarogyatra-helps', label: 'How Aarogyatra Can Help' },
                  { href: '#making-informed-decision', label: 'Making an Informed Decision' },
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
              <a
                href={getPathForRoute('medical-tourism-india-guide')}
                onClick={(e) => handlePageNav(e, 'medical-tourism-india-guide')}
                className="block p-4 rounded-2xl bg-slate-50 hover:bg-teal-50/70 border border-slate-200/80 hover:border-teal-200 transition-colors space-y-1.5 group"
              >
                <span className="text-[11px] font-bold uppercase tracking-wider text-teal-700">
                  Blog 01
                </span>
                <p className="text-sm font-bold text-slate-900 group-hover:text-teal-800 leading-snug">
                  Medical Tourism in India: A Complete Guide for International Patients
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
                href="#making-informed-decision"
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
