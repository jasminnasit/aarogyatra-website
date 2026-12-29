import { treatmentsData } from '../data/treatmentsData.js';
import { faqsData } from '../data/faqsData.js';

export const SITE_URL = 'https://www.aarogyatraglobalcare.com';

const ORG_REF = { '@id': `${SITE_URL}/#organization` };
const DR_DHYANI_REF = { '@id': `${SITE_URL}/#dr-dhyani-rathi` };
const DR_NENSI_REF = { '@id': `${SITE_URL}/#dr-nensi-savani` };
const OG_IMAGE_DEFAULT = `${SITE_URL}/og-image.jpg`;

const SPECIALTY_SCHEMA_ENUM = {
  'cardiac-care': 'https://schema.org/Cardiovascular',
  'orthopedics-joint-replacement': 'https://schema.org/Musculoskeletal',
  oncology: 'https://schema.org/Oncologic',
  'kidney-urology': 'https://schema.org/Urologic',
  'general-advanced-surgery': 'https://schema.org/Surgical',
  dentistry: 'https://schema.org/Dentistry',
  'cosmetology-aesthetics': 'https://schema.org/Dermatology'
};

export const BLOG_SCHEMAS = {
  '/medical-tourism-india-guide/': {
    headline: 'Medical Tourism in India: A Complete Guide for International Patients',
    description: 'Complete guide to medical tourism in India covering 2025 arrival statistics, key specialities, hospital selection, costs, planning steps, and FAQs.',
    image: `${SITE_URL}/images/medical-tourism-india-overview.jpg`,
    imageWidth: 1024,
    imageHeight: 682,
    imageType: 'image/jpeg',
    imageAlt: 'Medical Tourism in India: A Complete Guide for International Patients infographic',
    datePublished: '2026-11-29',
    dateModified: '2026-12-09',
    faqs: [
      { q: 'Why do international patients travel to India for medical treatment?', a: 'Patients consider India for its range of medical specialities, multispecialty hospitals, experienced doctors and different treatment options.' },
      { q: 'Which treatments can international patients explore in India?', a: 'Options include cardiac care, cancer treatment, orthopaedics, neurosurgery, organ transplantation, fertility care and dental treatment.' },
      { q: 'Is medical treatment in India affordable?', a: 'Costs may be comparatively lower for certain procedures, but actual expenses depend on the treatment, hospital and individual medical requirements.' },
      { q: 'Can patients consult Indian doctors before travelling?', a: 'Yes. International patients can explore online consultations and medical opinions from Indian specialists, subject to doctor and hospital availability.' },
      { q: 'How can Aarogyatra Global Care help?', a: 'Aarogyatra assists international patients with hospital coordination, specialist consultations, treatment estimates, visa guidance, travel arrangements and follow-up coordination.' }
    ],
    highlights: [
      'According to the Government of India, 507,244 foreign nationals arrived in India for medical treatment in 2025 (approximately 5.5% of all foreign tourist arrivals).',
      'Leading reported source countries in 2025 included Bangladesh (325,127), Iraq (30,989), Uzbekistan (13,699), Somalia (11,506), Turkmenistan (10,231), Oman (9,738), and Kenya (9,357).',
      'Key specialities explored include cardiac care, cancer treatment, orthopaedics, kidney and urology care, general surgery, dentistry, and aesthetics.',
      'Steps covered: organising medical records, obtaining a specialist review, requesting a written estimate, checking official Medical Visa requirements, planning travel, and coordinating follow-up.'
    ]
  },
  '/why-international-patients-choose-india-for-medical-treatment/': {
    headline: 'Why Do International Patients Choose India for Medical Treatment?',
    description: 'Why patients consider India for treatment: specialist consultations, private hospitals, NABH and JCI standards, cost planning, and patient support.',
    image: `${SITE_URL}/images/why-international-patients-choose-india.jpg`,
    imageWidth: 1024,
    imageHeight: 682,
    imageType: 'image/jpeg',
    imageAlt: 'Why Do International Patients Choose India for Medical Treatment infographic',
    datePublished: '2026-12-09',
    dateModified: '2026-12-09',
    faqs: [
      { q: 'Why do international patients consider India for treatment?', a: 'Patients may consider India for its range of medical specialities, private hospitals, opportunities to consult specialists before travelling, and treatment options they can compare with care available in their home country.' },
      { q: 'Can I consult an Indian specialist before travelling?', a: 'Many hospitals and facilitators can help arrange online consultations, subject to specialist availability and the information provided. Share relevant reports securely and ask what the consultation can and cannot establish.' },
      { q: 'Can my treatment plan be confirmed before I arrive?', a: 'A preliminary plan may be discussed using your medical records and consultation. The treating team may change it after an in-person examination or additional investigations.' },
      { q: 'What do NABH and JCI mean?', a: 'NABH and JCI are healthcare accreditation programmes with standards related to quality and patient safety. Accreditation is one factor to consider and does not guarantee a particular clinical outcome.' },
      { q: 'How can I compare hospitals in India?', a: "Compare the relevant speciality, doctor's experience, hospital facilities, current accreditation status, written estimate, expected stay and international-patient support. Ask what is included in the estimate." },
      { q: 'How can Aarogyatra Global Care assist?', a: 'Aarogyatra Global Care can help coordinate hospital and specialist communication, report sharing, consultation arrangements, estimates, medical-visa guidance and travel support. Confirm the specific services available for your case.' }
    ],
    highlights: [
      'Wide range of medical specialities across private multi-specialty hospitals in India.',
      'Pre-travel online consultations let patients discuss preliminary options, which may change after in-person examination.',
      'NABH and JCI accreditations reflect quality and patient safety standards, though accreditation does not guarantee clinical outcomes.',
      'Compare hospitals on speciality fit, doctor experience, facilities, current accreditation, written estimates, expected stay, and international patient support.'
    ]
  },
  '/medical-treatment-cost-in-india-international-patients/': {
    headline: 'Cost of Medical Treatment in India: What International Patients Should Know',
    description: 'Understand medical treatment costs in India, what hospital estimates include, outside expenses to plan for, and key questions before travelling.',
    image: `${SITE_URL}/images/medical-treatment-cost-india.jpg`,
    imageWidth: 1024,
    imageHeight: 576,
    imageType: 'image/jpeg',
    imageAlt: 'Cost of Medical Treatment in India: What International Patients Should Know infographic',
    datePublished: '2026-12-09',
    dateModified: '2026-12-09',
    faqs: [
      { q: 'Is the hospital estimate the final treatment cost?', a: 'Not necessarily. It is based on the information and assumptions available when it is prepared. Additional investigations, changes in care or a longer stay may affect the final bill.' },
      { q: 'Should I compare only the total amount quoted by hospitals?', a: 'No. Compare the proposed treatment, inclusions, exclusions, room category, expected stay and assumptions behind each estimate.' },
      { q: 'Are flights and accommodation included in hospital packages?', a: "They may be separate. Ask for written confirmation of what the hospital or facilitator's arrangement includes." },
      { q: 'Can my insurance cover treatment in India?', a: "Coverage depends on your policy and insurer's requirements. Confirm eligibility, authorisation and documentation directly with your insurer before relying on reimbursement." },
      { q: 'What should I do if the treatment plan or estimate changes?', a: 'Ask the treating team to explain the clinical reason and request an updated estimate with the changed items identified. Discuss the options and payment implications before planned changes proceed, where feasible.' }
    ],
    highlights: [
      'Hospital estimates may cover specialist consultation, pre-treatment investigations, room and nursing charges, surgeon/anaesthetist fees, medicines, consumables, devices, expected stay, and routine follow-up.',
      'Plan separately for flights, accommodation, meals, companion expenses, visa fees, local transport, and a contingency reserve.',
      'Never compare total prices alone: compare proposed treatment, inclusions, exclusions, room category, expected stay, and clinical assumptions.'
    ]
  },
  '/medical-visa-for-india-international-patients/': {
    headline: 'Medical Visa for India: A Guide for International Patients',
    description: 'Updated guide to Indian Medical Visas (M-1, M-2, M-3, M-4, V-1), required documents, application steps, FRRO extensions, and official portals.',
    image: `${SITE_URL}/images/medical-visa-for-india-v2.jpg`,
    imageWidth: 1600,
    imageHeight: 900,
    imageType: 'image/jpeg',
    imageAlt: 'Medical Visa for India: A Guide for International Patients infographic covering updated visa types',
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
    ],
    highlights: [
      'Covers the revised Indian visa framework announced on 11 November 2026: M-1/e-M1V (non-AYUSH medical treatment), M-2/e-M2V (attendant for M-1), M-3/e-M3V (AYUSH treatment), M-4/e-M4V (attendant for M-3), and V-1 (30-day short medical visits).',
      'Explains patient and attendant documents, the 5-step application flow including the Medical and Ayush Visa Portal, processing time factors, and extensions via FRRO/e-FRRO.',
      'Links directly to official Government of India portals: indianvisaonline.gov.in, indianfrro.gov.in, and Press Information Bureau.'
    ]
  }
};

export const ROUTE_SEO_MAP = {
  '/': {
    page: 'home',
    title: 'Medical Treatment in India | Aarogyatra Global Care',
    description: 'Doctor-founded medical travel facilitator helping international patients coordinate hospitals, treatment estimates, and travel in Gujarat, India.',
    h1: 'Medical Treatment in India for International Patients',
    intro: 'Aarogyatra Global Care helps international patients explore treatment options in India and connect with suitable NABH and JCI accredited hospitals and multi-specialty hospitals across Gujarat. From coordinating medical records and hospital communication to appointments, treatment estimates, medical visa guidance, accommodation, and 4 weeks of post-return WhatsApp follow-up, our doctor-founded team supports you at every step.',
    image: OG_IMAGE_DEFAULT,
    imageWidth: 1200,
    imageHeight: 630,
    imageType: 'image/jpeg',
    imageAlt: 'Aarogyatra Global Care — Your journey to better health',
    robots: 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1',
    sections: [
      {
        heading: 'How It Works',
        items: [
          '01. Send us your reports — free and confidential via WhatsApp or enquiry form.',
          '02. We find the right hospital for you — reviewed by our specialised medical team with clear answers within 48 hours.',
          '03. We arrange everything — medical visa guidance, flights, hospital admission, stay, meals, and family arrangements.',
          '04. We stay with you for 4 weeks — simple WhatsApp check-ins after returning home.'
        ]
      },
      {
        heading: 'Treatments & Specialties We Facilitate',
        items: treatmentsData.map((t) => `${t.pageTitle || t.title}: ${t.shortDesc}`)
      },
      {
        heading: 'Leadership & Official Registration',
        items: [
          'Dr. Dhyani Rathi (BHMS, MHA, FMC) — Co-Founder & Managing Director',
          'Dr. Nensi Savani (BDS, MHA) — Co-Founder & Managing Director',
          'Aarogyatra Global Care LLP · LLPIN: ACZ-7789 · Registered Office: Modasa, Sabarkantha, Gujarat, India',
          'WhatsApp & Phone: +91 74339 28339 · Secondary: +91 81693 87848 · Email: connect@aarogyatraglobalcare.com'
        ]
      }
    ]
  },
  '/treatments/': {
    page: 'treatments',
    title: 'Treatments We Facilitate in India | Aarogyatra',
    description: 'Explore cardiac, orthopaedic, cancer, kidney, urology, dental, aesthetic, and general surgery options at NABH and JCI accredited hospitals in India.',
    h1: 'Treatments We Facilitate in India',
    intro: "Treatment at India's NABH and JCI accredited hospitals, and at trusted multi-specialty hospitals across every category - with specialists across cardiac care, orthopaedics, oncology, kidney and urology, general surgery, dentistry, and cosmetology.",
    image: OG_IMAGE_DEFAULT,
    imageWidth: 1200,
    imageHeight: 630,
    imageType: 'image/jpeg',
    imageAlt: 'Aarogyatra Global Care — Medical Treatments in India',
    breadcrumb: 'Treatments',
    sections: [
      {
        heading: 'All Medical Specialties',
        items: treatmentsData.map((t) => `${t.pageTitle || t.title}: ${t.shortDesc}`)
      }
    ]
  },
  '/hospitals-packages/': {
    page: 'hospitals-packages',
    title: 'Accredited Hospitals & Budget Packages | Aarogyatra',
    description: 'Explore NABH and JCI accredited hospitals and multi-specialty options across Ahmedabad, Surat, and Vadodara with custom budget-fit travel packages.',
    h1: 'A hospital and a package for every budget',
    intro: "We work with India's NABH and JCI accredited hospitals as well as trusted multi-specialty hospitals across Ahmedabad, Surat, and Vadodara - so there is always a suitable option for your budget.",
    image: OG_IMAGE_DEFAULT,
    imageWidth: 1200,
    imageHeight: 630,
    imageType: 'image/jpeg',
    imageAlt: 'Aarogyatra Global Care — Accredited Hospitals & Packages',
    breadcrumb: 'Hospitals & Packages',
    sections: [
      {
        heading: 'Hospital & Package Categories',
        items: [
          "Accredited Hospitals: India's NABH and JCI accredited hospitals for recognised clinical, surgical, and safety standards.",
          'Hospitals of Every Category: Trusted multi-specialty and specialty hospitals selected for quality of care and outcomes.',
          'Packages for Your Budget: Custom treatment, stay, and travel planning built around your financial comfort.'
        ]
      }
    ]
  },
  '/patient-journey/': {
    page: 'patient-journey',
    title: 'Patient Journey & Travel Support | Aarogyatra',
    description: 'Step-by-step guide to medical travel in India: initial enquiry, report review, hospital estimate, medical visa guidance, stay, and 4-week follow-up.',
    h1: 'Your Treatment Journey',
    intro: 'We help make the process of exploring treatment in India easier to understand and coordinate across six clear stages.',
    image: OG_IMAGE_DEFAULT,
    imageWidth: 1200,
    imageHeight: 630,
    imageType: 'image/jpeg',
    imageAlt: 'Aarogyatra Global Care — International Patient Journey',
    breadcrumb: 'Patient Journey',
    sections: [
      {
        heading: 'Six Stages of Support',
        items: [
          '01. Initial Enquiry: Tell us about the treatment you are exploring.',
          '02. Share Medical Records: We guide you on sharing reports securely for hospital review.',
          '03. Hospital Review: Specialists review the records and advise on next steps.',
          '04. Treatment Estimate: We coordinate communication of the hospital estimate and details.',
          '05. Travel Planning: Medical visa documentation guidance, travel, and accommodation coordination.',
          '06. Hospital Visit & Follow-up: Care is delivered by the hospital, with 4 weeks of post-return WhatsApp follow-up coordination.'
        ]
      }
    ]
  },
  '/about-us/': {
    page: 'about-us',
    title: 'About Aarogyatra Global Care | Doctor-Founded Team',
    description: 'Meet the doctor founders behind Aarogyatra Global Care LLP, helping international patients coordinate hospital care and travel across Gujarat, India.',
    h1: 'About Aarogyatra Global Care',
    intro: 'Founded by doctors, driven by care, and committed to making international healthcare journeys simpler and more accessible. Our role is to facilitate communication and coordination; medical opinions, diagnoses, and clinical care are provided independently by partner hospitals and treating doctors.',
    image: OG_IMAGE_DEFAULT,
    imageWidth: 1200,
    imageHeight: 630,
    imageType: 'image/jpeg',
    imageAlt: 'About Aarogyatra Global Care LLP',
    breadcrumb: 'About Us',
    sections: [
      {
        heading: 'Meet Our Founders',
        items: [
          'Dr. Dhyani Rathi (BHMS, MHA, FMC) — Co-Founder & Managing Director. Oversees clinical case evaluation, hospital and specialist matching, surgical quality standards, and medical team operations.',
          'Dr. Nensi Savani (BDS, MHA) — Co-Founder & Managing Director. Leads international patient experience, budget package curation, dental and surgical coordination, and the 4-week post-return aftercare program.'
        ]
      },
      {
        heading: 'Official LLP Entity Details',
        items: [
          'Legal Name: Aarogyatra Global Care LLP',
          'LLPIN: ACZ-7789',
          'Registered Office: Modasa, Sabarkantha, Gujarat, India',
          'Contact: +91 74339 28339 · connect@aarogyatraglobalcare.com'
        ]
      }
    ]
  },
  '/faqs/': {
    page: 'faqs',
    title: 'Medical Travel in India FAQs | Aarogyatra Global Care',
    description: 'Answers on exploring treatment in India, required documents, secure report sharing, treatment estimates, accompanying family, and follow-up support.',
    h1: 'Frequently Asked Questions',
    intro: 'Clear answers about exploring treatment in India, required documents, sharing medical records securely, treatment estimates, and travel coordination.',
    image: OG_IMAGE_DEFAULT,
    imageWidth: 1200,
    imageHeight: 630,
    imageType: 'image/jpeg',
    imageAlt: 'Aarogyatra Global Care — Frequently Asked Questions',
    breadcrumb: 'FAQs',
    faqs: faqsData.map((f) => ({ q: f.question, a: f.answer }))
  },
  '/free-opinion/': {
    page: 'free-opinion',
    title: 'Free Doctor-Reviewed Medical Opinion | Aarogyatra',
    description: "Request a free, confidential review from Aarogyatra's medical team to explore suitable hospitals, specialist options, and estimates within 48 hours.",
    h1: 'Send Your Reports. A Doctor Will Reply Within 48 Hours. Free.',
    intro: 'Get a clear treatment recommendation and written cost estimate coordinated with partner hospitals — 100% free, confidential, and with zero obligation.',
    image: OG_IMAGE_DEFAULT,
    imageWidth: 1200,
    imageHeight: 630,
    imageType: 'image/jpeg',
    imageAlt: 'Get a Free Doctor-Reviewed Medical Opinion — Aarogyatra Global Care',
    breadcrumb: 'Free Medical Opinion',
    sections: [
      {
        heading: 'What to Expect',
        items: [
          'Doctor Reviewed: Reviewed by our specialised medical team before recommendations.',
          'Written Cost Quote: Transparent estimate covering treatment, hospital stay, and aftercare coordination.',
          'Zero Obligation: No commitment to travel unless you choose to proceed.'
        ]
      }
    ]
  },
  '/blog/': {
    page: 'blog',
    title: 'Patient Guides & Blog | Aarogyatra Global Care',
    description: 'Read practical guides for international patients covering medical tourism, hospital standards, treatment costs, and Medical Visas for India.',
    h1: 'Aarogyatra Global Care Blog',
    intro: 'Informative guides for international patients exploring medical treatment, hospitals, quality standards, and travel planning in India.',
    image: `${SITE_URL}/images/medical-treatment-cost-india.jpg`,
    imageWidth: 1024,
    imageHeight: 576,
    imageType: 'image/jpeg',
    imageAlt: 'Aarogyatra Global Care Blog & Patient Guides',
    breadcrumb: 'Blog',
    sections: [
      {
        heading: 'Published Patient Guides',
        items: Object.entries(BLOG_SCHEMAS).map(([_, b]) => `${b.headline}: ${b.description}`)
      }
    ]
  },
  '/medical-tourism-india-guide/': {
    page: 'medical-tourism-india-guide',
    ogType: 'article',
    title: 'Medical Tourism in India: Complete Guide',
    description: 'Complete guide to medical tourism in India covering 2025 arrival statistics, key specialities, hospital selection, costs, planning steps, and FAQs.',
    h1: 'Medical Tourism in India: A Complete Guide for International Patients',
    intro: 'An informative guide covering 2025 medical travel data, why international patients consider India, available specialities, hospital selection, treatment costs, planning steps, and FAQs.',
    image: BLOG_SCHEMAS['/medical-tourism-india-guide/'].image,
    imageWidth: BLOG_SCHEMAS['/medical-tourism-india-guide/'].imageWidth,
    imageHeight: BLOG_SCHEMAS['/medical-tourism-india-guide/'].imageHeight,
    imageType: BLOG_SCHEMAS['/medical-tourism-india-guide/'].imageType,
    imageAlt: BLOG_SCHEMAS['/medical-tourism-india-guide/'].imageAlt,
    breadcrumb: 'Medical Tourism Guide',
    parentBreadcrumb: { name: 'Blog', url: `${SITE_URL}/blog/` },
    blog: BLOG_SCHEMAS['/medical-tourism-india-guide/'],
    faqs: BLOG_SCHEMAS['/medical-tourism-india-guide/'].faqs,
    sections: [{ heading: 'Key Highlights', items: BLOG_SCHEMAS['/medical-tourism-india-guide/'].highlights }]
  },
  '/why-international-patients-choose-india-for-medical-treatment/': {
    page: 'why-international-patients-choose-india',
    ogType: 'article',
    title: 'Why International Patients Choose India | Guide',
    description: 'Why patients consider India for treatment: specialist consultations, private hospitals, NABH and JCI standards, cost planning, and patient support.',
    h1: 'Why Do International Patients Choose India for Medical Treatment?',
    intro: 'Specialist consultations before travelling, private hospitals, NABH and JCI quality standards, understanding treatment costs, and international patient support.',
    image: BLOG_SCHEMAS['/why-international-patients-choose-india-for-medical-treatment/'].image,
    imageWidth: BLOG_SCHEMAS['/why-international-patients-choose-india-for-medical-treatment/'].imageWidth,
    imageHeight: BLOG_SCHEMAS['/why-international-patients-choose-india-for-medical-treatment/'].imageHeight,
    imageType: BLOG_SCHEMAS['/why-international-patients-choose-india-for-medical-treatment/'].imageType,
    imageAlt: BLOG_SCHEMAS['/why-international-patients-choose-india-for-medical-treatment/'].imageAlt,
    breadcrumb: 'Why Choose India',
    parentBreadcrumb: { name: 'Blog', url: `${SITE_URL}/blog/` },
    blog: BLOG_SCHEMAS['/why-international-patients-choose-india-for-medical-treatment/'],
    faqs: BLOG_SCHEMAS['/why-international-patients-choose-india-for-medical-treatment/'].faqs,
    sections: [{ heading: 'Key Highlights', items: BLOG_SCHEMAS['/why-international-patients-choose-india-for-medical-treatment/'].highlights }]
  },
  '/medical-treatment-cost-in-india-international-patients/': {
    page: 'medical-treatment-cost-india',
    ogType: 'article',
    title: 'Medical Treatment Cost in India: Patient Guide',
    description: 'Understand medical treatment costs in India, what hospital estimates include, outside expenses to plan for, and key questions before travelling.',
    h1: 'Cost of Medical Treatment in India: What International Patients Should Know',
    intro: 'What hospital estimates include, extra expenses outside the hospital quote, why final bills can differ, how to compare estimates, and a pre-travel budget checklist.',
    image: BLOG_SCHEMAS['/medical-treatment-cost-in-india-international-patients/'].image,
    imageWidth: BLOG_SCHEMAS['/medical-treatment-cost-in-india-international-patients/'].imageWidth,
    imageHeight: BLOG_SCHEMAS['/medical-treatment-cost-in-india-international-patients/'].imageHeight,
    imageType: BLOG_SCHEMAS['/medical-treatment-cost-in-india-international-patients/'].imageType,
    imageAlt: BLOG_SCHEMAS['/medical-treatment-cost-in-india-international-patients/'].imageAlt,
    breadcrumb: 'Treatment Cost Guide',
    parentBreadcrumb: { name: 'Blog', url: `${SITE_URL}/blog/` },
    blog: BLOG_SCHEMAS['/medical-treatment-cost-in-india-international-patients/'],
    faqs: BLOG_SCHEMAS['/medical-treatment-cost-in-india-international-patients/'].faqs,
    sections: [{ heading: 'Key Highlights', items: BLOG_SCHEMAS['/medical-treatment-cost-in-india-international-patients/'].highlights }]
  },
  '/medical-visa-for-india-international-patients/': {
    page: 'medical-visa-india-guide',
    ogType: 'article',
    title: 'Medical Visa for India: Guide & Process (2026)',
    description: 'Updated guide to Indian Medical Visas (M-1, M-2, M-3, M-4, V-1), required documents, application steps, FRRO extensions, and official portals.',
    h1: 'Medical Visa for India: A Guide for International Patients',
    intro: 'Updated December 2026 guide covering M-1, M-2, M-3, M-4, and V-1 visa categories (e-M1V/e-M2V/e-M3V/e-M4V), required documents, step-by-step application process, visa extensions, and official Government of India portals.',
    image: BLOG_SCHEMAS['/medical-visa-for-india-international-patients/'].image,
    imageWidth: BLOG_SCHEMAS['/medical-visa-for-india-international-patients/'].imageWidth,
    imageHeight: BLOG_SCHEMAS['/medical-visa-for-india-international-patients/'].imageHeight,
    imageType: BLOG_SCHEMAS['/medical-visa-for-india-international-patients/'].imageType,
    imageAlt: BLOG_SCHEMAS['/medical-visa-for-india-international-patients/'].imageAlt,
    breadcrumb: 'Medical Visa Guide',
    parentBreadcrumb: { name: 'Blog', url: `${SITE_URL}/blog/` },
    blog: BLOG_SCHEMAS['/medical-visa-for-india-international-patients/'],
    faqs: BLOG_SCHEMAS['/medical-visa-for-india-international-patients/'].faqs,
    sections: [{ heading: 'Key Highlights', items: BLOG_SCHEMAS['/medical-visa-for-india-international-patients/'].highlights }]
  },
  '/contact/': {
    page: 'contact',
    title: 'Contact Aarogyatra Global Care | Patient Support',
    description: 'Contact Aarogyatra Global Care for treatment coordination, hospital enquiries, and travel guidance via WhatsApp (+91 74339 28339), phone, or email.',
    h1: 'Contact Aarogyatra Global Care LLP',
    intro: 'Have a question about treatments, budget packages, or travel logistics? Connect with our patient support team via WhatsApp, phone, or email.',
    image: OG_IMAGE_DEFAULT,
    imageWidth: 1200,
    imageHeight: 630,
    imageType: 'image/jpeg',
    imageAlt: 'Contact Aarogyatra Global Care LLP',
    breadcrumb: 'Contact',
    sections: [
      {
        heading: 'Direct Contact Details',
        items: [
          'Primary WhatsApp & Phone: +91 74339 28339',
          'Secondary Phone: +91 81693 87848',
          'Email: connect@aarogyatraglobalcare.com',
          'Instagram: @aarogyatra_global_care',
          'Registered Office: Modasa, Sabarkantha, Gujarat, India (LLPIN: ACZ-7789)'
        ]
      }
    ]
  },
  '/privacy-policy/': {
    page: 'privacy-policy',
    title: 'Privacy Policy | Aarogyatra Global Care',
    description: "Read Aarogyatra Global Care LLP's Privacy Policy on how contact enquiries, personal information, and website analytics are protected and handled.",
    h1: 'Privacy Policy',
    intro: 'Aarogyatra Global Care LLP respects your privacy and is committed to protecting personal information shared with us when exploring medical travel in India.',
    image: OG_IMAGE_DEFAULT,
    imageWidth: 1200,
    imageHeight: 630,
    imageType: 'image/jpeg',
    imageAlt: 'Aarogyatra Global Care — Privacy Policy',
    breadcrumb: 'Privacy Policy'
  },
  '/terms-of-service/': {
    page: 'terms-of-service',
    title: 'Terms of Service | Aarogyatra Global Care',
    description: "Terms of Service governing the use of Aarogyatra Global Care LLP's medical travel facilitation website and international coordination services.",
    h1: 'Terms of Service',
    intro: 'Terms governing your use of the Aarogyatra Global Care LLP website and medical travel coordination services.',
    image: OG_IMAGE_DEFAULT,
    imageWidth: 1200,
    imageHeight: 630,
    imageType: 'image/jpeg',
    imageAlt: 'Aarogyatra Global Care — Terms of Service',
    breadcrumb: 'Terms of Service'
  },
  '/medical-disclaimer/': {
    page: 'medical-disclaimer',
    title: 'Medical Disclaimer | Aarogyatra Global Care',
    description: "Medical Disclaimer explaining Aarogyatra Global Care LLP's non-clinical facilitation role and independent medical care by partner hospitals.",
    h1: 'Medical Disclaimer',
    intro: 'Aarogyatra Global Care LLP is a medical travel facilitator. All clinical care is provided independently by partner hospitals and their licensed physicians.',
    image: OG_IMAGE_DEFAULT,
    imageWidth: 1200,
    imageHeight: 630,
    imageType: 'image/jpeg',
    imageAlt: 'Aarogyatra Global Care — Medical Disclaimer',
    breadcrumb: 'Medical Disclaimer'
  },
  '/admin/': {
    page: 'admin',
    title: 'Admin Console | Aarogyatra Global Care',
    description: 'Private admin console for Aarogyatra Global Care.',
    h1: 'Admin Console',
    intro: 'Authentication required.',
    image: OG_IMAGE_DEFAULT,
    imageWidth: 1200,
    imageHeight: 630,
    imageType: 'image/jpeg',
    imageAlt: 'Aarogyatra Global Care',
    robots: 'noindex, nofollow, noarchive'
  }
};

// Dynamically register all specialty treatment routes from treatmentsData
for (const t of treatmentsData) {
  ROUTE_SEO_MAP[t.urlPath] = {
    page: 'specialty-detail',
    specialtyId: t.id,
    title: t.seoTitle || `${t.pageTitle || t.title} | Aarogyatra`,
    description: t.seoDescription || t.shortDesc,
    h1: t.pageTitle || t.title,
    intro: t.introCopy || t.shortDesc,
    image: t.heroImage ? `${SITE_URL}${t.heroImage}` : OG_IMAGE_DEFAULT,
    imageType: 'image/jpeg',
    imageAlt: `${t.pageTitle || t.title} — ${t.tagline}`,
    breadcrumb: t.pageTitle || t.title,
    parentBreadcrumb: { name: 'Treatments', url: `${SITE_URL}/treatments/` },
    specialty: {
      id: t.id,
      name: t.pageTitle || t.title,
      schemaSpecialty: SPECIALTY_SCHEMA_ENUM[t.id] || null,
      description: t.introCopy || t.shortDesc,
      conditions: t.conditionsTreated || [],
      procedures: t.procedures || [],
      whatsIncluded: t.whatsIncluded || []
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

  // Page-type specific Schema.org entities
  if (normalized === '/about-us/') {
    graph.push({
      '@type': 'AboutPage',
      '@id': `${canonical}#webpage`,
      url: canonical,
      name: seo.h1,
      description: seo.description,
      mainEntity: ORG_REF,
      inLanguage: 'en'
    });
  } else if (normalized === '/contact/') {
    graph.push({
      '@type': 'ContactPage',
      '@id': `${canonical}#webpage`,
      url: canonical,
      name: seo.h1,
      description: seo.description,
      mainEntity: ORG_REF,
      inLanguage: 'en'
    });
  } else if (normalized === '/treatments/') {
    graph.push({
      '@type': 'CollectionPage',
      '@id': `${canonical}#webpage`,
      url: canonical,
      name: seo.h1,
      description: seo.description,
      publisher: ORG_REF,
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: treatmentsData.map((t, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: t.pageTitle || t.title,
          url: `${SITE_URL}${t.urlPath}`
        }))
      }
    });
  } else if (normalized === '/blog/') {
    graph.push({
      '@type': 'Blog',
      '@id': `${SITE_URL}/blog/#blog`,
      url: canonical,
      name: seo.h1,
      description: seo.description,
      publisher: ORG_REF,
      inLanguage: 'en',
      blogPost: Object.entries(BLOG_SCHEMAS).map(([path, b]) => ({
        '@type': 'BlogPosting',
        headline: b.headline,
        url: `${SITE_URL}${path}`,
        datePublished: b.datePublished,
        dateModified: b.dateModified
      }))
    });
  }

  // BlogPosting schema for blog articles (with valid WebPage.reviewedBy E-E-A-T attribution)
  if (seo.blog) {
    graph.push({
      '@type': 'WebPage',
      '@id': `${canonical}#webpage`,
      url: canonical,
      name: seo.blog.headline,
      reviewedBy: [DR_DHYANI_REF, DR_NENSI_REF],
      lastReviewed: seo.blog.dateModified,
      inLanguage: 'en'
    });
    graph.push({
      '@type': 'BlogPosting',
      '@id': `${canonical}#article`,
      mainEntityOfPage: { '@id': `${canonical}#webpage` },
      isPartOf: {
        '@type': 'Blog',
        '@id': `${SITE_URL}/blog/#blog`,
        name: 'Aarogyatra Global Care Blog',
        url: `${SITE_URL}/blog/`
      },
      headline: seo.blog.headline,
      description: seo.blog.description,
      image: [
        {
          '@type': 'ImageObject',
          url: seo.blog.image,
          width: seo.blog.imageWidth,
          height: seo.blog.imageHeight
        }
      ],
      datePublished: seo.blog.datePublished,
      dateModified: seo.blog.dateModified,
      author: ORG_REF,
      publisher: ORG_REF,
      about: ORG_REF,
      inLanguage: 'en'
    });
  }

  // MedicalWebPage schema for specialty treatment pages (valid Schema.org properties)
  if (seo.specialty) {
    const medicalPage = {
      '@type': 'MedicalWebPage',
      '@id': `${canonical}#medicalpage`,
      url: canonical,
      name: seo.specialty.name,
      description: seo.specialty.description,
      publisher: ORG_REF,
      reviewedBy: [DR_DHYANI_REF, DR_NENSI_REF],
      inLanguage: 'en',
      about: [
        ...seo.specialty.procedures.slice(0, 10).map((proc) => ({
          '@type': 'MedicalProcedure',
          name: typeof proc === 'string' ? proc : proc?.name || proc?.title || ''
        })).filter((p) => p.name),
        ...seo.specialty.conditions.slice(0, 8).map((cond) => ({
          '@type': 'MedicalCondition',
          name: cond
        }))
      ]
    };
    if (seo.specialty.schemaSpecialty) {
      medicalPage.specialty = seo.specialty.schemaSpecialty;
    }
    graph.push(medicalPage);
  }

  // FAQPage schema strictly on pages that actually render those FAQs (no homepage leak or duplication)
  // Note: Google retired FAQ SERP rich results on May 7, 2026; retained solely for clean semantic Q&A structure.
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
