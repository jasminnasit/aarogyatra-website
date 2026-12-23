import { treatmentsData } from '../data/treatmentsData.js';
import { faqsData } from '../data/faqsData.js';

export const SITE_URL = 'https://www.aarogyatraglobalcare.com';

const ORG_REF = { '@id': `${SITE_URL}/#organization` };

const BLOG_SCHEMAS = {
  '/medical-tourism-india-guide/': {
    headline: 'Medical Tourism in India: A Complete Guide for International Patients',
    description: 'Explore medical tourism in India, treatment options, hospitals, costs and medical travel assistance for international patients.',
    image: `${SITE_URL}/images/medical-tourism-india-overview.jpg`,
    datePublished: '2026-11-29',
    dateModified: '2026-12-09',
    faqs: [
      { q: 'Why do international patients travel to India for medical treatment?', a: 'Patients consider India for its range of medical specialities, multispecialty hospitals, experienced doctors and different treatment options.' },
      { q: 'Which treatments can international patients explore in India?', a: 'Options include cardiac care, cancer treatment, orthopaedics, neurosurgery, organ transplantation, fertility care and dental treatment.' },
      { q: 'Is medical treatment in India affordable?', a: 'Costs may be comparatively lower for certain procedures, but actual expenses depend on the treatment, hospital and individual medical requirements.' },
      { q: 'Can patients consult Indian doctors before travelling?', a: 'Yes. International patients can explore online consultations and medical opinions from Indian specialists, subject to doctor and hospital availability.' },
      { q: 'How can Aarogyatra Global Care help?', a: 'Aarogyatra assists international patients with hospital coordination, specialist consultations, treatment estimates, visa guidance, travel arrangements and follow-up coordination.' }
    ]
  },
  '/why-international-patients-choose-india-for-medical-treatment/': {
    headline: 'Why Do International Patients Choose India for Medical Treatment?',
    description: 'Explore why international patients consider India for medical treatment, including specialist consultations, private hospitals, quality standards, cost planning and patient support.',
    image: `${SITE_URL}/images/why-international-patients-choose-india.jpg`,
    datePublished: '2026-12-09',
    dateModified: '2026-12-09',
    faqs: [
      { q: 'Why do international patients consider India for treatment?', a: 'Patients may consider India for its range of medical specialities, private hospitals, opportunities to consult specialists before travelling, and treatment options they can compare with care available in their home country.' },
      { q: 'Can I consult an Indian specialist before travelling?', a: 'Many hospitals and facilitators can help arrange online consultations, subject to specialist availability and the information provided. Share relevant reports securely and ask what the consultation can and cannot establish.' },
      { q: 'Can my treatment plan be confirmed before I arrive?', a: 'A preliminary plan may be discussed using your medical records and consultation. The treating team may change it after an in-person examination or additional investigations.' },
      { q: 'What do NABH and JCI mean?', a: 'NABH and JCI are healthcare accreditation programmes with standards related to quality and patient safety. Accreditation is one factor to consider and does not guarantee a particular clinical outcome.' },
      { q: 'How can I compare hospitals in India?', a: "Compare the relevant speciality, doctor's experience, hospital facilities, current accreditation status, written estimate, expected stay and international-patient support. Ask what is included in the estimate." },
      { q: 'How can Aarogyatra Global Care assist?', a: 'Aarogyatra Global Care can help coordinate hospital and specialist communication, report sharing, consultation arrangements, estimates, medical-visa guidance and travel support. Confirm the specific services available for your case.' }
    ]
  },
  '/medical-treatment-cost-in-india-international-patients/': {
    headline: 'Cost of Medical Treatment in India: What International Patients Should Know',
    description: 'Understand medical treatment costs in India, what hospital estimates may include, extra expenses to plan for, and questions to ask before travelling.',
    image: `${SITE_URL}/images/medical-treatment-cost-india.jpg`,
    datePublished: '2026-12-09',
    dateModified: '2026-12-09',
    faqs: [
      { q: 'Is the hospital estimate the final treatment cost?', a: 'Not necessarily. It is based on the information and assumptions available when it is prepared. Additional investigations, changes in care or a longer stay may affect the final bill.' },
      { q: 'Should I compare only the total amount quoted by hospitals?', a: 'No. Compare the proposed treatment, inclusions, exclusions, room category, expected stay and assumptions behind each estimate.' },
      { q: 'Are flights and accommodation included in hospital packages?', a: "They may be separate. Ask for written confirmation of what the hospital or facilitator's arrangement includes." },
      { q: 'Can my insurance cover treatment in India?', a: "Coverage depends on your policy and insurer's requirements. Confirm eligibility, authorisation and documentation directly with your insurer before relying on reimbursement." },
      { q: 'What should I do if the treatment plan or estimate changes?', a: 'Ask the treating team to explain the clinical reason and request an updated estimate with the changed items identified. Discuss the options and payment implications before planned changes proceed, where feasible.' }
    ]
  },
  '/medical-visa-for-india-international-patients/': {
    headline: 'Medical Visa for India: A Guide for International Patients',
    description: 'Planning medical treatment in India? Understand Medical Visa requirements, documents, application steps and official visa portals before starting your medical journey.',
    image: `${SITE_URL}/images/medical-visa-for-india-v2.jpg`,
    datePublished: '2026-12-23',
    dateModified: '2026-12-23',
    faqs: [
      { q: 'Do I need a Medical Visa to travel to India for treatment?', a: 'Foreign nationals travelling to India for planned medical treatment should check the Medical Visa or e-Medical Visa requirements applicable to their nationality and treatment. The appropriate visa category should be confirmed through official Indian visa sources.' },
      { q: 'Can I apply for an Indian Medical Visa online?', a: 'Eligible foreign nationals can apply for an e-Medical Visa through the official Indian e-Visa portal. Other applicants may need to follow the regular Medical Visa process through the relevant Indian mission or authorised visa application centre.' },
      { q: 'Can my family member travel with me?', a: "Eligible family members or attendants may apply for a Medical Attendant Visa. The number of attendants permitted depends on the applicable rules and the patient's nationality." },
      { q: 'What documents do I need from the hospital?', a: "Applicants may need a hospital invitation or confirmation letter containing relevant patient and treatment details. The exact requirements should be checked against the official checklist for the applicant's country." },
      { q: 'How early should I apply for a Medical Visa?', a: 'Apply well in advance of your planned travel. Processing time varies by nationality, visa category and verification requirements. Check the current instructions on the official portal before applying.' },
      { q: 'Can I extend my Medical Visa if my treatment takes longer?', a: 'An extension may be considered in certain circumstances, subject to the applicable rules and approval by the competent authorities. Patients should check the conditions of their specific visa and contact the relevant FRRO/FRO before their authorised stay expires.' },
      { q: 'Where can I check my Medical Visa application status?', a: 'Applicants should use the official Indian e-Visa portal or follow the instructions provided by the relevant Indian mission or authorised visa application centre, depending on the application route.' }
    ]
  }
};

export const ROUTE_SEO_MAP = {
  '/': {
    page: 'home',
    title: 'Medical Treatment in India for International Patients | Aarogyatra Global Care',
    description: 'Aarogyatra Global Care helps international patients explore treatment options in India, coordinate hospital communication, treatment estimates, and travel arrangements.',
    h1: 'Doctor-Guided Medical Treatment in India for International Patients',
    intro: 'Aarogyatra Global Care helps international patients explore treatment options in India, coordinate hospital communication with NABH and JCI accredited hospitals, review written treatment estimates, and plan travel arrangements.',
    image: `${SITE_URL}/logo.png`,
    robots: 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1',
    faqs: faqsData.slice(0, 5).map((f) => ({ q: f.question, a: f.answer }))
  },
  '/treatments/': {
    page: 'treatments',
    title: 'Treatments We Facilitate in India | Aarogyatra Global Care',
    description: 'Explore advanced medical treatments in India: Cardiac care, Orthopaedics, Cancer care, Kidney & Urology, and General Surgery at NABH and JCI accredited hospitals.',
    h1: 'Treatments We Facilitate in India',
    intro: "Treatment at India's NABH and JCI accredited hospitals, and at trusted multi-specialty hospitals across every category - with specialists across cardiac care, orthopaedics, oncology, kidney & urology, general surgery, dentistry, and cosmetology.",
    image: `${SITE_URL}/logo.png`,
    breadcrumb: 'Treatments'
  },
  '/hospitals-packages/': {
    page: 'hospitals-packages',
    title: 'Accredited Hospitals & Custom Budget Packages | Aarogyatra Global Care',
    description: "India's NABH and JCI accredited partner hospitals across Ahmedabad, Surat, and Vadodara. Transparent packages tailored to your budget.",
    h1: 'A hospital and a package for every budget',
    intro: "We work with India's NABH and JCI accredited hospitals as well as trusted multi-specialty hospitals across Ahmedabad, Surat, and Vadodara.",
    image: `${SITE_URL}/logo.png`,
    breadcrumb: 'Hospitals & Packages'
  },
  '/patient-journey/': {
    page: 'patient-journey',
    title: 'Medical Travel to India | Patient Journey & Support - Aarogyatra Global Care',
    description: 'Understand the steps involved in exploring treatment in India, from your first enquiry and hospital review to appointments and travel coordination.',
    h1: 'Your Treatment Journey',
    intro: 'Step-by-step coordination from your initial enquiry and specialist review to medical visa guidance, hospital appointments, and follow-up support.',
    image: `${SITE_URL}/logo.png`,
    breadcrumb: 'Patient Journey'
  },
  '/about-us/': {
    page: 'about-us',
    title: 'About Aarogyatra Global Care | Doctor-Founded Medical Travel Facilitator',
    description: 'Founded by doctors, driven by care, and committed to making international healthcare journeys simpler and more accessible in India.',
    h1: 'About Aarogyatra Global Care',
    intro: 'Founded by doctors, driven by care, and committed to making international healthcare journeys simpler and more accessible. Our role is to facilitate communication and coordination.',
    image: `${SITE_URL}/logo.png`,
    breadcrumb: 'About Us'
  },
  '/faqs/': {
    page: 'faqs',
    title: 'Frequently Asked Questions | Medical Travel in India - Aarogyatra Global Care',
    description: 'Find answers to common questions about exploring medical treatment in India, required documents, sharing medical records securely, treatment estimates, and travel.',
    h1: 'Frequently Asked Questions',
    intro: 'Clear answers about exploring treatment in India, required documents, sharing medical records securely, treatment estimates, and travel coordination.',
    image: `${SITE_URL}/logo.png`,
    breadcrumb: 'FAQs',
    faqs: faqsData.map((f) => ({ q: f.question, a: f.answer }))
  },
  '/free-opinion/': {
    page: 'free-opinion',
    title: 'Get a Free Doctor-Reviewed Medical Opinion | Aarogyatra Global Care',
    description: 'Send your medical reports for a 100% free, confidential opinion from our doctor team and hospital specialists within 48 hours.',
    h1: 'Send Your Reports. A Doctor Will Reply Within 48 Hours. Free.',
    intro: 'Get a clear treatment recommendation and transparent cost estimate from our physician-founders with zero obligation.',
    image: `${SITE_URL}/logo.png`,
    breadcrumb: 'Free Medical Opinion'
  },
  '/blog/': {
    page: 'blog',
    title: 'Blog & Patient Guides | Medical Travel in India - Aarogyatra Global Care',
    description: 'Read informative guides for international patients exploring medical treatment, private hospitals, quality standards and travel planning in India.',
    h1: 'Aarogyatra Global Care Blog',
    intro: 'Informative guides for international patients exploring medical treatment, hospitals, quality standards and travel planning in India.',
    image: `${SITE_URL}/images/medical-treatment-cost-india.jpg`,
    breadcrumb: 'Blog'
  },
  '/medical-tourism-india-guide/': {
    page: 'medical-tourism-india-guide',
    title: 'Medical Tourism in India: Guide for International Patients',
    description: 'Explore medical tourism in India, treatment options, hospitals, costs and medical travel assistance for international patients.',
    h1: 'Medical Tourism in India: A Complete Guide for International Patients',
    intro: 'An informative guide covering 2025 medical travel data, why international patients consider India, available specialities, hospital selection, treatment costs, planning steps, and FAQs.',
    image: BLOG_SCHEMAS['/medical-tourism-india-guide/'].image,
    breadcrumb: 'Medical Tourism Guide',
    parentBreadcrumb: { name: 'Blog', url: `${SITE_URL}/blog/` },
    blog: BLOG_SCHEMAS['/medical-tourism-india-guide/'],
    faqs: BLOG_SCHEMAS['/medical-tourism-india-guide/'].faqs
  },
  '/why-international-patients-choose-india-for-medical-treatment/': {
    page: 'why-international-patients-choose-india',
    title: 'Why International Patients Choose India for Medical Treatment',
    description: 'Explore why international patients consider India for medical treatment, including specialist consultations, private hospitals, quality standards, cost planning and patient support.',
    h1: 'Why Do International Patients Choose India for Medical Treatment?',
    intro: 'Specialist consultations before travelling, private hospitals, NABH & JCI quality standards, understanding treatment costs, and international patient support.',
    image: BLOG_SCHEMAS['/why-international-patients-choose-india-for-medical-treatment/'].image,
    breadcrumb: 'Why Choose India',
    parentBreadcrumb: { name: 'Blog', url: `${SITE_URL}/blog/` },
    blog: BLOG_SCHEMAS['/why-international-patients-choose-india-for-medical-treatment/'],
    faqs: BLOG_SCHEMAS['/why-international-patients-choose-india-for-medical-treatment/'].faqs
  },
  '/medical-treatment-cost-in-india-international-patients/': {
    page: 'medical-treatment-cost-india',
    title: 'Cost of Medical Treatment in India: A Guide for International Patients',
    description: 'Understand medical treatment costs in India, what hospital estimates may include, extra expenses to plan for, and questions to ask before travelling.',
    h1: 'Cost of Medical Treatment in India: What International Patients Should Know',
    intro: 'What hospital estimates include, extra expenses outside the hospital quote, why final bills can differ, how to compare estimates, and a pre-travel budget checklist.',
    image: BLOG_SCHEMAS['/medical-treatment-cost-in-india-international-patients/'].image,
    breadcrumb: 'Treatment Cost Guide',
    parentBreadcrumb: { name: 'Blog', url: `${SITE_URL}/blog/` },
    blog: BLOG_SCHEMAS['/medical-treatment-cost-in-india-international-patients/'],
    faqs: BLOG_SCHEMAS['/medical-treatment-cost-in-india-international-patients/'].faqs
  },
  '/medical-visa-for-india-international-patients/': {
    page: 'medical-visa-india-guide',
    title: 'Medical Visa for India: Requirements, Documents and Application Process',
    description: 'Planning medical treatment in India? Understand Medical Visa requirements, documents, application steps and official visa portals before starting your medical journey.',
    h1: 'Medical Visa for India: A Guide for International Patients',
    intro: 'Updated December 2026 guide covering M-1, M-2, M-3, M-4 and V-1 visa categories (e-M1V/e-M2V/e-M3V/e-M4V), required documents, step-by-step application process, visa extensions and official Government of India portals.',
    image: BLOG_SCHEMAS['/medical-visa-for-india-international-patients/'].image,
    breadcrumb: 'Medical Visa Guide',
    parentBreadcrumb: { name: 'Blog', url: `${SITE_URL}/blog/` },
    blog: BLOG_SCHEMAS['/medical-visa-for-india-international-patients/'],
    faqs: BLOG_SCHEMAS['/medical-visa-for-india-international-patients/'].faqs
  },
  '/contact/': {
    page: 'contact',
    title: 'Contact Aarogyatra Global Care | International Patient Support & Enquiry',
    description: 'Send an enquiry to Aarogyatra Global Care for treatment options, hospital coordination, and medical travel guidance in India via WhatsApp, phone, or email.',
    h1: 'Contact Aarogyatra Global Care LLP',
    intro: 'Send us an enquiry or connect via WhatsApp (+91 74339 28339), phone, or email (connect@aarogyatraglobalcare.com).',
    image: `${SITE_URL}/logo.png`,
    breadcrumb: 'Contact'
  },
  '/privacy-policy/': {
    page: 'privacy-policy',
    title: 'Privacy Policy | Aarogyatra Global Care',
    description: "Read Aarogyatra Global Care LLP's Privacy Policy explaining how we collect, protect, and use contact enquiry details and website analytics.",
    h1: 'Privacy Policy',
    intro: 'Aarogyatra Global Care LLP respects your privacy and is committed to protecting personal information shared with us when exploring medical travel in India.',
    image: `${SITE_URL}/logo.png`,
    breadcrumb: 'Privacy Policy'
  },
  '/terms-of-service/': {
    page: 'terms-of-service',
    title: 'Terms of Service | Aarogyatra Global Care',
    description: "Terms of Service governing the use of Aarogyatra Global Care LLP's medical travel facilitation website and coordination services.",
    h1: 'Terms of Service',
    intro: 'Terms governing your use of the Aarogyatra Global Care LLP website and medical travel coordination services.',
    image: `${SITE_URL}/logo.png`,
    breadcrumb: 'Terms of Service'
  },
  '/medical-disclaimer/': {
    page: 'medical-disclaimer',
    title: 'Medical Disclaimer | Aarogyatra Global Care',
    description: "Important Medical Disclaimer clarifying Aarogyatra Global Care LLP's role as a medical travel facilitator and independent care by partner hospitals.",
    h1: 'Medical Disclaimer',
    intro: 'Aarogyatra Global Care LLP is a medical travel facilitator. All clinical care is provided independently by partner hospitals and their licensed physicians.',
    image: `${SITE_URL}/logo.png`,
    breadcrumb: 'Medical Disclaimer'
  },
  '/admin/': {
    page: 'admin',
    title: 'Admin Console | Aarogyatra Global Care',
    description: 'Private admin console for Aarogyatra Global Care.',
    h1: 'Admin Console',
    intro: 'Authentication required.',
    image: `${SITE_URL}/logo.png`,
    robots: 'noindex, nofollow, noarchive'
  }
};

// Dynamically register all specialty treatment routes from treatmentsData
for (const t of treatmentsData) {
  ROUTE_SEO_MAP[t.urlPath] = {
    page: 'specialty-detail',
    specialtyId: t.id,
    title: t.seoTitle || `${t.pageTitle || t.title} | Aarogyatra Global Care`,
    description: t.seoDescription || t.shortDesc,
    h1: t.pageTitle || t.title,
    intro: t.introCopy || t.shortDesc,
    image: t.heroImage ? `${SITE_URL}${t.heroImage}` : `${SITE_URL}/logo.png`,
    breadcrumb: t.pageTitle || t.title,
    parentBreadcrumb: { name: 'Treatments', url: `${SITE_URL}/treatments/` },
    specialty: {
      name: t.pageTitle || t.title,
      description: t.introCopy || t.shortDesc,
      procedures: t.procedures || []
    }
  };
}

export function normalizeSeoPath(pathname = '/') {
  if (!pathname || pathname === '/') return '/';
  const clean = pathname.split('?')[0].split('#')[0];
  return clean.endsWith('/') ? clean : `${clean}/`;
}

export function getSeoForPath(pathname = '/') {
  const normalized = normalizeSeoPath(pathname);
  return ROUTE_SEO_MAP[normalized] || null;
}

export function buildStructuredData(pathname = '/') {
  const normalized = normalizeSeoPath(pathname);
  const seo = ROUTE_SEO_MAP[normalized];
  if (!seo || seo.page === 'admin') return null;

  const canonical = `${SITE_URL}${normalized}`;
  const graph = [];

  // BreadcrumbList for every subpage
  if (normalized !== '/' && seo.breadcrumb) {
    const items = [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` }
    ];
    if (seo.parentBreadcrumb) {
      items.push({
        '@type': 'ListItem',
        position: 2,
        name: seo.parentBreadcrumb.name,
        item: seo.parentBreadcrumb.url
      });
      items.push({
        '@type': 'ListItem',
        position: 3,
        name: seo.breadcrumb,
        item: canonical
      });
    } else {
      items.push({
        '@type': 'ListItem',
        position: 2,
        name: seo.breadcrumb,
        item: canonical
      });
    }
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${canonical}#breadcrumb`,
      itemListElement: items
    });
  }

  // BlogPosting schema for blog articles
  if (seo.blog) {
    graph.push({
      '@type': 'BlogPosting',
      '@id': `${canonical}#article`,
      mainEntityOfPage: { '@type': 'WebPage', '@id': canonical },
      headline: seo.blog.headline,
      description: seo.blog.description,
      image: [seo.blog.image],
      datePublished: seo.blog.datePublished,
      dateModified: seo.blog.dateModified,
      author: {
        '@type': 'Organization',
        name: 'Aarogyatra Global Care',
        url: `${SITE_URL}/`
      },
      publisher: {
        '@type': 'Organization',
        name: 'Aarogyatra Global Care',
        logo: {
          '@type': 'ImageObject',
          url: `${SITE_URL}/logo.png`
        }
      },
      about: ORG_REF
    });
  }

  // MedicalWebPage schema for specialty treatment pages
  if (seo.specialty) {
    graph.push({
      '@type': 'MedicalWebPage',
      '@id': `${canonical}#medicalpage`,
      url: canonical,
      name: seo.specialty.name,
      description: seo.specialty.description,
      provider: ORG_REF,
      specialty: seo.specialty.name,
      about: seo.specialty.procedures.slice(0, 10).map((proc) => ({
        '@type': 'MedicalProcedure',
        name: typeof proc === 'string' ? proc : proc?.name || proc?.title || ''
      })).filter((p) => p.name)
    });
  }

  // FAQPage schema for FAQs page and blog posts with FAQs
  if (seo.faqs && seo.faqs.length > 0 && normalized !== '/') {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${canonical}#faq`,
      mainEntity: seo.faqs.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a
        }
      }))
    });
  }

  if (graph.length === 0) return null;
  return {
    '@context': 'https://schema.org',
    '@graph': graph
  };
}

export const HREFLANG_REGIONS = ['en', 'en-US', 'en-GB', 'en-KE', 'en-TZ', 'en-UG', 'en-IN', 'x-default'];
