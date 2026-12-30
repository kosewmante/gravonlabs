import { useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  KeyRound,
  Cloud,
  ArrowRightLeft,
  ShieldCheck,
  FileCheck2,
  Compass,
  Check,
  ArrowRight,
} from 'lucide-react';
import { ContactSection } from '../components/ContactSection';

const CLOUD_PILLARS = [
  {
    id: 'identity-access',
    number: '01',
    icon: <KeyRound size={22} />,
    title: 'Identity & Access Security',
    platform: 'Microsoft Entra',
    summary:
      'Make sure only the right people—and the right apps—can access your business systems, without slowing your team down with clunky logins.',
    tags: ['Zero Trust', 'Passwordless Login', 'Access Control'],
    outcomes: [
      {
        lead: 'Safer, simpler sign-ins',
        text: 'Replace weak passwords with modern, passwordless sign-in and smart access rules that verify who is logging in and from where.',
      },
      {
        lead: 'Automatic starter-to-leaver access',
        text: 'New hires get the tools they need on day one, and leavers lose access immediately—no forgotten accounts left open.',
      },
      {
        lead: 'No permanent "skeleton keys"',
        text: 'Admin access is granted only for the exact time it is needed, cutting the risk of accidental mistakes or hijacked accounts.',
      },
      {
        lead: 'Clean migrations & partner access',
        text: 'Move smoothly off ageing directory systems (or tools like Okta) and safely share access with suppliers, partners, and customers.',
      },
      {
        lead: 'Hidden app gaps closed',
        text: 'Audit and lock down the behind-the-scenes accounts that connect your apps and automated tools.',
      },
    ],
  },
  {
    id: 'cloud-foundations',
    number: '02',
    icon: <Cloud size={22} />,
    title: 'Cloud Foundations & Hybrid Infrastructure',
    platform: 'Microsoft Azure',
    summary:
      'A clean, well-organised Microsoft Azure setup built to grow with your business—connecting your office, cloud, and remote team without runaway bills.',
    tags: ['Azure Architecture', 'Hybrid Cloud', 'Cost Control'],
    outcomes: [
      {
        lead: 'Built right from day one',
        text: 'Modular, well-governed Azure environments built on Microsoft’s proven blueprints—so you never have to tear it down and start again.',
      },
      {
        lead: 'Repeatable, reliable setups',
        text: 'Infrastructure deployed from version-controlled templates rather than manual clicks, reducing human error and speeding up changes.',
      },
      {
        lead: 'Seamless hybrid & remote work',
        text: 'Connect your on-site servers to the cloud securely and give remote or hybrid staff fast, locked-down virtual desktops anywhere.',
      },
      {
        lead: 'Private, tidy networking',
        text: 'Keep internal traffic off the public internet so your offices, cloud apps, and data stay privately connected.',
      },
      {
        lead: 'No surprise cloud bills',
        text: 'We audit what you spend, trim unused capacity, and put automated budget alerts in place so your cloud costs stay predictable.',
      },
    ],
  },
  {
    id: 'cloud-migrations',
    number: '03',
    icon: <ArrowRightLeft size={22} />,
    title: 'Cloud Migrations & Modernisation',
    platform: 'Azure & VMware',
    summary:
      'Move out of ageing data centres and legacy systems into Microsoft Azure—with a clear business case, minimal downtime, and no disruption to daily operations.',
    tags: ['Data Centre Exit', 'VMware to Azure', 'App Modernisation'],
    outcomes: [
      {
        lead: 'Clear costs before you move',
        text: 'We assess what you have today and build a realistic cost comparison so you know what the move will save and what it will take.',
      },
      {
        lead: 'Fast exit from VMware & data centres',
        text: 'Move existing VMware servers straight into Azure without having to rebuild your applications from scratch.',
      },
      {
        lead: 'Smooth server & database moves',
        text: 'Migrate Windows, Linux, SQL, Oracle, and open-source databases into modern, managed Azure services with minimal downtime.',
      },
      {
        lead: 'Modernising older software',
        text: 'Turn slow, hard-to-maintain legacy apps into flexible, cloud-ready services that are cheaper to run and easier to update.',
      },
      {
        lead: 'Mission-critical workloads handled with care',
        text: 'High-availability setups for business-critical systems like SAP where downtime simply is not an option.',
      },
    ],
  },
  {
    id: 'cloud-security',
    number: '04',
    icon: <ShieldCheck size={22} />,
    title: 'Cloud Security & Threat Protection',
    platform: 'Defender & Sentinel',
    summary:
      'Spot threats early, protect your sensitive data, and stop small misconfigurations from becoming front-page breaches.',
    tags: ['Threat Detection', 'Data Protection', 'Network Security'],
    outcomes: [
      {
        lead: 'Continuous security monitoring',
        text: 'Track the health of your servers, databases, and storage in real time—catching weak spots before attackers do.',
      },
      {
        lead: 'Faster threat response',
        text: 'Bring security alerts into one place with automated response steps that contain suspicious activity in minutes, not days.',
      },
      {
        lead: 'Strong perimeter defences',
        text: 'Protect your websites and internal networks with modern cloud firewalls and traffic filtering that block attacks at the door.',
      },
      {
        lead: 'Sensitive data locked down',
        text: 'Encrypt your data with keys you control, classify confidential files automatically, and stop sensitive information leaking out.',
      },
    ],
  },
  {
    id: 'compliance-resilience',
    number: '05',
    icon: <FileCheck2 size={22} />,
    title: 'Compliance, Risk & Resilience',
    platform: 'UK & Regulated Standards',
    summary:
      'Meet strict UK and industry regulations with confidence—and know your business can recover quickly if the worst happens.',
    tags: ['UK Compliance', 'Security Audits', 'Disaster Recovery'],
    outcomes: [
      {
        lead: 'Audit-ready alignment',
        text: 'Align your Microsoft cloud setup with Cyber Essentials / Plus, ISO 27001, GDPR, NCSC principles, and DORA for financial services.',
      },
      {
        lead: 'Guardrails that enforce themselves',
        text: 'Set company-wide rules automatically—like keeping data inside UK regions and blocking accidental public exposure.',
      },
      {
        lead: 'Honest health checks',
        text: 'A thorough review of your existing Azure and Entra setup, delivered as a plain-English, prioritised fix list—not a 100-page scare document.',
      },
      {
        lead: 'Built to bounce back',
        text: 'Automated backups and tested disaster-recovery plans so an outage or incident never brings your business to a halt.',
      },
    ],
  },
  {
    id: 'advisory-rescue',
    number: '06',
    icon: <Compass size={22} />,
    title: 'Cloud Advisory, Cost Control & Rescue',
    platform: 'Fractional & Managed Support',
    summary:
      'Senior cloud and security leadership on tap—without the cost of a full-time hire—plus licence savings, team training, and fixing setups that went off track.',
    tags: ['Fractional Architect', 'Licence Audits', 'Project Rescue'],
    outcomes: [
      {
        lead: 'Senior guidance when you need it',
        text: 'A fractional Cloud & Security Architect to review plans, steer vendors, and keep your technical decisions sound.',
      },
      {
        lead: 'Stop overpaying for Microsoft licences',
        text: 'We review your Microsoft 365 and Entra licences so you only pay for features your team actually uses.',
      },
      {
        lead: 'Practical team upskilling',
        text: 'Tailored, hands-on workshops that help your internal IT and security staff run Azure and Entra with confidence.',
      },
      {
        lead: 'Project rescue & clean-up',
        text: 'Inherited an insecure, messy, or over-budget Azure setup from a previous supplier? We step in, stabilise it, and get it back under control.',
      },
    ],
  },
];

const STANDARDS = [
  'Cyber Essentials & Plus',
  'ISO 27001',
  'NCSC Cloud Security',
  'UK GDPR',
  'DORA (Financial Services)',
  'Microsoft Cloud Adoption Framework',
];

const EASE: [number, number, number, number] = [0.2, 0, 0, 1];

export const CloudServices = () => {
  useEffect(() => {
    const prevTitle = document.title;
    document.title = 'Cloud, Identity & Security Services | GravonLabs';
    return () => {
      document.title = prevTitle;
    };
  }, []);

  return (
    <main>
      {/* Hero */}
      <section className="section section--paper">
        <div className="container">
          <div className="about-hero-grid">
            <div>
              <div className="eyebrow">Cloud &amp; Security</div>
              <h1 style={{ fontSize: 'clamp(2.2rem, 5vw, 3.6rem)', letterSpacing: '-0.03em' }}>
                Microsoft cloud built to stay secure, compliant, and on budget.
              </h1>
              <p className="about-lead">
                Whether you&rsquo;re moving out of an ageing data centre, tightening up who can
                access your systems, or preparing for a UK compliance audit — we design and run
                Microsoft Azure and Entra environments in plain English, without the bloat.
              </p>
              <div className="cloud-hero-actions">
                <a href="#contact" className="btn btn--primary btn--lg">
                  Book a cloud review
                  <ArrowRight size={17} />
                </a>
                <a href="#cloud-pillars" className="btn btn--secondary btn--lg">
                  Explore services
                </a>
              </div>
            </div>

            <aside className="about-panel">
              <p className="quote">
                Good cloud infrastructure should feel{' '}
                <span className="accent">boring and predictable</span> — fast for your team, locked
                down for attackers, and clear on your monthly bill.
              </p>
              <div className="attrib">— Microsoft Azure &amp; Entra Specialists</div>
            </aside>
          </div>
        </div>
      </section>

      {/* Standards strip */}
      <section className="cloud-standards">
        <div className="container cloud-standards-inner">
          <span className="cloud-standards-label mono">Aligned with</span>
          <div className="cloud-standards-list">
            {STANDARDS.map((item) => (
              <span key={item} className="cloud-standard-pill">
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 6 Cloud Pillars */}
      <section id="cloud-pillars" className="section section--alt">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">Six focused pillars</div>
            <h2 className="section-title">Everything you need for a dependable Microsoft cloud</h2>
            <p className="section-intro">
              Engage us for a single focused piece of work—like a health check or licence audit—or
              as your ongoing cloud and security partner.
            </p>
          </div>

          <div className="cloud-grid">
            {CLOUD_PILLARS.map((pillar, idx) => (
              <motion.article
                key={pillar.id}
                id={pillar.id}
                className="cloud-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.45, delay: (idx % 2) * 0.08, ease: EASE }}
              >
                <div className="cloud-card-head">
                  <span className="cap-icon">{pillar.icon}</span>
                  <div className="cloud-card-meta">
                    <span className="mono cloud-card-num">{pillar.number}</span>
                    <span className="cloud-card-platform">{pillar.platform}</span>
                  </div>
                </div>

                <h3 className="cloud-card-title">{pillar.title}</h3>
                <p className="cloud-card-summary">{pillar.summary}</p>

                <ul className="cloud-outcomes">
                  {pillar.outcomes.map((o) => (
                    <li key={o.lead}>
                      <span className="cloud-check" aria-hidden="true">
                        <Check size={12} strokeWidth={3} />
                      </span>
                      <span>
                        <strong>{o.lead}:</strong> {o.text}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="cap-tags">
                  {pillar.tags.map((tag) => (
                    <span key={tag} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <ContactSection />
    </main>
  );
};
