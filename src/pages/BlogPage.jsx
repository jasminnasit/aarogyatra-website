import React from 'react';
import { ArrowRight, BookOpen } from 'lucide-react';
import { getPathForRoute } from '../utils/routes';

const blogPosts = [
  {
    id: 'medical-visa-india-guide',
    badge: 'BLOG 04',
    title: 'Medical Visa for India: A Guide for International Patients',
    description:
      'Planning medical treatment in India? Understand Medical Visa requirements, documents, application steps and official visa portals before starting your medical journey.',
    image: '/images/medical-visa-for-india-v2.jpg',
    width: 1600,
    height: 900,
    imageAlt:
      'Medical Visa for India: A Guide for International Patients infographic covering updated visa types (M-1, M-3, M-2, M-4, V-1), documents to prepare, application process, and before you travel checklist'
  },
  {
    id: 'medical-treatment-cost-india',
    badge: 'BLOG 03',
    title: 'Cost of Medical Treatment in India: What International Patients Should Know',
    description:
      'Understand medical treatment costs in India, what hospital estimates may include, extra expenses to plan for, and questions to ask before travelling.',
    image: '/images/medical-treatment-cost-india.jpg',
    width: 1024,
    height: 576,
    imageAlt:
      'Cost of Medical Treatment in India: What International Patients Should Know infographic showing pre-travel budget checklist and how Aarogyatra Global Care helps'
  },
  {
    id: 'why-international-patients-choose-india',
    badge: 'BLOG 02',
    title: 'Why Do International Patients Choose India for Medical Treatment?',
    description:
      'Explore why international patients consider India for medical treatment, including specialist consultations, private hospitals, quality standards, cost planning and patient support.',
    image: '/images/why-international-patients-choose-india.jpg',
    width: 1024,
    height: 682,
    imageAlt:
      'Why Do International Patients Choose India for Medical Treatment infographic covering specialists, private hospitals, NABH and JCI quality standards, costs, and teleconsultation'
  },
  {
    id: 'medical-tourism-india-guide',
    badge: 'BLOG 01',
    title: 'Medical Tourism in India: A Complete Guide for International Patients',
    description:
      'Explore medical tourism in India, treatment options, hospitals, costs and medical travel assistance for international patients.',
    image: '/images/medical-tourism-india-overview.jpg',
    width: 1024,
    height: 682,
    imageAlt:
      'Medical Tourism in India: A Simple Guide for International Patients infographic covering 2025 arrivals, why choose India, key treatments, and the 6-step medical journey'
  }
];

export default function BlogPage({ setActivePage }) {
  const handlePostClick = (e, pageId) => {
    e.preventDefault();
    if (setActivePage) {
      setActivePage(pageId);
    }
  };

  return (
    <div className="pb-20 bg-slate-50">
      <header className="bg-slate-900 text-white py-16 px-4 sm:px-6 lg:px-8 hero-radial-bg border-b border-slate-800">
        <div className="max-w-5xl mx-auto text-center space-y-4">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-teal-300 bg-teal-950/80 px-3.5 py-1.5 rounded-full border border-teal-500/30">
            <BookOpen className="w-3.5 h-3.5" />
            PATIENT GUIDES &amp; ARTICLES
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold font-outfit text-white leading-tight">
            Aarogyatra Global Care Blog
          </h1>
          <p className="text-slate-200 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed font-normal">
            Informative guides for international patients exploring medical treatment, hospitals, quality standards and travel planning in India.
          </p>
        </div>
      </header>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {blogPosts.map((post) => (
            <article
              key={post.id}
              className="bg-white rounded-3xl overflow-hidden shadow-xs border border-slate-200/80 flex flex-col hover:shadow-md transition-shadow"
            >
              <a
                href={getPathForRoute(post.id)}
                onClick={(e) => handlePostClick(e, post.id)}
                className="block aspect-[16/10] bg-white overflow-hidden border-b border-slate-200/80 p-2"
              >
                <img
                  src={post.image}
                  alt={post.imageAlt}
                  width={post.width}
                  height={post.height}
                  className="w-full h-full object-contain hover:scale-[1.02] transition-transform duration-300"
                  loading="lazy"
                  decoding="async"
                />
              </a>
              <div className="p-6 sm:p-8 flex flex-col flex-grow space-y-4">
                <span className="inline-block self-start text-[11px] font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-3 py-1 rounded-full border border-teal-200/80">
                  {post.badge}
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 font-outfit leading-snug">
                  <a
                    href={getPathForRoute(post.id)}
                    onClick={(e) => handlePostClick(e, post.id)}
                    className="hover:text-teal-700 transition-colors"
                  >
                    {post.title}
                  </a>
                </h2>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed flex-grow">
                  {post.description}
                </p>
                <div className="pt-2">
                  <a
                    href={getPathForRoute(post.id)}
                    onClick={(e) => handlePostClick(e, post.id)}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-teal-700 hover:text-teal-800 transition-colors"
                  >
                    <span>Read full article</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
