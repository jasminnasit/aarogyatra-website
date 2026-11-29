import React from 'react';
import { MessageCircle, Mail, MapPin, Phone, Instagram } from 'lucide-react';
import EnquiryForm from '../components/EnquiryForm';

export default function ContactPage({ initialTreatment = '' }) {

  const primaryWhatsapp = "https://wa.me/917433928339?text=Hello%20Aarogyatra%20Global%20Care,%20I%20have%20an%20inquiry.";

  return (
    <div className="space-y-16 pb-16">
      
      {/* Header Banner */}
      <section className="bg-slate-900 text-white py-16 px-4 sm:px-6 lg:px-8 hero-radial-bg border-b border-slate-800">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <span className="inline-block text-xs font-bold uppercase tracking-wider text-teal-300 bg-teal-950/80 px-3.5 py-1.5 rounded-full border border-teal-500/30">
            Get In Touch
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold font-outfit text-white leading-tight">
            Contact Aarogyatra Global Care LLP
          </h1>
          <p className="text-slate-200 text-base max-w-2xl mx-auto leading-relaxed font-normal">
            Have a question about treatments, budget packages, or travel logistics? We reply within 48 hours, usually much faster.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Direct Contact Info */}
        <div className="lg:col-span-5 bg-slate-900 text-white rounded-3xl p-8 sm:p-10 shadow-xl space-y-8 flex flex-col justify-between border border-slate-800">
          <div className="space-y-6">
            <h2 className="text-2xl font-bold font-outfit text-white">
              Direct Contact Details
            </h2>

            {/* WhatsApp Primary */}
            <a
              href={primaryWhatsapp}
              target="_blank"
              rel="noreferrer"
              className="flex items-start gap-4 p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 hover:bg-emerald-500/20 transition-all text-white group"
            >
              <div className="w-10 h-10 rounded-xl bg-emerald-500 text-white flex items-center justify-center shrink-0">
                <MessageCircle className="w-5 h-5 fill-white/20" />
              </div>
              <div>
                <span className="text-xs text-emerald-400 font-bold uppercase tracking-wider block">Primary WhatsApp (Click to Chat)</span>
                <span className="text-base font-bold text-white group-hover:text-emerald-300 transition-colors">+91 74339 28339</span>
                <p className="text-xs text-slate-400 mt-0.5">Secondary: +91 81693 87848</p>
              </div>
            </a>

            {/* Direct Phone */}
            <div className="flex items-start gap-4 p-4 rounded-2xl bg-slate-800 border border-slate-700">
              <div className="w-10 h-10 rounded-xl bg-teal-500/20 text-teal-400 flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs text-teal-400 font-bold uppercase tracking-wider block">Direct Phone Call</span>
                <a href="tel:+917433928339" className="text-sm font-semibold text-white hover:underline block">+91 74339 28339</a>
                <a href="tel:+918169387848" className="text-xs text-slate-300 hover:underline block mt-0.5">+91 81693 87848</a>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-start gap-4 p-4 rounded-2xl bg-slate-800 border border-slate-700">
              <div className="w-10 h-10 rounded-xl bg-teal-500/20 text-teal-400 flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs text-teal-400 font-bold uppercase tracking-wider block">Email Inquiry</span>
                <a href="mailto:connect@aarogyatraglobalcare.com" className="text-sm font-semibold text-white hover:underline">connect@aarogyatraglobalcare.com</a>
                <p className="text-xs text-slate-400 mt-0.5">Enquiries & travel coordination</p>
              </div>
            </div>

            {/* Instagram */}
            <a
              href="https://instagram.com/aarogyatra_global_care"
              target="_blank"
              rel="noreferrer"
              className="flex items-start gap-4 p-4 rounded-2xl bg-slate-800 border border-slate-700 hover:border-pink-500/50 transition-all"
            >
              <div className="w-10 h-10 rounded-xl bg-pink-500/20 text-pink-400 flex items-center justify-center shrink-0">
                <Instagram className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs text-pink-400 font-bold uppercase tracking-wider block">Instagram</span>
                <span className="text-sm font-semibold text-white">@aarogyatra_global_care</span>
                <p className="text-xs text-slate-400 mt-0.5">Follow our patient stories & updates</p>
              </div>
            </a>

            {/* Office */}
            <div className="flex items-start gap-4 p-4 rounded-2xl bg-slate-800 border border-slate-700">
              <div className="w-10 h-10 rounded-xl bg-teal-500/20 text-teal-400 flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs text-teal-400 font-bold uppercase tracking-wider block">Registered Office</span>
                <span className="text-sm font-semibold text-white">Modasa, Sabarkantha</span>
                <p className="text-xs text-slate-400 mt-0.5">Gujarat, India</p>
              </div>
            </div>

          </div>

          <div className="pt-4 border-t border-slate-800 text-xs text-slate-400">
            Aarogyatra Global Care LLP · LLPIN ACZ-7789 · Gujarat, India
          </div>
        </div>

        {/* Right Column: Enquiry Form */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-8 sm:p-10 shadow-lg border border-slate-200/90">
          <EnquiryForm initialTreatment={initialTreatment} sourceForm="Contact Page" />
        </div>

      </div>

    </div>
  );
}
