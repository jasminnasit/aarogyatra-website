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
    q: 'Is the hospital estimate the final treatment cost?',
    a: 'Not necessarily. It is based on the information and assumptions available when it is prepared. Additional investigations, changes in care or a longer stay may affect the final bill.'
  },
  {
    q: 'Should I compare only the total amount quoted by hospitals?',
    a: 'No. Compare the proposed treatment, inclusions, exclusions, room category, expected stay and assumptions behind each estimate.'
  },
  {
    q: 'Are flights and accommodation included in hospital packages?',
    a: "They may be separate. Ask for written confirmation of what the hospital or facilitator's arrangement includes."
  },
  {
    q: 'Can my insurance cover treatment in India?',
    a: "Coverage depends on your policy and insurer's requirements. Confirm eligibility, authorisation and documentation directly with your insurer before relying on reimbursement."
  },
  {
    q: 'What should I do if the treatment plan or estimate changes?',
    a: 'Ask the treating team to explain the clinical reason and request an updated estimate with the changed items identified. Discuss the options and payment implications before planned changes proceed, where feasible.'
  }
];

const referenceLinks = [
  {
    label: 'Press Information Bureau, Government of India — Healthcare service-rate transparency',
    url: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2322150&lang=1&reg=3',
    linkText: 'View official release'
  }
];

export default function MedicalTreatmentCostPage({ setActivePage, setSelectedSpecialtyId }) {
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
            BLOG 03
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold font-outfit text-white leading-tight">
            Cost of Medical Treatment in India: What International Patients Should Know
          </h1>
          <p className="text-slate-200 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed font-normal">
            What hospital estimates include, extra expenses to plan for, and questions to ask before travelling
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
                  src="/images/medical-treatment-cost-india.jpg"
                  alt="Cost of Medical Treatment in India: What International Patients Should Know infographic showing the pre-travel budget checklist including hospital care, travel, stay, companion, and contingency, and how Aarogyatra Global Care helps"
                  width="1024"
                  height="576"
                  className="w-full h-auto object-contain"
                  decoding="async"
                />
              </div>

              <p className="text-slate-700 leading-relaxed text-base sm:text-lg">
                When planning medical treatment abroad, the cost is an important part of the decision. For international patients, the amount quoted by a hospital is only one part of the overall budget. The final expense may depend on the treatment recommended, the hospital, the patient's condition, the length of stay and whether additional care is needed.
              </p>
              <p className="text-slate-700 leading-relaxed">
                A useful first step is to ask for a written estimate based on the medical information available. Use it to understand the proposed care and plan your budget—not as a guarantee of the final bill.
              </p>
            </section>

            {/* Section 1: What can a hospital treatment estimate include? */}
            <section id="estimate-inclusions" className="bg-white rounded-3xl p-6 sm:p-10 shadow-xs border border-slate-200/80 space-y-5 scroll-mt-24">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-outfit">
                What can a hospital treatment estimate include?
              </h2>
              <p className="text-slate-700 leading-relaxed">
                The details vary by hospital and treatment. Ask the hospital to explain whether the estimate includes:
              </p>
              <ul className="space-y-2.5 text-slate-700 leading-relaxed list-disc pl-6">
                <li>Specialist consultation and pre-treatment investigations</li>
                <li>Hospital room and nursing charges</li>
                <li>Surgeon, anaesthetist and other professional fees</li>
                <li>The planned procedure or treatment</li>
                <li>Medicines, consumables and medical devices</li>
                <li>The expected length of admission and routine recovery care</li>
                <li>Follow-up consultations or investigations</li>
              </ul>
              <p className="text-slate-700 leading-relaxed">
                Do not assume that every item is included in a quoted package. Ask whether the estimate covers a specific implant or device, which room category it applies to, and whether medicines or investigations before and after admission are billed separately.
              </p>
            </section>

            {/* Section 2: What expenses may be outside the hospital estimate? */}
            <section id="outside-expenses" className="bg-white rounded-3xl p-6 sm:p-10 shadow-xs border border-slate-200/80 space-y-5 scroll-mt-24">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-outfit">
                What expenses may be outside the hospital estimate?
              </h2>
              <p className="text-slate-700 leading-relaxed">
                The total cost of travelling for treatment can include expenses beyond the hospital bill. Depending on your circumstances, budget separately for:
              </p>
              <ul className="space-y-2.5 text-slate-700 leading-relaxed list-disc pl-6">
                <li>Return flights and local transport</li>
                <li>Accommodation before admission or after discharge</li>
                <li>Meals and daily personal expenses</li>
                <li>Accommodation and other costs for an accompanying person</li>
                <li>Visa-related fees and travel insurance</li>
                <li>Interpreter or other support services, if required</li>
                <li>Additional hospital days, investigations or treatment if the clinical situation changes</li>
              </ul>
              <p className="text-slate-700 leading-relaxed">
                Ask the hospital or facilitator to clarify which travel and coordination services are included in any arrangement and which you will need to organise or pay for separately.
              </p>
            </section>

            {/* Section 3: Why can the final bill differ from the initial estimate? */}
            <section id="final-bill-differences" className="bg-white rounded-3xl p-6 sm:p-10 shadow-xs border border-slate-200/80 space-y-5 scroll-mt-24">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-outfit">
                Why can the final bill differ from the initial estimate?
              </h2>
              <p className="text-slate-700 leading-relaxed">
                A hospital prepares an initial estimate using the medical information available at the time, along with the expected treatment plan and length of stay. In many cases, the final bill may remain close to the estimate. However, the total can sometimes vary if the patient's needs or the course of treatment changes during their stay.
              </p>
              <p className="text-slate-700 leading-relaxed">
                For example, additional investigations, medicines, a longer hospital stay or a change in the treatment plan may affect the final cost. These are not changes that happen in every case; they depend on the individual patient's clinical needs.
              </p>
              <p className="text-slate-700 leading-relaxed">
                The estimate is intended to help patients understand and plan for the expected expenses. If a change becomes necessary, the hospital should explain the reason and provide updated cost information where feasible. Patients can ask the hospital to clarify any revised charges and what they relate to.
              </p>
              <p className="text-slate-700 leading-relaxed">
                A written estimate, along with a clear explanation of what is included and what may be charged separately, can help patients plan with greater confidence.
              </p>
            </section>

            {/* Section 4: How to compare hospital estimates */}
            <section id="compare-estimates" className="bg-white rounded-3xl p-6 sm:p-10 shadow-xs border border-slate-200/80 space-y-5 scroll-mt-24">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-outfit">
                How to compare hospital estimates
              </h2>
              <p className="text-slate-700 leading-relaxed">
                When comparing estimates from different hospitals, check that they are based on a similar proposed treatment and the same assumptions. A lower total may not cover the same services as a higher one.
              </p>
              <p className="text-slate-700 leading-relaxed font-medium">
                Use these questions when reviewing a quote:
              </p>
              <ol className="space-y-2.5 text-slate-700 leading-relaxed list-decimal pl-6">
                <li>What treatment or procedure is the estimate based on?</li>
                <li>Which consultations, tests, medicines, devices and hospital services are included?</li>
                <li>What is excluded or billed separately?</li>
                <li>What room category and length of stay have been assumed?</li>
                <li>What circumstances could change the estimate?</li>
                <li>How long is the estimate valid, and what deposit or payment schedule applies?</li>
                <li>What is the hospital's process for explaining and approving revised costs?</li>
              </ol>
              <p className="text-slate-700 leading-relaxed">
                Ask for the estimate in writing and keep a copy of the hospital's explanation of inclusions, exclusions and payment terms.
              </p>
            </section>

            {/* Section 5: A practical budget checklist before travelling */}
            <section id="budget-checklist" className="bg-white rounded-3xl p-6 sm:p-10 shadow-xs border border-slate-200/80 space-y-5 scroll-mt-24">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-outfit">
                A practical budget checklist before travelling
              </h2>
              <p className="text-slate-700 leading-relaxed">
                Before confirming travel, prepare a budget with separate amounts for:
              </p>
              <ul className="space-y-2.5 text-slate-700 leading-relaxed list-disc pl-6">
                <li><strong className="text-slate-900">Hospital care:</strong> the written estimate and any stated deposit</li>
                <li><strong className="text-slate-900">Travel:</strong> flights, visa-related costs and local transport</li>
                <li><strong className="text-slate-900">Stay:</strong> accommodation, meals and the expected duration in India</li>
                <li><strong className="text-slate-900">Companion:</strong> travel, accommodation and daily expenses for the person accompanying you</li>
                <li><strong className="text-slate-900">Contingency:</strong> a reserve for possible changes in the length of stay or care needs</li>
              </ul>
              <p className="text-slate-700 leading-relaxed">
                The appropriate contingency depends on the treatment and your circumstances. Ask the hospital what kinds of changes are possible in your case, and discuss financial planning with your family or insurer where relevant.
              </p>
            </section>

            {/* Section 6: Questions about insurance and payment */}
            <section id="insurance-payment" className="bg-white rounded-3xl p-6 sm:p-10 shadow-xs border border-slate-200/80 space-y-5 scroll-mt-24">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-outfit">
                Questions about insurance and payment
              </h2>
              <p className="text-slate-700 leading-relaxed">
                If you plan to use health insurance, contact your insurer before making financial commitments. Ask whether planned treatment abroad is covered, whether pre-authorisation is required, which providers or services are eligible, and what documents must be submitted. Do not assume that a hospital estimate means your insurer will approve or reimburse the expense.
              </p>
              <p className="text-slate-700 leading-relaxed">
                Also confirm the hospital's payment methods, deposit terms, cancellation or refund conditions, and the process for receiving an itemised final bill.
              </p>
            </section>

            {/* Section 7: How Aarogyatra Global Care can help */}
            <section id="how-aarogyatra-helps" className="bg-white rounded-3xl p-6 sm:p-10 shadow-xs border border-slate-200/80 space-y-5 scroll-mt-24">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-outfit">
                How Aarogyatra Global Care can help
              </h2>
              <p className="text-slate-700 leading-relaxed">
                Aarogyatra Global Care can help international patients coordinate communication with hospitals and specialists, share medical reports for review, arrange consultations where available, and understand the estimate and planning steps provided by the hospital.
              </p>
              <p className="text-slate-700 leading-relaxed">
                We can also help patients clarify which travel and accommodation arrangements may be available and what needs to be organised separately. The hospital determines its clinical recommendations and treatment charges; patients should request and review the hospital's written estimate and payment terms directly.
              </p>

              {/* Internal links to treatment pages */}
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

            {/* Plan with clear information & Embedded Enquiry Form */}
            <section
              id="plan-with-clear-info"
              className="bg-white rounded-3xl p-6 sm:p-10 shadow-md border border-slate-200 space-y-8 scroll-mt-24"
            >
              <div className="space-y-4">
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-outfit">
                  Plan with clear information
                </h2>
                <p className="text-slate-700 leading-relaxed">
                  The most useful treatment budget is one that explains what is included, what may cost extra, and what could change. Request a written estimate, ask questions about its assumptions, and plan for travel and accompanying-person expenses separately.
                </p>
              </div>

              <div className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 space-y-4">
                <h3 className="text-xl sm:text-2xl font-bold font-outfit text-white">
                  Planning treatment in India?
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
                  sourceForm="Medical Treatment Cost Blog"
                  idPrefix="blog3-enquiry"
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

            {/* References (without competitor reference) */}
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
                  { href: '#estimate-inclusions', label: 'What Estimates Include' },
                  { href: '#outside-expenses', label: 'Expenses Outside the Estimate' },
                  { href: '#final-bill-differences', label: 'Why Final Bills Can Differ' },
                  { href: '#compare-estimates', label: 'Comparing Hospital Estimates' },
                  { href: '#budget-checklist', label: 'Pre-Travel Budget Checklist' },
                  { href: '#insurance-payment', label: 'Insurance & Payment' },
                  { href: '#how-aarogyatra-helps', label: 'How Aarogyatra Can Help' },
                  { href: '#plan-with-clear-info', label: 'Enquiry Form' },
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
                href="#plan-with-clear-info"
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
