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
    q: 'Do I need a Medical Visa to travel to India for treatment?',
    a: 'Foreign nationals travelling to India for planned medical treatment should check the Medical Visa or e-Medical Visa requirements applicable to their nationality and treatment. The appropriate visa category should be confirmed through official Indian visa sources.'
  },
  {
    q: 'Can I apply for an Indian Medical Visa online?',
    a: 'Eligible foreign nationals can apply for an e-Medical Visa through the official Indian e-Visa portal. Other applicants may need to follow the regular Medical Visa process through the relevant Indian mission or authorised visa application centre.'
  },
  {
    q: 'Can my family member travel with me?',
    a: "Eligible family members or attendants may apply for a Medical Attendant Visa. The number of attendants permitted depends on the applicable rules and the patient's nationality."
  },
  {
    q: 'What documents do I need from the hospital?',
    a: "Applicants may need a hospital invitation or confirmation letter containing relevant patient and treatment details. The exact requirements should be checked against the official checklist for the applicant's country."
  },
  {
    q: 'How early should I apply for a Medical Visa?',
    a: 'Apply well in advance of your planned travel. Processing time varies by nationality, visa category and verification requirements. Check the current instructions on the official portal before applying.'
  },
  {
    q: 'Can I extend my Medical Visa if my treatment takes longer?',
    a: 'An extension may be considered in certain circumstances, subject to the applicable rules and approval by the competent authorities. Patients should check the conditions of their specific visa and contact the relevant FRRO/FRO before their authorised stay expires.'
  },
  {
    q: 'Where can I check my Medical Visa application status?',
    a: 'Applicants should use the official Indian e-Visa portal or follow the instructions provided by the relevant Indian mission or authorised visa application centre, depending on the application route.'
  }
];

const referenceLinks = [
  {
    label: 'Government of India — Indian e-Visa Portal',
    url: 'https://indianvisaonline.gov.in/evisa/',
    linkText: 'Visit e-Visa portal'
  },
  {
    label: 'Government of India — Indian Visa Online Portal',
    url: 'https://indianvisaonline.gov.in/visa/',
    linkText: 'Visit visa portal'
  },
  {
    label: 'Government of India — Medical and Ayush Visa Portal',
    url: 'https://indianfrro.gov.in/frro/medicalvaluetravel',
    linkText: 'Visit portal'
  },
  {
    label: 'Government of India — e-FRRO Portal',
    url: 'https://indianfrro.gov.in/eservices/',
    linkText: 'Visit e-FRRO portal'
  },
  {
    label: 'Press Information Bureau, Ministry of Home Affairs — Government of India rationalises Indian visa regime (11 November 2026)',
    url: 'https://www.pib.gov.in/PressReleseDetailm.aspx?PRID=2335182&lang=1&reg=3',
    linkText: 'View official release'
  },
  {
    label: 'Government of India — Official e-Visa portal (current e-M1V, e-M2V, e-M3V and e-M4V validity and eligibility)',
    url: 'https://indianvisaonline.gov.in/evisa/',
    linkText: 'Visit e-Visa portal'
  },
  {
    label: 'High Commission of India, Singapore — Visa Services and Medical Visa Information',
    url: 'https://www.hcisingapore.gov.in/',
    linkText: 'Visit portal'
  }
];

export default function MedicalVisaGuidePage({ setActivePage, setSelectedSpecialtyId }) {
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
            BLOG 04
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold font-outfit text-white leading-tight">
            Medical Visa for India: A Guide for International Patients
          </h1>
          <p className="text-slate-200 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed font-normal">
            Understand the application process, required documents, visa types and official Indian visa portals
          </p>
          <p className="text-xs sm:text-sm text-teal-200/90 pt-1">
            Published <time dateTime="2026-12-23">23 Dec 2026</time> · Reviewed by{' '}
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
            <section id="introduction" className="bg-white rounded-3xl p-6 sm:p-10 shadow-xs border border-slate-200/80 space-y-5 scroll-mt-24">
              <div className="rounded-2xl overflow-hidden border border-slate-200 bg-slate-50">
                <img
                  src="/images/medical-visa-for-india-v2.jpg"
                  alt="Medical Visa for India: A Guide for International Patients infographic covering updated visa types (M-1, M-3, M-2, M-4, V-1), documents to prepare, application process, and before you travel checklist"
                  width="1600"
                  height="900"
                  className="w-full h-auto object-contain"
                  decoding="async"
                />
              </div>

              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-outfit pt-2">
                Introduction
              </h2>
              <p className="text-slate-700 leading-relaxed">
                Travelling to another country for medical treatment involves more than choosing a hospital and consulting a specialist. International patients also need to understand the visa process, prepare the required documents and plan their travel carefully.
              </p>
              <p className="text-slate-700 leading-relaxed">
                India is a destination for patients seeking a wide range of medical services, including{' '}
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
                  orthopaedic procedures
                </a>
                , neurosurgery, organ transplant evaluation and other specialised treatments.
              </p>
              <p className="text-slate-700 leading-relaxed">
                For patients planning to travel to India, understanding the Medical Visa process is an important part of preparing for the journey.
              </p>
              <p className="text-slate-700 leading-relaxed">
                In this guide, we explain the types of Medical Visas available, the documents patients may need, how to apply through the official portals and what accompanying family members should know.
              </p>
            </section>

            {/* Section 1 */}
            <section id="what-is-medical-visa" className="bg-white rounded-3xl p-6 sm:p-10 shadow-xs border border-slate-200/80 space-y-5 scroll-mt-24">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-outfit">
                1. What Is a Medical Visa for India?
              </h2>
              <p className="text-slate-700 leading-relaxed">
                A Medical Visa is a visa category for foreign nationals whose purpose of travelling to India is to receive medical treatment at an established, recognised or specialised healthcare facility, subject to the applicable Government of India rules.
              </p>
              <p className="text-slate-700 leading-relaxed">
                Depending on the applicant&apos;s nationality and eligibility, patients may be able to apply through the regular Medical Visa process or the e-Medical Visa facility.
              </p>
              <p className="text-slate-700 leading-relaxed">
                The appropriate visa category depends on the purpose of travel, nationality, treatment arrangements and the instructions issued by the Indian authorities.
              </p>
              <p className="text-slate-700 leading-relaxed">
                Patients should check the latest requirements before applying rather than assuming that the same process applies to every country.
              </p>
            </section>

            {/* Section 2 */}
            <section id="visa-types" className="bg-white rounded-3xl p-6 sm:p-10 shadow-xs border border-slate-200/80 space-y-6 scroll-mt-24">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-outfit">
                2. Types of Medical and Visitor Visas for India (Updated December 2026)
              </h2>

              <div className="space-y-3">
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 font-outfit">
                  Medical Visa – M-1 (non-AYUSH treatment)
                </h3>
                <p className="text-slate-700 leading-relaxed">
                  M-1 is for foreign nationals travelling to India for medical treatment other than treatment under AYUSH systems. Under the revised framework announced on 11 November 2026, M-1 is generally granted for one year with multiple entries. Eligible applicants may use the corresponding e-Medical Visa route, e-M1V, through the official e-Visa portal, which currently displays one-year (365-day) validity from arrival with multiple entries. The regular and electronic application routes remain subject to nationality-specific eligibility and the relevant Indian authorities&apos; instructions.
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 font-outfit">
                  Medical Attendant Visa – M-2 (attendant for M-1)
                </h3>
                <p className="text-slate-700 leading-relaxed">
                  M-2 is for an eligible attendant accompanying a patient holding an M-1 Medical Visa. The corresponding electronic category, e-M2V, is listed on the official e-Visa portal for eligible applicants. The attendant&apos;s application is linked to the patient&apos;s medical visa and must meet the applicable requirements. The official portal states that no more than two e-Medical Attendant Visas may be granted against one e-Medical Visa.
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 font-outfit">
                  Medical Visa – M-3 (AYUSH treatment)
                </h3>
                <p className="text-slate-700 leading-relaxed">
                  M-3 is for foreign nationals travelling to India for treatment under AYUSH systems. Eligible applicants may use the corresponding e-Medical Visa route, e-M3V, through the official e-Visa portal. The portal currently displays one-year (365-day) validity from arrival with multiple entries for this electronic category. Applicants should confirm that the proposed treatment and their nationality qualify under the current M-3/e-M3V instructions.
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 font-outfit">
                  Medical Attendant Visa – M-4 (attendant for M-3)
                </h3>
                <p className="text-slate-700 leading-relaxed">
                  M-4 is for an eligible attendant accompanying a patient travelling under an M-3 visa for AYUSH treatment. The corresponding electronic category, e-M4V, is listed on the official e-Visa portal for eligible applicants. The attendant&apos;s application is associated with the patient&apos;s M-3 treatment journey and is subject to the applicable nationality, documentation and visa conditions.
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 font-outfit">
                  Visitor Visa – V-1 (short medical visits)
                </h3>
                <p className="text-slate-700 leading-relaxed">
                  The revised Visitor Visa framework includes eligible short-term medical consultations and short-duration medical treatment under V-1. The Ministry of Home Affairs announcement describes V-1 as a 30-day, multiple-entry visa. It is intended for qualifying short visits and should not be assumed to replace M-1 or M-3 when a patient is travelling to India for planned medical treatment. Applicants should verify whether their purpose and nationality qualify for V-1 before applying.
                </p>
              </div>
            </section>

            {/* Section 3 */}
            <section id="who-can-apply" className="bg-white rounded-3xl p-6 sm:p-10 shadow-xs border border-slate-200/80 space-y-5 scroll-mt-24">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-outfit">
                3. Who Can Apply for a Medical Visa?
              </h2>
              <p className="text-slate-700 leading-relaxed">
                Foreign nationals intending to travel to India for medical treatment may be eligible to apply for a Medical Visa, subject to the conditions set by the Government of India.
              </p>
              <p className="text-slate-700 leading-relaxed">This may include patients seeking:</p>
              <ul className="space-y-2.5 text-slate-700 leading-relaxed list-disc pl-6">
                <li>
                  <a
                    href={getPathForRoute('specialty-detail', 'cardiac-care')}
                    onClick={(e) => handleSpecialtyNav(e, 'cardiac-care')}
                    className="font-semibold text-teal-700 hover:text-teal-800 underline decoration-teal-300 underline-offset-4"
                  >
                    Cardiac treatment and heart surgery
                  </a>
                </li>
                <li>
                  <a
                    href={getPathForRoute('specialty-detail', 'oncology')}
                    onClick={(e) => handleSpecialtyNav(e, 'oncology')}
                    className="font-semibold text-teal-700 hover:text-teal-800 underline decoration-teal-300 underline-offset-4"
                  >
                    Cancer diagnosis and treatment
                  </a>
                </li>
                <li>
                  <a
                    href={getPathForRoute('specialty-detail', 'orthopedics-joint-replacement')}
                    onClick={(e) => handleSpecialtyNav(e, 'orthopedics-joint-replacement')}
                    className="font-semibold text-teal-700 hover:text-teal-800 underline decoration-teal-300 underline-offset-4"
                  >
                    Knee and hip replacement
                  </a>
                </li>
                <li>Neurosurgery and spine treatment</li>
                <li>Organ transplant evaluation</li>
                <li>
                  <a
                    href={getPathForRoute('specialty-detail', 'kidney-urology')}
                    onClick={(e) => handleSpecialtyNav(e, 'kidney-urology')}
                    className="font-semibold text-teal-700 hover:text-teal-800 underline decoration-teal-300 underline-offset-4"
                  >
                    Kidney and liver-related treatment
                  </a>
                </li>
                <li>Other specialised medical procedures</li>
              </ul>
              <p className="text-slate-700 leading-relaxed">
                The treatment should be planned with an eligible healthcare facility in India. The hospital&apos;s documentation and the patient&apos;s medical details may form part of the visa application.
              </p>
            </section>

            {/* Section 4 */}
            <section id="documents-required" className="bg-white rounded-3xl p-6 sm:p-10 shadow-xs border border-slate-200/80 space-y-6 scroll-mt-24">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-outfit">
                4. Documents Required for a Medical Visa
              </h2>
              <p className="text-slate-700 leading-relaxed">
                The exact document checklist can vary depending on the applicant&apos;s nationality, the Indian mission handling the application and whether the patient is applying for a regular Medical Visa or an e-Medical Visa.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200 space-y-3">
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 font-outfit">
                    Patient Documents
                  </h3>
                  <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5 leading-relaxed">
                    <li>Valid passport and passport details</li>
                    <li>Recent passport-size photograph as per specifications</li>
                    <li>Completed visa application form, where applicable</li>
                    <li>Medical reports and relevant investigation records</li>
                    <li>Hospital invitation or confirmation letter from India</li>
                    <li>Details of the proposed treatment or appointment, where requested</li>
                  </ul>
                </div>

                <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200 space-y-3">
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 font-outfit">
                    Medical Attendant Documents
                  </h3>
                  <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5 leading-relaxed">
                    <li>Valid passport</li>
                    <li>Photograph and completed application form, as applicable</li>
                    <li>Proof of relationship or supporting details, if requested</li>
                    <li>Patient&apos;s Medical Visa details and hospital documentation, where required</li>
                  </ul>
                </div>
              </div>

              <p className="text-slate-700 leading-relaxed">
                The hospital invitation or confirmation letter is an important supporting document. It may include the patient&apos;s details, proposed treatment, hospital information and expected dates of treatment.
              </p>
              <p className="text-slate-700 leading-relaxed">
                Applicants should refer to the official checklist for their country before submitting documents. Additional documents may be requested by the relevant Indian mission.
              </p>
            </section>

            {/* Section 5 */}
            <section id="how-to-apply" className="bg-white rounded-3xl p-6 sm:p-10 shadow-xs border border-slate-200/80 space-y-6 scroll-mt-24">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-outfit">
                5. How to Apply for a Medical Visa to India
              </h2>
              <p className="text-slate-700 leading-relaxed">
                Applying for a Medical Visa is an important step when planning your treatment journey in India. The process involves selecting the appropriate visa category, arranging hospital documentation and submitting the application through the official Indian visa portal.
              </p>

              <div className="space-y-5">
                <div className="border-l-4 border-teal-600 pl-5 space-y-1.5">
                  <h3 className="text-lg font-bold text-slate-900 font-outfit">
                    Step 1: Share Your Medical Reports
                  </h3>
                  <p className="text-slate-700 leading-relaxed">
                    Begin by collecting your medical reports, diagnosis details, investigation results and previous treatment records. These documents help the Indian hospital understand your medical condition and assess your treatment requirements.
                  </p>
                </div>

                <div className="border-l-4 border-teal-600 pl-5 space-y-1.5">
                  <h3 className="text-lg font-bold text-slate-900 font-outfit">
                    Step 2: Connect With a Hospital in India
                  </h3>
                  <p className="text-slate-700 leading-relaxed">
                    Based on your medical requirements, connect with a suitable hospital and specialist in India. You may be able to arrange an initial online consultation to discuss your reports and understand the proposed treatment plan.
                  </p>
                </div>

                <div className="border-l-4 border-teal-600 pl-5 space-y-1.5">
                  <h3 className="text-lg font-bold text-slate-900 font-outfit">
                    Step 3: Obtain the Hospital Invitation Letter
                  </h3>
                  <p className="text-slate-700 leading-relaxed">
                    Once the hospital has reviewed your case and the treatment arrangements are being considered, request the required hospital invitation or confirmation letter.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    For the regular Medical Visa process, hospitals participating in the Government of India&apos;s{' '}
                    <a
                      href="https://indianfrro.gov.in/frro/medicalvaluetravel"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-teal-700 hover:text-teal-800 underline decoration-teal-300 underline-offset-4 inline-flex items-center gap-1"
                    >
                      <span>Medical and Ayush Visa Portal</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>{' '}
                    can generate the required medical invitation documentation through the portal.
                  </p>
                </div>

                <div className="border-l-4 border-teal-600 pl-5 space-y-3">
                  <h3 className="text-lg font-bold text-slate-900 font-outfit">
                    Step 4: Choose the Appropriate Visa Application Process
                  </h3>
                  <p className="text-slate-700 leading-relaxed">
                    There are two main application routes, depending on your nationality and eligibility.
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-teal-50/70 border border-teal-200 rounded-2xl p-4 space-y-2">
                      <div className="text-sm font-bold text-slate-900 font-outfit">
                        Option A: e-Medical Visa
                      </div>
                      <p className="text-sm text-slate-700 leading-relaxed">
                        Eligible applicants can apply online through the official Indian e-Visa portal.
                      </p>
                      <a
                        href="https://indianvisaonline.gov.in/evisa/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-800 hover:text-teal-900 underline underline-offset-4"
                      >
                        <span>indianvisaonline.gov.in/evisa</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                    <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-2">
                      <div className="text-sm font-bold text-slate-900 font-outfit">
                        Option B: Regular Medical Visa
                      </div>
                      <p className="text-sm text-slate-700 leading-relaxed">
                        Complete the online visa application through the Indian Visa Online portal and follow your Indian Embassy, High Commission or authorised visa centre instructions.
                      </p>
                      <a
                        href="https://indianvisaonline.gov.in/visa/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-800 hover:text-teal-900 underline underline-offset-4"
                      >
                        <span>indianvisaonline.gov.in/visa</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                  <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-2">
                    <div className="text-sm font-bold text-slate-900 font-outfit">
                      Medical and Ayush Visa Portal
                    </div>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      This is the Government of India&apos;s portal used by participating hospitals for medical visa pre-validation and the generation of relevant invitation and extension letters.
                    </p>
                    <a
                      href="https://indianfrro.gov.in/frro/medicalvaluetravel"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-800 hover:text-teal-900 underline underline-offset-4"
                    >
                      <span>indianfrro.gov.in/frro/medicalvaluetravel</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Patients can visit these official portals while reading this guide to check nationality eligibility, application instructions, document requirements and the process applicable to their visa category.
                  </p>
                </div>

                <div className="border-l-4 border-teal-600 pl-5 space-y-2">
                  <h3 className="text-lg font-bold text-slate-900 font-outfit">
                    Step 5: Submit Your Application and Track Its Status
                  </h3>
                  <p className="text-slate-700 leading-relaxed">
                    Complete the application carefully, upload or submit the required documents and pay the applicable visa fee through the official process.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    Follow the application status through the relevant portal or the instructions provided by the Indian mission or authorised visa application centre.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    Processing times may vary depending on nationality, application type and additional verification requirements. Submission of an application does not guarantee visa approval.
                  </p>
                </div>
              </div>

              <p className="text-slate-700 leading-relaxed bg-slate-50 border border-slate-200 rounded-xl p-4 text-sm">
                For assistance throughout the process, Aarogyatra Global Care can be your medical travel coordination partner, helping you coordinate with hospitals, obtain the required treatment-related documentation and understand the applicable visa application process.
              </p>
            </section>

            {/* Section 6 */}
            <section id="family-member" className="bg-white rounded-3xl p-6 sm:p-10 shadow-xs border border-slate-200/80 space-y-5 scroll-mt-24">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-outfit">
                6. Can a Family Member Accompany the Patient?
              </h2>
              <p className="text-slate-700 leading-relaxed">
                Yes. Eligible attendants may apply for the corresponding Medical Attendant category: M-2 for an M-1 patient, or M-4 for an M-3 AYUSH patient. The e-Visa portal lists e-M2V and e-M4V variants for eligible applicants. The official portal states that no more than two e-Medical Attendant Visas are granted against one e-Medical Visa; other routes or nationalities may have different conditions.
              </p>
              <p className="text-slate-700 leading-relaxed">
                Eligible family members or attendants can apply for a Medical Attendant Visa, subject to the applicable rules. The number of attendants permitted may depend on the patient&apos;s nationality and visa category.
              </p>
              <p className="text-slate-700 leading-relaxed">
                It is advisable to plan the accompanying person&apos;s visa application along with the patient&apos;s application so that both travel arrangements can be coordinated.
              </p>
            </section>

            {/* Section 7 */}
            <section id="processing-time" className="bg-white rounded-3xl p-6 sm:p-10 shadow-xs border border-slate-200/80 space-y-5 scroll-mt-24">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-outfit">
                7. How Long Does It Take to Get a Medical Visa?
              </h2>
              <p className="text-slate-700 leading-relaxed">
                There is no single processing timeline that applies to every applicant.
              </p>
              <p className="text-slate-700 leading-relaxed">Visa processing may depend on:</p>
              <ul className="space-y-2 text-slate-700 leading-relaxed list-disc pl-6">
                <li>The applicant&apos;s country of residence and nationality</li>
                <li>The type of visa being requested</li>
                <li>Completeness of the application</li>
                <li>Additional document or verification requirements</li>
                <li>The workload of the relevant Indian mission</li>
              </ul>
              <p className="text-slate-700 leading-relaxed">
                Patients should apply sufficiently in advance of their planned travel and avoid making non-refundable travel arrangements before receiving the visa.
              </p>
              <p className="text-slate-700 leading-relaxed">
                Also check the validity, permitted stay and entry conditions printed on the approved visa or electronic travel authorisation. These conditions can differ by visa category and applicant.
              </p>
            </section>

            {/* Section 8 */}
            <section id="extend-stay" className="bg-white rounded-3xl p-6 sm:p-10 shadow-xs border border-slate-200/80 space-y-5 scroll-mt-24">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-outfit">
                8. What If You Need to Extend Your Stay in India?
              </h2>
              <p className="text-slate-700 leading-relaxed">
                Some medical treatments may require additional time in India due to ongoing treatment, recovery, rehabilitation or follow-up consultations.
              </p>
              <p className="text-slate-700 leading-relaxed">
                If you anticipate staying longer than your permitted visa period, it is important to understand the rules applicable to your visa category and seek guidance before your authorised stay expires.
              </p>

              <h3 className="text-lg sm:text-xl font-bold text-slate-900 font-outfit pt-2">
                Can a Medical Visa Be Extended?
              </h3>
              <p className="text-slate-700 leading-relaxed">
                A regular Medical Visa may be eligible for an extension in certain circumstances, subject to the applicable Government of India guidelines, supporting medical documents and approval by the competent authorities.
              </p>
              <p className="text-slate-700 leading-relaxed">
                The process may require a medical certificate or supporting letter from the treating hospital explaining why the patient needs to remain in India for a longer period.
              </p>
              <p className="text-slate-700 leading-relaxed">
                Visa extension conditions can differ by visa category and nationality. Patients holding an e-Visa should carefully check the conditions applicable to their specific visa and seek guidance from the relevant FRRO/FRO if they need to remain in India longer.
              </p>

              <h3 className="text-lg sm:text-xl font-bold text-slate-900 font-outfit pt-2">
                How to Apply for a Visa Extension
              </h3>
              <p className="text-slate-700 leading-relaxed">
                Patients who require an extension should contact the relevant Foreigners Regional Registration Office (FRRO) or Foreigners Registration Office (FRO) and follow the applicable process. They may be asked to provide:
              </p>
              <ul className="space-y-2 text-slate-700 leading-relaxed list-disc pl-6">
                <li>Valid passport and existing visa details</li>
                <li>Medical certificate or supporting letter from the treating hospital</li>
                <li>Details explaining why additional treatment or recovery time is required</li>
                <li>Updated treatment schedule or hospital confirmation</li>
                <li>Other documents requested by the relevant authorities</li>
              </ul>
              <p className="text-slate-700 leading-relaxed">
                The Government of India&apos;s e-FRRO portal provides online immigration-related services, including visa extension applications for eligible foreign nationals:{' '}
                <a
                  href="https://indianfrro.gov.in/eservices/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-teal-700 hover:text-teal-800 underline decoration-teal-300 underline-offset-4 inline-flex items-center gap-1"
                >
                  <span>indianfrro.gov.in/eservices</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </p>
              <p className="text-slate-700 leading-relaxed">
                If your treatment or recovery requires you to extend your stay in India, Aarogyatra Global Care can assist with coordinating the required medical documents and guiding you through the applicable extension process in coordination with the hospital and relevant authorities.
              </p>
              <p className="text-xs sm:text-sm text-slate-600 bg-slate-50 border border-slate-200 rounded-xl p-4 leading-relaxed">
                <strong>Please note:</strong> Visa extensions are subject to the applicable rules and approval by the competent Indian authorities. Aarogyatra Global Care can assist with coordination and documentation guidance but cannot guarantee an extension or approve a visa application.
              </p>
            </section>

            {/* Section 9 */}
            <section id="before-travelling" className="bg-white rounded-3xl p-6 sm:p-10 shadow-xs border border-slate-200/80 space-y-5 scroll-mt-24">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-outfit">
                9. Important Things to Check Before Travelling to India
              </h2>
              <p className="text-slate-700 leading-relaxed">
                Before travelling for treatment, international patients should consider the following:
              </p>
              <ul className="space-y-2 text-slate-700 leading-relaxed list-disc pl-6">
                <li>Check the visa eligibility and requirements for your nationality.</li>
                <li>Ensure that your passport details and application information are accurate.</li>
                <li>Obtain the necessary hospital documentation before applying.</li>
                <li>Keep digital and physical copies of your medical reports and prescriptions.</li>
                <li>Apply for the appropriate visa for both the patient and accompanying attendant.</li>
                <li>Confirm your hospital appointment and expected treatment schedule.</li>
                <li>Review your visa validity and permitted stay before finalising travel.</li>
                <li>Keep contact details for the hospital and your travel coordinator accessible.</li>
              </ul>
              <p className="text-slate-700 leading-relaxed">
                Planning these details in advance can help reduce avoidable delays and make the medical journey more organised.
              </p>
            </section>

            {/* Section 10 */}
            <section id="aarogyatra-support" className="bg-white rounded-3xl p-6 sm:p-10 shadow-xs border border-slate-200/80 space-y-5 scroll-mt-24">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-outfit">
                10. How Aarogyatra Global Care Supports Your Medical Journey
              </h2>
              <p className="text-slate-700 leading-relaxed">
                Planning medical treatment in another country can feel overwhelming, especially when patients are unfamiliar with the hospitals, documentation and travel process. At Aarogyatra Global Care, we support international patients throughout their medical travel journey to India.
              </p>
              <p className="text-slate-700 leading-relaxed">Our assistance may include:</p>
              <ul className="space-y-2 text-slate-700 leading-relaxed list-disc pl-6">
                <li>Understanding the patient&apos;s medical requirements and collecting relevant reports.</li>
                <li>Coordinating initial consultations with suitable specialists and hospitals.</li>
                <li>Assisting with hospital communication and treatment-related documentation.</li>
                <li>Providing guidance on the Medical Visa application process and required hospital documents.</li>
                <li>Helping coordinate travel, accommodation and local arrangements.</li>
                <li>Supporting communication and coordination during the patient&apos;s stay in India.</li>
              </ul>
              <p className="text-slate-700 leading-relaxed">
                Our aim is to make the process more organised and easier to navigate, so patients and their families can focus on their healthcare journey.
              </p>
              <p className="text-xs sm:text-sm text-slate-600 bg-slate-50 border border-slate-200 rounded-xl p-4 leading-relaxed">
                <strong>Please note:</strong> Aarogyatra Global Care provides medical travel coordination and visa-process guidance. Visa eligibility, approval, validity and extensions are determined solely by the relevant Government of India authorities.
              </p>
            </section>

            {/* Conclusion & Embedded Enquiry Form */}
            <section
              id="conclusion"
              className="bg-white rounded-3xl p-6 sm:p-10 shadow-md border border-slate-200 space-y-8 scroll-mt-24"
            >
              <div className="space-y-4">
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-outfit">
                  Conclusion
                </h2>
                <p className="text-slate-700 leading-relaxed">
                  A medical journey to another country requires careful preparation, and understanding the visa process is an important first step. By arranging medical records, hospital documentation and the appropriate visa application in advance, international patients can prepare more confidently for treatment in India.
                </p>
              </div>

              <div className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 space-y-4">
                <h3 className="text-xl sm:text-2xl font-bold font-outfit text-white">
                  Planning medical treatment in India?
                </h3>
                <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
                  Aarogyatra Global Care can help coordinate the process, from initial hospital communication to travel and patient support.
                </p>
                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <a
                    href={getPathForRoute('contact')}
                    onClick={(e) => handlePageNav(e, 'contact')}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-600 text-white text-sm font-semibold transition-colors"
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
                  sourceForm="Medical Visa Guide Blog"
                  idPrefix="blog4-enquiry"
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
                  Frequently Asked Questions (FAQs)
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

            {/* References & Disclaimer */}
            <section className="bg-white rounded-3xl p-6 sm:p-10 shadow-xs border border-slate-200/80 space-y-5">
              <div className="flex items-center gap-2.5">
                <FileText className="w-5 h-5 text-teal-700 shrink-0" />
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 font-outfit">
                  References and Further Reading
                </h2>
              </div>
              <ul className="space-y-3 text-sm text-slate-700">
                {referenceLinks.map((ref, idx) => (
                  <li key={`${ref.label}-${idx}`} className="flex flex-wrap items-center gap-2">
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
              <p className="text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded-xl p-4 leading-relaxed">
                <strong>Disclaimer:</strong> Visa requirements, eligibility, document checklists, processing times and extension rules may change. Requirements can also vary by nationality and visa category. This article is for general information only and should not be treated as legal or immigration advice. Always verify the latest requirements through the official Government of India portals and the relevant Indian Embassy, High Commission or Consulate before applying.
              </p>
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
                  { href: '#introduction', label: 'Introduction' },
                  { href: '#what-is-medical-visa', label: '1. What Is a Medical Visa?' },
                  { href: '#visa-types', label: '2. Types of Medical Visas' },
                  { href: '#who-can-apply', label: '3. Who Can Apply?' },
                  { href: '#documents-required', label: '4. Documents Required' },
                  { href: '#how-to-apply', label: '5. How to Apply (5 Steps)' },
                  { href: '#family-member', label: '6. Accompanying Family' },
                  { href: '#processing-time', label: '7. Processing Time' },
                  { href: '#extend-stay', label: '8. Extending Your Stay' },
                  { href: '#before-travelling', label: '9. Pre-Travel Checklist' },
                  { href: '#aarogyatra-support', label: '10. How Aarogyatra Supports You' },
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
                Need help with your medical journey?
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Fill in our enquiry form directly on this page to connect with Aarogyatra Global Care.
              </p>
              <a
                href="#conclusion"
                className="inline-flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl bg-teal-700 hover:bg-teal-600 text-white text-sm font-semibold transition-colors"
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
