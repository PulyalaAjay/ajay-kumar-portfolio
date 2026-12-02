import { useRef, useState } from 'react';
import { AlertCircle, Check, CheckCircle2, Copy, Mail, MapPin, Phone, Send } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { PORTFOLIO_CONFIG } from '../config/portfolioConfig';
import { PERSONAL_INFO } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import './Contact.css';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validateField(name, value) {
  const trimmed = value.trim();
  if (name === 'name') {
    if (!trimmed) return 'Please enter your full name.';
    if (trimmed.length < 2) return 'Full name must be at least 2 characters.';
    return '';
  }
  if (name === 'email') {
    if (!trimmed) return 'Please enter your email address.';
    if (!EMAIL_PATTERN.test(trimmed)) return 'Enter an email address in the format name@example.com.';
    return '';
  }
  if (name === 'message') {
    if (!trimmed) return 'Please enter your message.';
    if (trimmed.length < 10) return 'Message should be at least 10 characters.';
    return '';
  }
  return '';
}

export function Contact() {
  const revealRef = useReveal();
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const messageRef = useRef(null);

  const [values, setValues] = useState({ name: '', email: '', message: '', _gotcha: '' });
  const [touched, setTouched] = useState({ name: false, email: false, message: false });
  const [errors, setErrors] = useState({ name: '', email: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState({ type: '', text: '' });
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (submitStatus.text) setSubmitStatus({ type: '', text: '' });

    // Clear or re-validate on input only if the field already showed an error
    if (touched[name] && errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    if (!(name in touched)) return;
    if (value.length > 0 || touched[name]) {
      setTouched((prev) => ({ ...prev, [name]: true }));
      setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard API unavailable; ignore gracefully
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const nextErrors = {
      name: validateField('name', values.name),
      email: validateField('email', values.email),
      message: validateField('message', values.message),
    };

    setTouched({ name: true, email: true, message: true });
    setErrors(nextErrors);

    if (nextErrors.name || nextErrors.email || nextErrors.message) {
      if (nextErrors.name) nameRef.current?.focus();
      else if (nextErrors.email) emailRef.current?.focus();
      else if (nextErrors.message) messageRef.current?.focus();
      return;
    }

    setSubmitting(true);
    setSubmitStatus({ type: '', text: '' });

    try {
      const response = await fetch(PORTFOLIO_CONFIG.contactEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          message: values.message.trim(),
          _gotcha: values._gotcha,
        }),
      });

      let payload = null;
      const contentType = response.headers.get('content-type') || '';
      if (contentType.includes('application/json')) {
        payload = await response.json();
      }

      if (!response.ok) {
        const msg =
          payload?.error ||
          payload?.errors?.map((item) => item.message).join(', ') ||
          `Unable to send message (status ${response.status}). Please email ${PERSONAL_INFO.email} directly.`;
        setSubmitStatus({ type: 'error', text: msg });
        return;
      }

      setSubmitStatus({
        type: 'success',
        text: 'Thank you! Your message has been sent successfully. I will get back to you soon.',
      });
      setValues({ name: '', email: '', message: '', _gotcha: '' });
      setTouched({ name: false, email: false, message: false });
      setErrors({ name: '', email: '', message: '' });
    } catch {
      setSubmitStatus({
        type: 'error',
        text: `Network error while sending your message. Please email ${PERSONAL_INFO.email} directly.`,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container reveal" ref={revealRef}>
        <header className="section__header">
          <span className="section__eyebrow">Contact</span>
          <h2 className="section__title">Get In Touch</h2>
          <p className="section__subtitle">
            Open to full-stack, Python, and React.js developer opportunities. Reach out via the form or connect directly below.
          </p>
        </header>

        <div className="contact__grid">
          <div className="contact__info-card">
            <h3 className="contact__card-title">Direct Contact Details</h3>
            <p className="contact__card-intro">
              Based in {PERSONAL_INFO.location}. Feel free to call, send an email, or connect on LinkedIn and GitHub.
            </p>

            <ul className="contact__list">
              <li className="contact__item">
                <span className="contact__icon" aria-hidden="true">
                  <Phone size={18} />
                </span>
                <div className="contact__item-body">
                  <span className="contact__item-label">Phone</span>
                  <a href={`tel:${PERSONAL_INFO.phone}`} className="contact__item-value">
                    {PERSONAL_INFO.phone}
                  </a>
                </div>
              </li>

              <li className="contact__item">
                <span className="contact__icon" aria-hidden="true">
                  <Mail size={18} />
                </span>
                <div className="contact__item-body">
                  <span className="contact__item-label">Email</span>
                  <div className="contact__email-row">
                    <a href={`mailto:${PERSONAL_INFO.email}`} className="contact__item-value">
                      {PERSONAL_INFO.email}
                    </a>
                    <button
                      type="button"
                      className="contact__copy-btn"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                    >
                      {copiedEmail ? (
                        <>
                          <Check size={14} aria-hidden="true" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy size={14} aria-hidden="true" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </li>

              <li className="contact__item">
                <span className="contact__icon" aria-hidden="true">
                  <MapPin size={18} />
                </span>
                <div className="contact__item-body">
                  <span className="contact__item-label">Location</span>
                  <span className="contact__item-value">{PERSONAL_INFO.location}</span>
                </div>
              </li>
            </ul>

            <div className="contact__socials">
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--secondary contact__social-btn"
              >
                <FaLinkedinIn size={16} className="contact__brand-icon contact__brand-icon--linkedin" aria-hidden="true" />
                LinkedIn
              </a>
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--secondary contact__social-btn"
              >
                <FaGithub size={16} className="contact__brand-icon contact__brand-icon--github" aria-hidden="true" />
                GitHub
              </a>
            </div>
          </div>

          <form
            className="contact__form"
            onSubmit={handleSubmit}
            noValidate
            aria-labelledby="contact-form-heading"
          >
            <h3 id="contact-form-heading" className="contact__card-title">
              Send a Message
            </h3>

            {/* Accessible honeypot field */}
            <div className="visually-hidden" aria-hidden="true">
              <label htmlFor="contact-company">Leave this field blank</label>
              <input
                id="contact-company"
                name="_gotcha"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={values._gotcha}
                onChange={handleChange}
              />
            </div>

            <div className="form-field">
              <label htmlFor="contact-name" className="form-field__label">
                Full Name <span className="form-field__req" aria-hidden="true">*</span>
              </label>
              <input
                ref={nameRef}
                id="contact-name"
                name="name"
                type="text"
                required
                autoComplete="name"
                enterKeyHint="next"
                value={values.name}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'contact-name-error' : undefined}
                className={`form-field__input ${errors.name ? 'form-field__input--error' : ''}`}
                placeholder="Your full name"
              />
              {errors.name ? (
                <p id="contact-name-error" className="form-field__error">
                  <AlertCircle size={14} aria-hidden="true" />
                  <span>{errors.name}</span>
                </p>
              ) : null}
            </div>

            <div className="form-field">
              <label htmlFor="contact-email" className="form-field__label">
                Email Address <span className="form-field__req" aria-hidden="true">*</span>
              </label>
              <span id="contact-email-hint" className="form-field__hint">
                Format: name@example.com
              </span>
              <input
                ref={emailRef}
                id="contact-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck={false}
                enterKeyHint="next"
                value={values.email}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={
                  errors.email ? 'contact-email-hint contact-email-error' : 'contact-email-hint'
                }
                className={`form-field__input ${errors.email ? 'form-field__input--error' : ''}`}
                placeholder="you@example.com"
              />
              {errors.email ? (
                <p id="contact-email-error" className="form-field__error">
                  <AlertCircle size={14} aria-hidden="true" />
                  <span>{errors.email}</span>
                </p>
              ) : null}
            </div>

            <div className="form-field">
              <label htmlFor="contact-message" className="form-field__label">
                Message <span className="form-field__req" aria-hidden="true">*</span>
              </label>
              <textarea
                ref={messageRef}
                id="contact-message"
                name="message"
                rows={4}
                required
                enterKeyHint="send"
                value={values.message}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'contact-message-error' : undefined}
                className={`form-field__input form-field__textarea ${
                  errors.message ? 'form-field__input--error' : ''
                }`}
                placeholder="Tell me about the role, project, or question..."
              />
              {errors.message ? (
                <p id="contact-message-error" className="form-field__error">
                  <AlertCircle size={14} aria-hidden="true" />
                  <span>{errors.message}</span>
                </p>
              ) : null}
            </div>

            <div className="contact__submit-row">
              <button type="submit" className="btn btn--primary contact__submit-btn" disabled={submitting}>
                <Send size={16} aria-hidden="true" />
                {submitting ? 'Sending...' : 'Send Message'}
              </button>
            </div>

            {submitStatus.text ? (
              <div
                role="status"
                aria-live="polite"
                className={`contact__status contact__status--${submitStatus.type}`}
              >
                {submitStatus.type === 'success' ? (
                  <CheckCircle2 size={18} aria-hidden="true" />
                ) : (
                  <AlertCircle size={18} aria-hidden="true" />
                )}
                <div className="contact__status-body">
                  <span>{submitStatus.text}</span>
                  {submitStatus.type === 'error' ? (
                    <a href={`mailto:${PERSONAL_INFO.email}`} className="contact__status-link">
                      Open email client ({PERSONAL_INFO.email})
                    </a>
                  ) : null}
                </div>
              </div>
            ) : null}
          </form>
        </div>
      </div>
    </section>
  );
}
