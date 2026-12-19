import React, { useState, useEffect } from 'react';
import { Send, CheckCircle2, Loader2, AlertCircle, Lock } from 'lucide-react';
import { allCountries } from './MedicalOpinionForm';
import { treatmentsData } from '../data/treatmentsData';
import { sendEmailNotification } from '../services/emailService';
import { trackEvent } from '../utils/analytics';

const treatmentCategories = [
  ...treatmentsData.map((t) => t.title),
  'Other / Not Sure'
];

const contactMethods = ['WhatsApp', 'Email', 'Phone Call'];

/**
 * Reusable enquiry form used on the Contact page and embedded in guide pages.
 */
export default function EnquiryForm({
  initialTreatment = '',
  sourceForm = 'Contact Page',
  title = 'Send Us an Enquiry',
  subtitle = '',
  idPrefix = 'contact'
}) {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    country: 'Kenya (+254)',
    email: '',
    whatsapp: '',
    treatmentCategory:
      initialTreatment && treatmentCategories.includes(initialTreatment)
        ? initialTreatment
        : treatmentCategories[0],
    preferredContactMethod: 'WhatsApp',
    message: ''
  });

  useEffect(() => {
    if (initialTreatment && treatmentCategories.includes(initialTreatment)) {
      setFormData((prev) => ({ ...prev, treatmentCategory: initialTreatment }));
    }
  }, [initialTreatment]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      await sendEmailNotification({
        formType: 'Enquiry Form',
        subject: `New Contact Enquiry (${formData.treatmentCategory}) from ${formData.name}`,
        name: formData.name,
        country: formData.country,
        email: formData.email,
        whatsapp: formData.whatsapp,
        treatmentCategory: formData.treatmentCategory,
        preferredContactMethod: formData.preferredContactMethod,
        message: formData.message,
        sourceForm
      });

      trackEvent('generate_lead', {
        event_category: 'conversion',
        event_label: 'Contact Enquiry Form',
        form_name: 'Contact Enquiry Form',
        source_form: sourceForm,
        preferred_contact_method: formData.preferredContactMethod,
        country: formData.country
      });

      setSubmitted(true);
    } catch (err) {
      console.error('Submission error:', err);
      setSubmitError(
        err.message ||
          'Something went wrong while sending your enquiry. Please try again or WhatsApp us.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="py-12 text-center space-y-4">
        <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h3 className="text-2xl font-bold text-slate-900 font-outfit">
          Enquiry Received
        </h3>
        <p className="text-slate-700 text-sm max-w-md mx-auto leading-relaxed">
          Thank you for contacting Aarogyatra Global Care. We have received your enquiry and our team will get in touch.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="px-6 py-2.5 bg-slate-900 text-white text-xs font-semibold rounded-xl cursor-pointer"
        >
          Send Another Enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="mb-2">
        <h3 className="text-2xl font-bold text-slate-900 font-outfit">
          {title}
        </h3>
        {subtitle && (
          <p className="text-sm text-slate-600 mt-1 leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor={`${idPrefix}-name`}
            className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1"
          >
            Name *
          </label>
          <input
            id={`${idPrefix}-name`}
            type="text"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="Your Full Name"
            className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-xl text-sm font-medium focus:ring-2 focus:ring-teal-500 focus:outline-hidden text-slate-900"
          />
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-country`}
            className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1"
          >
            Country *
          </label>
          <select
            id={`${idPrefix}-country`}
            value={formData.country}
            onChange={(e) => setFormData({ ...formData, country: e.target.value })}
            className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-xl text-sm font-medium focus:ring-2 focus:ring-teal-500 focus:outline-hidden text-slate-900"
          >
            {allCountries.map((c, idx) => (
              <option key={idx} value={c}>{c}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor={`${idPrefix}-email`}
            className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1"
          >
            Email *
          </label>
          <input
            id={`${idPrefix}-email`}
            type="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="you@example.com"
            className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-xl text-sm font-medium focus:ring-2 focus:ring-teal-500 focus:outline-hidden text-slate-900"
          />
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-phone`}
            className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1"
          >
            WhatsApp / Phone *
          </label>
          <input
            id={`${idPrefix}-phone`}
            type="tel"
            required
            value={formData.whatsapp}
            onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
            placeholder="+254 700 000 000"
            className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-xl text-sm font-medium focus:ring-2 focus:ring-teal-500 focus:outline-hidden text-slate-900"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor={`${idPrefix}-treatment`}
            className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1"
          >
            Treatment Category *
          </label>
          <select
            id={`${idPrefix}-treatment`}
            value={formData.treatmentCategory}
            onChange={(e) => setFormData({ ...formData, treatmentCategory: e.target.value })}
            className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-xl text-sm font-medium focus:ring-2 focus:ring-teal-500 focus:outline-hidden text-slate-900"
          >
            {treatmentCategories.map((cat, idx) => (
              <option key={idx} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-method`}
            className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1"
          >
            Preferred Contact Method *
          </label>
          <select
            id={`${idPrefix}-method`}
            value={formData.preferredContactMethod}
            onChange={(e) => setFormData({ ...formData, preferredContactMethod: e.target.value })}
            className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-xl text-sm font-medium focus:ring-2 focus:ring-teal-500 focus:outline-hidden text-slate-900"
          >
            {contactMethods.map((method, idx) => (
              <option key={idx} value={method}>{method}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor={`${idPrefix}-message`}
          className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1"
        >
          Brief Message *
        </label>
        <textarea
          id={`${idPrefix}-message`}
          rows="4"
          required
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          placeholder="Briefly share the treatment you are exploring or your enquiry..."
          className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-xl text-sm font-medium focus:ring-2 focus:ring-teal-500 focus:outline-hidden resize-none text-slate-900"
        ></textarea>
      </div>

      {submitError && (
        <div className="p-4 bg-rose-50 border border-rose-200 rounded-xl text-rose-800 text-xs flex items-start gap-2">
          <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
          <span>{submitError}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full py-4 bg-teal-700 hover:bg-teal-800 disabled:bg-teal-400 text-white font-bold text-sm rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer disabled:cursor-not-allowed"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Sending Enquiry...</span>
          </>
        ) : (
          <>
            <Send className="w-4 h-4" />
            <span>Send Enquiry</span>
          </>
        )}
      </button>

      <p className="text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded-xl p-3.5 flex items-start gap-2 leading-relaxed">
        <Lock className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
        <span>
          Please do not upload or enter detailed medical records in this enquiry form. Our team will guide you on the appropriate way to share medical information if required.
        </span>
      </p>
    </form>
  );
}
