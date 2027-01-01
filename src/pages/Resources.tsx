import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  CalendarPlus,
  CheckCircle2,
  Download,
  ExternalLink,
  FileText,
  Sparkles,
  Youtube,
} from 'lucide-react';
import { SITE_LINKS, submitLead } from '../lib/leads';

const GOOGLE_CALENDAR_URL =
  'https://calendar.google.com/calendar/render?action=TEMPLATE' +
  '&text=' +
  encodeURIComponent('AI Automation for Beginners — Free Live Workshop (GravonLabs)') +
  '&dates=20270221T160000Z/20270221T180000Z' +
  '&details=' +
  encodeURIComponent(
    'Join GravonLabs for a free 2-hour live workshop on AI Automation for Beginners.\n\n' +
      'Joining link (Google Meet): https://meet.google.com/uwg-rrtt-bci\n' +
      'Details: https://gravonlabs.com/workshop'
  ) +
  '&location=' +
  encodeURIComponent('https://meet.google.com/uwg-rrtt-bci');

interface ResourceGuide {
  slug: string;
  badge: string;
  title: string;
  subtitle: string;
  format: string;
  pdfPath: string;
  pdfFilename: string;
  highlights: string[];
}

const GUIDES: ResourceGuide[] = [
  {
    slug: 'openclaw-guide',
    badge: 'YouTube Companion Guide · Free PDF',
    title: 'Build Your Own 24/7 WhatsApp AI Employee for $0',
    subtitle:
      'Every terminal command, Ollama + Qwen 3 setup step, WhatsApp/Telegram pairing step, background daemon command, and invoice test prompt from the OpenClaw build.',
    format: '4-page step-by-step PDF',
    pdfPath: '/guides/GravonLabs_OpenClaw_24_7_AI_Employee_Guide.pdf',
    pdfFilename: 'GravonLabs_OpenClaw_24_7_AI_Employee_Guide.pdf',
    highlights: [
      'Complete 4-level local setup (Ollama, OpenClaw, WhatsApp/Telegram, 24/7 daemon)',
      'Exact copy-paste commands — zero coding experience required',
      '100% private & local: zero monthly API fees and zero cloud data uploads',
      'Includes the live 14-PDF invoice stress-test prompt you can try immediately',
    ],
  },
];

export const Resources = () => {
  const { slug } = useParams<{ slug?: string }>();
  const activeGuide = GUIDES.find((g) => g.slug === slug) || GUIDES[0];

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [unlocked, setUnlocked] = useState(false);

  const [wsSubmitting, setWsSubmitting] = useState(false);
  const [wsJoined, setWsJoined] = useState(false);
  const [wsError, setWsError] = useState('');

  const [waitlistEmail, setWaitlistEmail] = useState('');
  const [waitlistDone, setWaitlistDone] = useState(false);
  const [waitlistError, setWaitlistError] = useState('');

  useEffect(() => {
    const prevTitle = document.title;
    document.title = `${activeGuide.title} — Free Resources | GravonLabs`;
    return () => {
      document.title = prevTitle;
    };
  }, [activeGuide.title]);

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanEmail = email.trim();

    if (!cleanName || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(cleanEmail)) {
      setError('Please enter your first name and a valid email address.');
      return;
    }

    setError('');
    setSubmitting(true);

    const res = await submitLead('lead', {
      name: cleanName,
      email: cleanEmail,
      sourceTag: `resource:${activeGuide.slug}`,
      resourceSlug: activeGuide.slug,
    });

    setSubmitting(false);

    if (!res.ok) {
      setError(res.error || 'Please try again.');
      return;
    }

    setUnlocked(true);
  };

  const handleOneClickWorkshop = async () => {
    setWsError('');
    setWsSubmitting(true);
    const res = await submitLead('workshop', {
      name: name.trim(),
      email: email.trim(),
      sourceTag: `workshop:ai-automation-beginners-feb-2027:from-${activeGuide.slug}`,
    });
    setWsSubmitting(false);
    if (!res.ok) {
      setWsError(res.error || 'Could not reserve your seat right now. Try the workshop page.');
      return;
    }
    setWsJoined(true);
  };

  const handleWaitlist = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanEmail = waitlistEmail.trim();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(cleanEmail)) {
      setWaitlistError('Please enter a valid email address.');
      return;
    }
    setWaitlistError('');
    const res = await submitLead('lead', {
      email: cleanEmail,
      sourceTag: 'waitlist:starter-kits-and-courses',
    });
    if (!res.ok) {
      setWaitlistError(res.error || 'Please try again.');
      return;
    }
    setWaitlistDone(true);
  };

  return (
    <main className="res-page">
      {/* Featured Lead Magnet Hero */}
      <section className="section section--paper res-hero-section">
        <div className="container">
          <div className="res-hero-grid">
            <div className="res-hero-copy">
              <div className="eyebrow">{activeGuide.badge}</div>
              <h1 className="res-title">{activeGuide.title}</h1>
              <p className="res-lead">{activeGuide.subtitle}</p>

              <ul className="res-bullets">
                {activeGuide.highlights.map((item) => (
                  <li key={item}>
                    <CheckCircle2 size={18} className="res-bullet-icon" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="res-meta-strip">
                <span className="tag">
                  <FileText size={13} style={{ marginRight: 6, verticalAlign: '-2px' }} />
                  {activeGuide.format}
                </span>
                <span className="tag">Instant download</span>
                <span className="tag">No spam, unsubscribe anytime</span>
              </div>
            </div>

            <div className="ws-card res-form-card">
              {unlocked ? (
                <div className="ws-done">
                  <span className="ws-done-icon" aria-hidden="true">
                    <CheckCircle2 size={24} />
                  </span>
                  <h3>Your guide is ready, {name.trim()}!</h3>
                  <p>
                    Click below to download your PDF right now. We&rsquo;ll also let you know when
                    new GravonLabs builds, templates, and free workshops drop.
                  </p>
                  <a
                    href={activeGuide.pdfPath}
                    download={activeGuide.pdfFilename}
                    className="btn btn--primary btn--block btn--lg"
                  >
                    <Download size={18} />
                    Download PDF Guide
                  </a>

                  <div className="res-workshop-upsell">
                    <div className="res-workshop-badge">
                      <span className="ws-dot" aria-hidden="true" />
                      Free Live Workshop · Sun 21 Feb, 4pm UK
                    </div>
                    {wsJoined ? (
                      <>
                        <p className="res-workshop-confirmed">
                          You&rsquo;re registered for <strong>AI Automation for Beginners</strong>!
                          Save the date below:
                        </p>
                        <div className="ws-cal-actions">
                          <a
                            href={GOOGLE_CALENDAR_URL}
                            target="_blank"
                            rel="noreferrer"
                            className="btn btn--primary"
                          >
                            <CalendarPlus size={16} />
                            Google Calendar
                          </a>
                          <a
                            href="/workshop-feb-2027.ics"
                            download="gravonlabs-ai-automation-workshop-feb-2027.ics"
                            className="btn btn--secondary"
                          >
                            <Download size={16} />
                            Apple / Outlook (.ics)
                          </a>
                        </div>
                      </>
                    ) : (
                      <>
                        <p className="res-workshop-copy">
                          Want to build your first AI automation live with us? Reserve your free
                          seat in one click using <strong>{email.trim()}</strong>.
                        </p>
                        <button
                          type="button"
                          className="btn btn--secondary btn--block"
                          onClick={handleOneClickWorkshop}
                          disabled={wsSubmitting}
                        >
                          {wsSubmitting ? 'Reserving your seat...' : 'Also reserve my free workshop seat'}
                          <ArrowRight size={16} />
                        </button>
                        {wsError && <p className="ws-fine is-error">{wsError}</p>}
                        <Link to="/workshop" className="link-arrow" style={{ fontSize: '0.86rem' }}>
                          View full workshop details
                          <ArrowRight size={14} />
                        </Link>
                      </>
                    )}
                  </div>
                </div>
              ) : (
                <>
                  <h2>Get the free PDF guide</h2>
                  <p className="res-card-sub">
                    Drop your name and email below to unlock instant download access.
                  </p>
                  <form className="ws-form" onSubmit={handleUnlock} noValidate>
                    <div className="ws-field">
                      <label htmlFor="res-name">First name</label>
                      <input
                        id="res-name"
                        name="name"
                        type="text"
                        autoComplete="given-name"
                        placeholder="Kwadwo"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                      />
                    </div>
                    <div className="ws-field">
                      <label htmlFor="res-email">Email</label>
                      <input
                        id="res-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="you@company.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                    </div>
                    <button
                      type="submit"
                      className="btn btn--primary btn--block btn--lg"
                      disabled={submitting}
                    >
                      {submitting ? 'Unlocking guide...' : 'Unlock free PDF guide'}
                      <ArrowRight size={18} />
                    </button>
                    <p className={`ws-fine ${error ? 'is-error' : ''}`}>
                      {error || '100% free. Instant PDF download on the next screen.'}
                    </p>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Cross-Channel Ecosystem Cards (YouTube + Workshop + Starter Kits Waitlist) */}
      <section className="section section--alt">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">Learn &amp; build with GravonLabs</div>
            <h2 className="section-title">Go further with live builds, courses &amp; kits</h2>
          </div>

          <div className="res-cards-grid">
            <div className="cap-card">
              <span className="cap-icon">
                <Youtube size={22} />
              </span>
              <h3 className="cap-title">Watch builds on YouTube</h3>
              <p className="cap-desc">
                Step-by-step video walkthroughs of local AI employees, workflow automations, and
                production-grade agent setups — launching on <strong>@gravonlabs</strong>.
              </p>
              <div className="cap-link">
                <a
                  href={SITE_LINKS.youtube}
                  target="_blank"
                  rel="noreferrer"
                  className="link-arrow"
                >
                  Subscribe to @gravonlabs
                  <ExternalLink size={15} />
                </a>
              </div>
            </div>

            <div className="cap-card">
              <span className="cap-icon">
                <BookOpen size={22} />
              </span>
              <h3 className="cap-title">Free Live Beginner Workshop</h3>
              <p className="cap-desc">
                Build your first real AI automation live with us in 2 hours — plain English, zero
                coding experience needed, and a take-home PDF guide.
              </p>
              <div className="cap-link">
                <Link to="/workshop" className="link-arrow">
                  Reserve your free seat
                  <ArrowRight size={15} />
                </Link>
              </div>
            </div>

            <div className="cap-card">
              <span className="cap-icon">
                <Sparkles size={22} />
              </span>
              <h3 className="cap-title">Starter Kits &amp; Paid Courses</h3>
              <p className="cap-desc">
                Ready-to-run AI agent blueprints, prompt packs, and hands-on cohorts are on the
                way. Join the early-access list for launch pricing.
              </p>
              {waitlistDone ? (
                <p className="ws-fine" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>
                  You&rsquo;re on the early-access list!
                </p>
              ) : (
                <form className="res-inline-form" onSubmit={handleWaitlist} noValidate>
                  <input
                    id="waitlist-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@company.com"
                    value={waitlistEmail}
                    onChange={(e) => setWaitlistEmail(e.target.value)}
                    aria-label="Email for Starter Kits and Courses waitlist"
                    required
                  />
                  <button type="submit" className="btn btn--primary">
                    Join list
                  </button>
                </form>
              )}
              {waitlistError && <p className="ws-fine is-error">{waitlistError}</p>}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
