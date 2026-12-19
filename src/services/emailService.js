import { getTrackingContext } from '../utils/tracker';

/**
 * Form Submission Service helper for sending form entries to:
 * 1. First-party Node.js + SQLite Backend (/api/leads) — primary storage with IP, geo, duration & journey
 * 2. Google Sheets (VITE_GOOGLE_SHEET_URL) — backup alert
 * 3. Email Services - Formspree / Web3Forms (VITE_FORMSPREE_ENDPOINT / VITE_WEB3FORMS_ACCESS_KEY) — backup alert
 */

export async function sendEmailNotification(payload) {
  const googleSheetUrl = import.meta.env.VITE_GOOGLE_SHEET_URL;
  const formspreeEndpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT;
  const web3formsAccessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

  const tracking = getTrackingContext();
  let backendSuccess = false;
  let sheetSuccess = false;
  let emailSuccess = false;
  let leadId = null;
  let lastError = null;

  // 1. Primary: Submit to first-party backend API (stores in SQLite with full analytics metadata)
  try {
    const response = await fetch('/api/leads', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        ...payload,
        ...tracking
      })
    });

    if (response.ok) {
      const data = await response.json().catch(() => ({}));
      backendSuccess = true;
      leadId = data.id || null;
    } else {
      const data = await response.json().catch(() => ({}));
      lastError = new Error(data.error || 'Failed to save enquiry to server.');
    }
  } catch (err) {
    console.warn('Backend /api/leads unavailable, falling back to configured external services:', err);
    lastError = err;
  }

  // 2. Backup: Submit to Google Sheets if configured
  if (googleSheetUrl) {
    try {
      const formData = new URLSearchParams();
      Object.keys(payload).forEach((key) => {
        formData.append(key, typeof payload[key] === 'object' ? JSON.stringify(payload[key]) : payload[key]);
      });
      formData.append('pagePath', tracking.pagePath || '');
      formData.append('utmSource', tracking.utmSource || '');
      formData.append('leadId', leadId ? String(leadId) : '');
      formData.append('timestamp', new Date().toISOString());

      await fetch(googleSheetUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: formData.toString()
      });
      sheetSuccess = true;
    } catch (err) {
      console.error('Google Sheet submission error:', err);
      lastError = lastError || err;
    }
  }

  // 3. Backup: Submit to Formspree if configured
  if (formspreeEndpoint) {
    try {
      const response = await fetch(formspreeEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          ...payload,
          leadId,
          submittedFromPage: tracking.pagePath || ''
        })
      });

      if (response.ok) {
        emailSuccess = true;
      } else {
        const data = await response.json().catch(() => ({}));
        throw new Error(data.error || 'Failed to submit form via Formspree.');
      }
    } catch (err) {
      console.error('Formspree submission error:', err);
      lastError = lastError || err;
    }
  }

  // 4. Backup: Submit to Web3Forms if configured
  if (web3formsAccessKey) {
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          access_key: web3formsAccessKey,
          to_email: 'connect@aarogyatraglobalcare.com',
          from_name: payload.name || payload.fullName || 'Aarogyatra Website Inquiry',
          subject: payload.subject || 'New Website Inquiry - Aarogyatra Global Care',
          ...payload,
          leadId,
          submittedFromPage: tracking.pagePath || ''
        })
      });

      const data = await response.json();
      if (data.success) {
        emailSuccess = true;
      } else {
        throw new Error(data.message || 'Failed to submit form via Web3Forms.');
      }
    } catch (err) {
      console.error('Web3Forms submission error:', err);
      lastError = lastError || err;
    }
  }

  if (backendSuccess || sheetSuccess || emailSuccess) {
    return {
      success: true,
      leadId,
      backendSuccess,
      sheetSuccess,
      emailSuccess,
      message: 'Form submitted successfully!'
    };
  }

  throw lastError || new Error('Unable to submit form right now. Please try again or WhatsApp us.');
}
