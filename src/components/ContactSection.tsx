import { useState } from 'react';
import { Mail, ArrowRight, CheckCircle2, Calendar } from 'lucide-react';
import { SITE_LINKS, submitLead } from '../lib/leads';

const CONTACT_EMAIL = SITE_LINKS.email;

export const ContactSection = () => {
  const [formData, setFormData] = useState({ firstName: '', lastName: '', email: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMode, setSubmitMode] = useState<'endpoint' | 'fallback' | null>(null);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);

    const fullName = `${formData.firstName} ${formData.lastName}`.trim();
    const res = await submitLead('contact', {
      name: fullName,
      email: formData.email.trim(),
      sourceTag: 'website:contact-form',
      subject: formData.subject || 'Project enquiry — GravonLabs',
      message: formData.message,
    });

    setIsSubmitting(false);

    if (!res.ok) {
      setError(res.error || 'Please try again.');
      return;
    }

    if (res.mode === 'fallback') {
      const subject = encodeURIComponent(formData.subject || 'Project enquiry — GravonLabs');
      const body = encodeURIComponent(
        `Name: ${fullName}\nEmail: ${formData.email}\n\n${formData.message}`
      );
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    }

    setSubmitMode(res.mode);
  };

  return (
    <section id="contact" className="section section--ink">
      <div className="container">
        <div className="contact-inner">
          <div className="contact-copy">
            <div className="eyebrow">Get in touch</div>
            <h2 className="contact-title">Let&rsquo;s build or automate what matters most.</h2>
            <p>
              Tell us which workflow, app, product demo, or team training challenge you&rsquo;re
              looking at. We&rsquo;ll give you an honest view of what&rsquo;s worth automating —
              and how we&rsquo;d approach it.
            </p>
            {SITE_LINKS.bookingUrl && (
              <div style={{ marginTop: '1.5rem' }}>
                <a
                  href={SITE_LINKS.bookingUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn--primary btn--lg"
                >
                  <Calendar size={18} />
                  Pick a time on our calendar
                </a>
              </div>
            )}
            <div className="contact-direct">
              <a href={`mailto:${CONTACT_EMAIL}`}>
                <Mail size={18} />
                <span className="mono">{CONTACT_EMAIL}</span>
              </a>
              <span className="hero-note" style={{ margin: 0 }}>Typically replies within one business day</span>
            </div>
          </div>

          <div className="contact-card">
            {submitMode ? (
              <div className="contact-ok">
                <span className="contact-ok-badge"><CheckCircle2 size={30} /></span>
                <h3>{submitMode === 'endpoint' ? 'Message received!' : 'Your email is ready to send'}</h3>
                <p>
                  {submitMode === 'endpoint' ? (
                    <>
                      Thanks for reaching out. We&rsquo;ve received your note and will reply within
                      one business day.
                    </>
                  ) : (
                    <>
                      We&rsquo;ve opened a draft to <strong>{CONTACT_EMAIL}</strong> in your mail app.
                      Hit send and we&rsquo;ll get back to you within one business day.
                    </>
                  )}
                </p>
                <button
                  className="btn btn--secondary"
                  onClick={() => {
                    setSubmitMode(null);
                    setFormData({ firstName: '', lastName: '', email: '', subject: '', message: '' });
                  }}
                >
                  Write another
                </button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="firstName">First name</label>
                    <input id="firstName" name="firstName" value={formData.firstName} onChange={handleChange} placeholder="Jordan" />
                  </div>
                  <div className="form-group">
                    <label htmlFor="lastName">Last name</label>
                    <input id="lastName" name="lastName" value={formData.lastName} onChange={handleChange} placeholder="Okafor" />
                  </div>
                </div>
                <div className="form-group">
                  <label htmlFor="email">Work email <span className="required">*</span></label>
                  <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} placeholder="you@company.com" required />
                </div>
                <div className="form-group">
                  <label htmlFor="subject">Subject</label>
                  <input id="subject" name="subject" value={formData.subject} onChange={handleChange} placeholder="e.g. AI Agents, Product Demo, or Team Training" />
                </div>
                <div className="form-group">
                  <label htmlFor="message">What are you trying to solve? <span className="required">*</span></label>
                  <textarea id="message" name="message" value={formData.message} onChange={handleChange} placeholder="A couple of sentences is plenty to start." required />
                </div>
                {error && <p className="ws-fine is-error" style={{ marginBottom: '0.5rem' }}>{error}</p>}
                <button type="submit" className="btn btn--primary btn--block btn--lg" disabled={isSubmitting}>
                  {isSubmitting ? 'Sending...' : 'Send message'}
                  <ArrowRight size={18} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
