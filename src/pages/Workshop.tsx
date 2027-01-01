import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CalendarPlus, CheckCircle2, Download } from 'lucide-react';
import { SITE_LINKS, submitLead } from '../lib/leads';

const CONTACT_EMAIL = SITE_LINKS.email;

const GOOGLE_CALENDAR_URL =
  'https://calendar.google.com/calendar/render?action=TEMPLATE' +
  '&text=' +
  encodeURIComponent('AI Automation for Beginners — Free Live Workshop (GravonLabs)') +
  '&dates=20270221T160000Z/20270221T180000Z' +
  '&details=' +
  encodeURIComponent(
    'Join GravonLabs for a free 2-hour live workshop on AI Automation for Beginners.\n\n' +
      'What we will cover:\n' +
      '- What AI automation is (in plain English)\n' +
      '- Finding repetitive tasks worth automating\n' +
      '- Live build of your first automation using Claude and Antigravity\n' +
      '- Q&A + your step-by-step PDF guide\n\n' +
      'Joining link: Sent by email from info@gravonlabs.com ahead of the session.\n' +
      'Details: https://gravonlabs.com/workshop'
  ) +
  '&location=' +
  encodeURIComponent('Online (joining link sent by email)');

const ICS_CALENDAR_PATH = '/workshop-feb-2027.ics';

const LEARN_ITEMS = [
  {
    title: 'What AI automation is',
    body: 'And what it isn’t, explained in plain English.',
  },
  {
    title: 'Where to start',
    body: 'How to spot the repetitive tasks in your own work that are worth automating.',
  },
  {
    title: 'How to build one',
    body: 'We build a simple automation live, step by step, using Claude and Antigravity.',
  },
  {
    title: 'How to keep going',
    body: 'You leave with a step-by-step PDF guide so you can repeat it on your own.',
  },
];

const SCHEDULE = [
  { time: '4:00pm', label: 'Welcome, and what AI automation really is' },
  { time: '4:20pm', label: 'Finding what to automate in your own work' },
  { time: '4:45pm', label: 'Live build: your first automation' },
  { time: '5:30pm', label: 'Questions and answers' },
  { time: '6:00pm', label: 'Close, with your PDF guide' },
];

const FOR_YOU = [
  'You’re new to AI and want a clear starting point',
  'You do repetitive tasks at work and want your time back',
  'You run a small business or lead a team',
  'You’re curious and want to try it hands-on',
];

const FAQS = [
  {
    q: 'Is it really free?',
    a: 'Yes. There’s no card to enter and nothing to pay.',
  },
  {
    q: 'Do I need to know how to code?',
    a: 'No. No coding experience is needed. We start from the very beginning.',
  },
  {
    q: 'Where does it happen?',
    a: 'Online and live. We’ll email your joining link when you register.',
  },
  {
    q: 'Will there be a recording?',
    a: 'Yes. Everyone who registers gets the recording.',
  },
  {
    q: 'What do I need to bring?',
    a: 'A laptop and an account for Claude and Antigravity. We’ll walk you through setting them up.',
  },
];

function RegistrationForm({ idPrefix }: { idPrefix: string }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedName, setSubmittedName] = useState('');
  const [submitMode, setSubmitMode] = useState<'endpoint' | 'fallback'>('endpoint');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanEmail = email.trim();

    if (!cleanName || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(cleanEmail)) {
      setError('Please add your first name and a valid email address.');
      return;
    }

    setError('');
    setSubmitting(true);

    const res = await submitLead('workshop', {
      name: cleanName,
      email: cleanEmail,
      role: role || undefined,
      sourceTag: 'workshop:ai-automation-beginners-feb-2027',
    });

    setSubmitting(false);

    if (!res.ok) {
      setError(res.error || 'Could not save your seat right now. Please try again.');
      return;
    }

    if (res.mode === 'fallback') {
      const subject = encodeURIComponent(
        'Workshop Registration — AI Automation for Beginners (21 Feb 2027)'
      );
      const body = encodeURIComponent(
        `Workshop: AI Automation for Beginners (Sunday 21 February 2027, 4pm–6pm UK time)\n` +
          `First name: ${cleanName}\n` +
          `Email: ${cleanEmail}\n` +
          (role ? `Role: ${role}\n` : '') +
          `\nPlease reserve my free seat and send the joining link.`
      );
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    }

    setSubmitMode(res.mode);
    setSubmittedName(cleanName);
  };

  if (submittedName) {
    return (
      <div className="ws-done">
        <span className="ws-done-icon" aria-hidden="true">
          <CheckCircle2 size={24} />
        </span>
        <h3>{submitMode === 'endpoint' ? `You’re registered, ${submittedName}!` : `Almost done, ${submittedName}!`}</h3>
        <p>
          {submitMode === 'endpoint' ? (
            <>
              Your free seat is reserved. Check your inbox for your confirmation and joining
              details ahead of the workshop.
            </>
          ) : (
            <>
              We&rsquo;ve opened a registration email to <strong>{CONTACT_EMAIL}</strong> in your
              mail app. Hit send and we&rsquo;ll reply with your joining link and reminder.
            </>
          )}
        </p>
        <div className="ws-cal-box">
          <div className="ws-cal-label">Save the date (Sun 21 Feb 2027, 4pm–6pm UK)</div>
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
              href={ICS_CALENDAR_PATH}
              download="gravonlabs-ai-automation-workshop-feb-2027.ics"
              className="btn btn--secondary"
            >
              <Download size={16} />
              Apple / Outlook (.ics)
            </a>
          </div>
        </div>

        <button
          type="button"
          className="btn btn--ghost ws-done-reset"
          onClick={() => {
            setSubmittedName('');
            setName('');
            setEmail('');
            setRole('');
          }}
        >
          Register someone else
        </button>
      </div>
    );
  }

  return (
    <form className="ws-form" onSubmit={handleSubmit} noValidate>
      <div className="ws-field">
        <label htmlFor={`${idPrefix}-name`}>First name</label>
        <input
          id={`${idPrefix}-name`}
          name="name"
          type="text"
          autoComplete="given-name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </div>

      <div className="ws-field">
        <label htmlFor={`${idPrefix}-email`}>Email</label>
        <input
          id={`${idPrefix}-email`}
          name="email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </div>

      <div className="ws-field">
        <label htmlFor={`${idPrefix}-role`}>What best describes you? (optional)</label>
        <select
          id={`${idPrefix}-role`}
          name="role"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="">Choose one</option>
          <option value="Business owner">Business owner</option>
          <option value="Working professional">Working professional</option>
          <option value="Student">Student</option>
          <option value="Just curious">Just curious</option>
        </select>
      </div>

      <button className="btn btn--primary btn--block btn--lg" type="submit" disabled={submitting}>
        {submitting ? 'Saving your seat...' : 'Save my free seat'}
      </button>

      <p className={`ws-fine ${error ? 'is-error' : ''}`}>
        {error || 'Free. No card. Takes 20 seconds.'}
      </p>
    </form>
  );
}

export const Workshop = () => {
  useEffect(() => {
    const prevTitle = document.title;
    document.title = 'AI Automation for Beginners: Free Live Workshop | GravonLabs';
    return () => {
      document.title = prevTitle;
    };
  }, []);

  return (
    <main className="ws-page" id="top">
      {/* Hero */}
      <section className="section section--paper ws-hero-section">
        <div className="container">
          <div className="ws-hero">
            <div>
              <div className="ws-when">
                <span className="ws-dot" aria-hidden="true" />
                Free live workshop, Sunday 21 February 2027, 4pm to 6pm UK time, online
              </div>
              <h1 className="ws-h1">
                Automate the boring work with AI. No experience needed.
              </h1>
              <p className="ws-sub">
                Join our free 2-hour live workshop and learn how AI automation works, where it
                saves you time, and how to build your first one. No jargon and no coding experience
                needed.
              </p>

              <div
                className="ws-flow"
                aria-label="Example automation: email arrives, AI reads it, reply is drafted"
              >
                <div className="ws-node">
                  <b>Trigger</b>
                  Customer email arrives
                </div>
                <span className="ws-join" aria-hidden="true" />
                <div className="ws-node ws-node--ai">
                  <b>AI step</b>
                  Reads it and picks out what&rsquo;s needed
                </div>
                <span className="ws-join" aria-hidden="true" />
                <div className="ws-node">
                  <b>Result</b>
                  Reply drafted for you to send
                </div>
              </div>
              <p className="ws-cap">
                An example of the kind of automation you&rsquo;ll learn to build.
              </p>
            </div>

            <div className="ws-card" id="register">
              <h2>Reserve your free seat</h2>
              <p className="ws-card-meta">
                AI Automation for Beginners, Sun 21 Feb, 4pm to 6pm UK time
              </p>
              <RegistrationForm idPrefix="hero" />
            </div>
          </div>
        </div>
      </section>

      {/* What you'll learn */}
      <section id="learn" className="section section--paper ws-section">
        <div className="container">
          <h2 className="ws-h2">What you&rsquo;ll learn in two hours</h2>
          <div className="ws-learn">
            {LEARN_ITEMS.map((item) => (
              <div key={item.title} className="ws-learn-item">
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Schedule */}
      <section id="schedule" className="section section--alt ws-section">
        <div className="container">
          <h2 className="ws-h2">How the two hours run</h2>
          <div className="ws-sched">
            {SCHEDULE.map((row) => (
              <div key={row.time} className="ws-sched-row">
                <time>{row.time}</time>
                <span>{row.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who it's for */}
      <section className="section section--paper ws-section">
        <div className="container">
          <div className="ws-two">
            <div>
              <h3>This is for you if</h3>
              <ul>
                {FOR_YOU.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3>Probably not for you if</h3>
              <ul>
                <li>
                  You already build automations every day. This session covers the foundations.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Host */}
      <section id="host" className="section section--alt ws-section">
        <div className="container">
          <h2 className="ws-h2">Your host</h2>
          <div className="ws-host">
            <picture className="ws-host-photo">
              <source srcSet="/images/team/kwadwo.webp" type="image/webp" />
              <img
                src="/images/team/kwadwo.jpg"
                alt="Kwadwo Mante, founder of GravonLabs"
                width={400}
                height={400}
                loading="lazy"
                decoding="async"
              />
            </picture>
            <div>
              <h3>Kwadwo</h3>
              <p>
                Data specialist and founder of GravonLabs. Has built data and risk systems at banks
                including Santander, Barclays and Ulster Bank, and now teaches teams how to put AI
                to work.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="section section--paper ws-section">
        <div className="container">
          <h2 className="ws-h2">Questions</h2>
          <div className="ws-faq">
            {FAQS.map((item) => (
              <details key={item.q}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section ws-final">
        <div className="container">
          <div className="ws-final-grid">
            <div>
              <h2 className="ws-h2">Sunday 21 February, 4pm to 6pm UK time. Free.</h2>
              <p className="ws-final-copy">
                Save your seat and we&rsquo;ll send the joining link and a reminder.
              </p>
            </div>
            <div className="ws-card">
              <RegistrationForm idPrefix="final" />
            </div>
          </div>
        </div>
      </section>

      {/* Team build callout */}
      <div className="ws-build">
        <div className="container ws-build-inner">
          <p>Want automations built for your team instead?</p>
          <Link to="/#contact" className="btn btn--primary">
            Book a call
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>

      {/* Mobile sticky CTA */}
      <div className="ws-sticky">
        <a className="btn btn--primary btn--block" href="#register">
          Reserve my free seat
        </a>
      </div>
    </main>
  );
};
