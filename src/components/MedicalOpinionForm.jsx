import React, { useState } from 'react';
import { Send, Upload, CheckCircle2, MessageCircle, FileText, Lock, ShieldCheck, Loader2, AlertCircle } from 'lucide-react';
import { sendEmailNotification } from '../services/emailService';
import { trackEvent } from '../utils/analytics';

export const allCountries = [
  'Kenya (+254)',
  'Tanzania (+255)',
  'Uganda (+256)',
  'Ethiopia (+251)',
  'Nigeria (+234)',
  'United Kingdom (+44)',
  'United States (+1)',
  'Canada (+1)',
  'United Arab Emirates (+971)',
  'Saudi Arabia (+966)',
  'Oman (+968)',
  'Kuwait (+965)',
  'Qatar (+974)',
  'Bahrain (+973)',
  'Somalia (+252)',
  'South Africa (+27)',
  'Ghana (+233)',
  'Rwanda (+250)',
  'Burundi (+257)',
  'Sudan (+249)',
  'South Sudan (+211)',
  'Malawi (+265)',
  'Zambia (+260)',
  'Zimbabwe (+263)',
  'Mozambique (+258)',
  'Mauritius (+230)',
  'Seychelles (+248)',
  'Madagascar (+261)',
  'DR Congo (+243)',
  'Republic of Congo (+242)',
  'Cameroon (+237)',
  'Ivory Coast (+225)',
  'Senegal (+221)',
  'Egypt (+20)',
  'Morocco (+212)',
  'Algeria (+213)',
  'Tunisia (+216)',
  'India (+91)',
  'Afghanistan (+93)',
  'Bangladesh (+880)',
  'Nepal (+977)',
  'Sri Lanka (+94)',
  'Myanmar (+95)',
  'Maldives (+960)',
  'Australia (+61)',
  'New Zealand (+64)',
  'Fiji (+679)',
  'Germany (+49)',
  'France (+33)',
  'Italy (+39)',
  'Netherlands (+31)',
  'Spain (+34)',
  'Portugal (+351)',
  'Switzerland (+41)',
  'Sweden (+46)',
  'Norway (+47)',
  'Denmark (+45)',
  'Finland (+358)',
  'Ireland (+353)',
  'Belgium (+32)',
  'Austria (+43)',
  'Poland (+48)',
  'Turkey (+90)',
  'Russia (+7)',
  'Ukraine (+380)',
  'Uzbekistan (+998)',
  'Kazakhstan (+7)',
  'Turkmenistan (+993)',
  'Tajikistan (+992)',
  'Kyrgyzstan (+996)',
  'Singapore (+65)',
  'Malaysia (+60)',
  'Indonesia (+62)',
  'Philippines (+63)',
  'Thailand (+66)',
  'Vietnam (+84)',
  'Japan (+81)',
  'South Korea (+82)',
  'China (+86)',
  'Hong Kong (+852)',
  'Taiwan (+886)',
  'Brazil (+55)',
  'Mexico (+52)',
  'Argentina (+54)',
  'Colombia (+57)',
  'Chile (+56)',
  'Peru (+51)',
  'Ecuador (+593)',
  'Other Country'
];

export const allLanguages = [
  'English',
  'Swahili (Kiswahili)',
  'Gujarati (ગુજરાતી)',
  'Hindi (हिंदी)',
  'Arabic (العربية)',
  'French (Français)',
  'Amharic (አማርኛ)',
  'Somali (Soomaali)',
  'Oromo (Afaan Oromoo)',
  'Hausa',
  'Yoruba',
  'Bengali (বাংলা)',
  'Russian (Русский)',
  'Spanish (Español)',
  'Portuguese (Português)',
  'German (Deutsch)',
  'Other Language'
];

export default function MedicalOpinionForm({ compact = false }) {
  const [formData, setFormData] = useState({
    fullName: '',
    country: 'Kenya (+254)',
    whatsappNumber: '',
    medicalCondition: '',
    language: 'English',
    files: []
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileDrop = (e) => {
    e.preventDefault();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const newFiles = Array.from(e.dataTransfer.files).map(f => f.name);
      setFormData(prev => ({ ...prev, files: [...prev.files, ...newFiles] }));
    }
  };

  const handleFileInput = (e) => {
    if (e.target.files && e.target.files[0]) {
      const newFiles = Array.from(e.target.files).map(f => f.name);
      setFormData(prev => ({ ...prev, files: [...prev.files, ...newFiles] }));
    }
  };

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.fullName || !formData.whatsappNumber) {
      alert("Please fill in your name and WhatsApp number.");
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      await sendEmailNotification({
        formType: 'Free Medical Opinion',
        subject: `New Free Doctor Opinion Request from ${formData.fullName}`,
        fullName: formData.fullName,
        country: formData.country,
        whatsappNumber: formData.whatsappNumber,
        email: formData.email === 'Not provided' ? '' : (formData.email || ''),
        treatmentCategory: formData.treatmentCategory,
        language: formData.language,
        medicalCondition: formData.medicalCondition,
        primaryConcern: formData.primaryConcern || 'Not specified',
        preferredCity: formData.preferredCity,
        estimatedBudget: formData.estimatedBudget,
        files: formData.files,
        filesUploaded: formData.files.length > 0 ? formData.files.join(', ') : 'None',
        message: formData.medicalCondition || formData.additionalNotes || '',
        additionalNotes: formData.additionalNotes || 'None',
        sourceForm: 'Medical Opinion Form'
      });

      trackEvent('generate_lead', {
        event_category: 'conversion',
        event_label: 'Medical Opinion Form',
        form_name: 'Medical Opinion Form',
        country: formData.country
      });

      setIsSubmitted(true);
    } catch (err) {
      console.error('Medical opinion submission error:', err);
      setSubmitError(err.message || 'Failed to submit form. Please try again or reach out directly on WhatsApp.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const primaryWhatsappUrl = `https://wa.me/917433928339?text=Hello%20Aarogyatra%20Global%20Care,%20I%20would%20like%20a%20free%20doctor%20opinion.%20My%20name%20is%20${encodeURIComponent(formData.fullName || 'Patient')}`;

  if (isSubmitted) {
    return (
      <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-2xl border border-teal-200 text-center space-y-6 animate-in zoom-in-95 duration-300">
        <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
          <CheckCircle2 className="w-10 h-10 stroke-[2.2]" />
        </div>
        <div>
          <h3 className="text-2xl font-bold text-slate-900 font-outfit">
            Medical Opinion Request Received!
          </h3>
          <p className="text-slate-600 mt-2 max-w-md mx-auto text-sm leading-relaxed">
            Thank you, <span className="font-semibold text-slate-900">{formData.fullName}</span>. Our specialised medical team will study your reports and send a clear doctor-reviewed response to <span className="font-semibold text-teal-700">{formData.whatsappNumber}</span> within <span className="font-bold text-slate-900">48 hours</span>.
          </p>
        </div>

        <div className="bg-teal-50/80 border border-teal-200/80 rounded-2xl p-4 text-xs text-teal-900 text-left max-w-md mx-auto space-y-2">
          <div className="font-semibold flex items-center gap-1.5 text-teal-950">
            <ShieldCheck className="w-4 h-4 text-teal-700" />
            What you will receive:
          </div>
          <p>✓ A medical opinion on your case</p>
          <p>✓ Recommended hospital & specialist options in India</p>
          <p>✓ Clear next steps & package built around your budget</p>
          <p>✓ 4 weeks of aftercare follow-up when you return</p>
        </div>

        <div className="pt-2">
          <button
            onClick={() => setIsSubmitted(false)}
            className="px-6 py-2.5 bg-slate-900 text-white text-sm font-semibold rounded-xl hover:bg-slate-800 transition-all"
          >
            Submit Another Request
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-white rounded-3xl ${compact ? 'p-6' : 'p-8 sm:p-10'} shadow-2xl border border-slate-200/80 relative overflow-hidden`}>
      {/* Top Banner */}
      <div className="mb-6">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-teal-50 text-teal-700 text-xs font-semibold rounded-full mb-2">
          <Lock className="w-3.5 h-3.5" />
          No Charge • No Obligation • 100% Confidential
        </div>
        <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-outfit tracking-tight">
          Send Your Reports. We'll Reply Within 48 Hours.
        </h3>
        <p className="text-sm text-slate-600 mt-1">
          Your information is confidential and reviewed only by our specialised medical team.
        </p>

        {/* Benefits checklist */}
        <div className="grid grid-cols-2 gap-2 mt-4 text-xs font-medium text-slate-700 bg-slate-50 p-3 rounded-2xl border border-slate-200/60">
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 shrink-0" />
            <span>Medical opinion on your case</span>
          </div>
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 shrink-0" />
            <span>Hospital & specialist options</span>
          </div>
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 shrink-0" />
            <span>Package built around your budget</span>
          </div>
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 shrink-0" />
            <span>Clear next steps & visa support</span>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        
        {/* Full Name */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
            Full Name *
          </label>
          <input
            type="text"
            name="fullName"
            required
            value={formData.fullName}
            onChange={handleInputChange}
            placeholder="Your Full Name"
            className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-xl text-sm font-medium text-slate-900 focus:bg-white focus:ring-2 focus:ring-teal-500 focus:outline-hidden transition-all"
          />
        </div>

        {/* Country & WhatsApp */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
              Country *
            </label>
            <select
              name="country"
              value={formData.country}
              onChange={handleInputChange}
              className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-xl text-sm font-medium text-slate-900 focus:bg-white focus:ring-2 focus:ring-teal-500 focus:outline-hidden transition-all"
            >
              {allCountries.map((c, i) => (
                <option key={i} value={c}>{c}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
              WhatsApp Number *
            </label>
            <input
              type="tel"
              name="whatsappNumber"
              required
              value={formData.whatsappNumber}
              onChange={handleInputChange}
              placeholder="+254 700 000 000"
              className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-xl text-sm font-medium text-slate-900 focus:bg-white focus:ring-2 focus:ring-teal-500 focus:outline-hidden transition-all"
            />
          </div>
        </div>

        {/* Medical Condition */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
            Medical Condition or Treatment Needed (Include budget / custom requests)
          </label>
          <textarea
            name="medicalCondition"
            rows="3"
            value={formData.medicalCondition}
            onChange={handleInputChange}
            placeholder="Describe your medical condition, treatment needed, or target budget..."
            className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-xl text-sm font-medium text-slate-900 focus:bg-white focus:ring-2 focus:ring-teal-500 focus:outline-hidden transition-all resize-none"
          ></textarea>
        </div>

        {/* File Drag and Drop */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
            Upload Medical Reports / Scans (Optional)
          </label>
          <div
            onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
            onDragLeave={() => setDragActive(false)}
            onDrop={handleFileDrop}
            className={`border-2 border-dashed rounded-2xl p-4 text-center transition-all cursor-pointer ${
              dragActive ? 'border-teal-500 bg-teal-50' : 'border-slate-300 bg-slate-50/60 hover:bg-slate-100/60'
            }`}
          >
            <input
              type="file"
              multiple
              onChange={handleFileInput}
              className="hidden"
              id="report-file-input"
            />
            <label htmlFor="report-file-input" className="cursor-pointer">
              <Upload className="w-6 h-6 text-teal-600 mx-auto mb-1.5" />
              <p className="text-xs font-medium text-slate-700">
                Drag & drop your PDF, JPG, or DICOM files here, or <span className="text-teal-600 underline">browse</span>
              </p>
              <p className="text-[11px] text-slate-400 mt-0.5">
                (You can also send reports directly via WhatsApp later)
              </p>
            </label>
          </div>

          {formData.files.length > 0 && (
            <div className="mt-2 space-y-1">
              {formData.files.map((file, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs text-teal-700 bg-teal-50 px-3 py-1.5 rounded-lg border border-teal-200">
                  <FileText className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">{file}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Preferred Language Dropdown */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
            Preferred Communication Language
          </label>
          <select
            name="language"
            value={formData.language}
            onChange={handleInputChange}
            className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-xl text-sm font-medium text-slate-900 focus:bg-white focus:ring-2 focus:ring-teal-500 focus:outline-hidden transition-all"
          >
            {allLanguages.map((lang, idx) => (
              <option key={idx} value={lang}>{lang}</option>
            ))}
          </select>
        </div>

        {submitError && (
          <div className="p-4 bg-rose-50 border border-rose-200 rounded-xl text-rose-800 text-xs flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
            <span>{submitError}</span>
          </div>
        )}

        {/* Submit Button */}
        <div className="pt-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-4 bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-700 hover:to-teal-800 disabled:from-teal-400 disabled:to-teal-500 text-white font-bold text-base rounded-2xl shadow-lg shadow-teal-600/25 transition-all active:scale-[0.99] flex items-center justify-center gap-2 cursor-pointer disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Sending Your Medical Request...</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span>Submit for Free Doctor Opinion & Package Quote</span>
              </>
            )}
          </button>
        </div>

        {/* Alternative WhatsApp Direct CTA */}
        <div className="relative my-4">
          <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-200"></div></div>
          <div className="relative flex justify-center text-xs uppercase"><span className="bg-white px-3 text-slate-400 font-semibold">Or</span></div>
        </div>

        <a
          href={primaryWhatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="w-full py-3 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-300 font-semibold text-sm rounded-2xl transition-all flex items-center justify-center gap-2"
        >
          <MessageCircle className="w-4 h-4 fill-emerald-600 text-emerald-600" />
          <span>Prefer WhatsApp? Chat Directly (+91 74339 28339)</span>
        </a>

        {/* Reassurance text */}
        <p className="text-[11px] text-slate-400 text-center leading-snug pt-2">
          🔒 Your medical information is confidential and evaluated exclusively by our specialised medical team. Zero obligation.
        </p>

      </form>
    </div>
  );
}
