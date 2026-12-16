/**
 * Frontend validation and Backend API integration boundary.
 *
 * If VITE_FORM_API_URL is configured (e.g. https://api.college-domain.ac.in/forms),
 * submissions are POSTed as JSON to `${API_BASE_URL}/${endpoint}`.
 * When no backend is configured, this module returns `mode: 'frontend-validated'`
 * so the UI transparently informs the visitor instead of faking server delivery.
 */
const API_BASE_URL = import.meta.env?.VITE_FORM_API_URL || '';

export function validateContactForm(values) {
  const errors = {};
  const name = (values.name || '').trim();
  const phone = (values.phone || '').trim();
  const email = (values.email || '').trim();
  const subject = (values.subject || '').trim();
  const message = (values.message || '').trim();

  if (name.length < 2) {
    errors.name = 'Please enter your full name (minimum 2 characters).';
  }
  if (!/^[6-9]\d{9}$/.test(phone)) {
    errors.phone = 'Please enter a valid 10-digit Indian mobile number.';
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (subject.length < 3) {
    errors.subject = 'Please provide a clear subject for your inquiry.';
  }
  if (message.length < 10) {
    errors.message = 'Please enter a message of at least 10 characters.';
  }

  return errors;
}

export function validateEnquiryForm(values) {
  const errors = {};
  const studentName = (values.studentName || '').trim();
  const guardianName = (values.guardianName || '').trim();
  const phone = (values.phone || '').trim();
  const email = (values.email || '').trim();
  const program = (values.program || '').trim();
  const qualification = (values.qualification || '').trim();

  if (studentName.length < 2) {
    errors.studentName = "Please enter the applicant's full name.";
  }
  if (guardianName.length < 2) {
    errors.guardianName = "Please enter parent / guardian's name.";
  }
  if (!/^[6-9]\d{9}$/.test(phone)) {
    errors.phone = 'Please enter a valid 10-digit Indian mobile number.';
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!program) {
    errors.program = 'Please select a programme preference.';
  }
  if (qualification.length < 2) {
    errors.qualification = 'Please specify your last passed qualification (e.g., 10+2 Science).';
  }

  return errors;
}

export async function submitForm(endpoint, payload) {
  // Honeypot anti-spam check
  if (payload.website) {
    return { ok: false, mode: 'blocked', message: 'Submission rejected by spam filter.' };
  }

  if (!API_BASE_URL) {
    return {
      ok: true,
      mode: 'frontend-only',
      referenceId: `REF-${Date.now().toString().slice(-6)}`,
      submittedAt: new Date().toLocaleString('en-IN'),
      message:
        'Form details passed client-side validation. No backend API endpoint (VITE_FORM_API_URL) is currently configured to transmit or store submissions on a server.',
    };
  }

  try {
    const response = await fetch(`${API_BASE_URL.replace(/\/$/, '')}/${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      return {
        ok: false,
        mode: 'backend-error',
        message: `Server returned status ${response.status}. Please contact the college office directly.`,
      };
    }

    const data = await response.json().catch(() => ({}));
    return {
      ok: true,
      mode: 'backend-submitted',
      referenceId: data.referenceId || `REF-${Date.now().toString().slice(-6)}`,
      submittedAt: new Date().toLocaleString('en-IN'),
      message: data.message || 'Your submission has been recorded by the college office.',
    };
  } catch {
    return {
      ok: false,
      mode: 'network-error',
      message: 'Could not reach the configured backend service. Please try again later.',
    };
  }
}
