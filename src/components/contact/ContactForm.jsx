import { useState } from 'react';
import { FiSend } from 'react-icons/fi';

// ✅ STEP: Paste your Google Apps Script Web App URL here after deploying GAS
const GAS_URL = 'https://script.google.com/macros/s/AKfycbxoyDkEDpX6J5fmzFRzZFKPb8bbgSH6RKHET63tpTY6anZWjISpfoQgxqCIMaGS9vmawA/exec';

const initialState = { name: '', phone: '', email: '', message: '' };

export default function ContactForm() {
  const [form, setForm]       = useState(initialState);
  const [error, setError]     = useState('');
  const [status, setStatus]   = useState('idle'); // idle | sending | success | error

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.message) {
      setError('Please fill in your name, email, and message.');
      return;
    }

    setError('');
    setStatus('sending');

    try {
      // Google Apps Script requires no-cors mode for web app fetch calls
      await fetch(GAS_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name:    form.name,
          phone:   form.phone,
          email:   form.email,
          message: form.message,
        }),
      });

      // no-cors means we can't read the response, but if no error thrown it worked
      setStatus('success');
      setForm(initialState);
    } catch (err) {
      console.error('Form submission error:', err);
      setStatus('error');
    }
  };

  // ── Success screen ───────────────────────────────────────────────────────────
  if (status === 'success') {
    return (
      <div className="flex flex-col items-start gap-4 py-6">
        <div className="text-ci-red text-4xl">✓</div>
        <h3 className="font-mono text-lg uppercase tracking-wide text-ci-concrete">
          Message Sent!
        </h3>
        <p className="text-ci-graphite text-sm leading-relaxed">
          Thank you for reaching out. Our team will get back to you shortly.
        </p>
        <button
          onClick={() => setStatus('idle')}
          className="font-mono text-xs uppercase tracking-wider text-ci-graphite underline underline-offset-4"
        >
          Send another message
        </button>
      </div>
    );
  }

  // ── Form ─────────────────────────────────────────────────────────────────────
  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div className="grid sm:grid-cols-2 gap-5">
        <Field label="Full Name" name="name"  value={form.name}  onChange={handleChange} required />
        <Field label="Phone"     name="phone" value={form.phone} onChange={handleChange} type="tel" />
      </div>

      <Field label="Email" name="email" value={form.email} onChange={handleChange} type="email" required />

      <div className="flex flex-col gap-2">
        <label htmlFor="message" className="font-mono text-xs uppercase tracking-wider text-ci-graphite">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          value={form.message}
          onChange={handleChange}
          required
          className="bg-ci-steel border border-ci-line focus:border-ci-red px-4 py-3 text-ci-concrete outline-none transition-colors"
        />
      </div>

      {error && <p className="text-ci-red text-sm">{error}</p>}

      {status === 'error' && (
        <p className="text-ci-red text-sm">
          Something went wrong. Please try again or contact us directly.
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'sending'}
        className="self-start inline-flex items-center gap-2 bg-ci-red hover:bg-ci-red-dark text-white font-mono text-sm uppercase tracking-wide px-7 py-3.5 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {status === 'sending' ? 'Sending…' : 'Send Message'} <FiSend />
      </button>
    </form>
  );
}

function Field({ label, name, value, onChange, type = 'text', required = false }) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={name} className="font-mono text-xs uppercase tracking-wider text-ci-graphite">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        required={required}
        className="bg-ci-steel border border-ci-line focus:border-ci-red px-4 py-3 text-ci-concrete outline-none transition-colors"
      />
    </div>
  );
}
