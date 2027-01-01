import { useState, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  Building2,
  Calendar,
  CheckCircle2,
  Clapperboard,
  ExternalLink,
  Radio,
  ShieldAlert,
  Smartphone,
  Sparkles,
  UtensilsCrossed,
} from 'lucide-react';
import { SITE_LINKS } from '../lib/leads';

type Category = 'all' | 'apps' | 'ai';
type Theme = 'emerald' | 'amber' | 'indigo' | 'sky' | 'teal' | 'rose';
type Span = 'featured' | 'narrow' | 'half';

interface ProjectAction {
  label: string;
  href: string;
  primary?: boolean;
  icon?: 'external' | 'play' | 'calendar' | 'lesson';
}

interface ProjectItem {
  id: string;
  category: Exclude<Category, 'all'>;
  theme: Theme;
  span: Span;
  sector: string;
  status: string;
  title: string;
  summary: string;
  tags: string[];
  actions: ProjectAction[];
  visual: ReactNode;
}

const PROJECTS: ProjectItem[] = [
  {
    id: 'grammaredge',
    category: 'apps',
    theme: 'emerald',
    span: 'featured',
    sector: 'Flagship Product · Mobile & Web',
    status: 'Live on Google Play & Web',
    title: 'GrammarEdge+',
    summary:
      '11+ and Key Stage 2 exam preparation app covering Maths, English, Verbal, Non-Verbal, and Spatial reasoning — with exam-board modes (GL, CEM, ISEB, FSCE) and mastery analytics. Live on Android & Web, iOS coming soon.',
    tags: ['11+ & KS2', 'Google Play', 'Web App', 'Exam-Board Modes'],
    actions: [
      {
        label: 'Open Web App',
        href: 'https://www.grammaredge.app/',
        primary: true,
        icon: 'external',
      },
      {
        label: 'Google Play',
        href: 'https://play.google.com/store/apps/details?id=com.gravonlabs.grammaredge',
        icon: 'play',
      },
      {
        label: 'Book a call',
        href: SITE_LINKS.bookingUrl,
        icon: 'calendar',
      },
    ],
    visual: (
      <div className="wk-phones" aria-hidden="true">
        <div className="wk-phones-backdrop">
          <img
            src="/images/work/grammaredge-hero.png"
            alt="GrammarEdge+ welcome screen"
            width={412}
            height={586}
            loading="lazy"
          />
        </div>
        <div className="wk-phone wk-phone--back">
          <div className="wk-phone-notch" />
          <img
            src="/images/work/grammaredge-practice.png"
            alt="GrammarEdge+ practice questions screen"
            width={500}
            height={1024}
            loading="lazy"
          />
        </div>
        <div className="wk-phone wk-phone--front">
          <div className="wk-phone-notch" />
          <img
            src="/images/work/grammaredge-subjects.png"
            alt="GrammarEdge+ subjects screen"
            width={500}
            height={1024}
            loading="lazy"
          />
        </div>
      </div>
    ),
  },
  {
    id: 'hobbs-catering',
    category: 'apps',
    theme: 'amber',
    span: 'narrow',
    sector: 'Food & Schools · Web App',
    status: 'Live Web App',
    title: 'Hobbs School Meal Ordering',
    summary:
      'Mobile-first school lunch ordering where parents pre-order weekly menus, manage dietary profiles, and get instant allergen conflict alerts before checkout.',
    tags: ['Allergen Guard', 'Dietary Profiles', 'Parent Ordering'],
    actions: [
      {
        label: 'View Live App',
        href: 'https://hobbs-catering.vercel.app/',
        primary: true,
        icon: 'external',
      },
      {
        label: 'Book a call',
        href: SITE_LINKS.bookingUrl,
        icon: 'calendar',
      },
    ],
    visual: (
      <div className="wk-hobbs" aria-hidden="true">
        <div className="wk-hobbs-head">
          <span className="wk-chip wk-chip--amber">
            <UtensilsCrossed size={12} /> Allergen Guard Active
          </span>
          <span className="wk-mono">5-DAY MENU</span>
        </div>
        <div className="wk-meal-card">
          <div className="wk-meal-row is-safe">
            <CheckCircle2 size={14} />
            <span>Roast Chicken &amp; Herb Veg</span>
            <b>SAFE</b>
          </div>
          <div className="wk-meal-row is-alert">
            <ShieldAlert size={14} />
            <span>Creamy Tomato Pasta</span>
            <b>DAIRY</b>
          </div>
          <div className="wk-meal-row is-safe">
            <CheckCircle2 size={14} />
            <span>Jacket Potato &amp; Beans</span>
            <b>SAFE</b>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 'godly-events',
    category: 'apps',
    theme: 'rose',
    span: 'narrow',
    sector: 'Events & Community · SaaS Platform',
    status: 'Live Web App',
    title: 'Godly Events',
    summary:
      'All-in-one event platform for faith communities, worship nights, conferences, and retreats — build a shareable event page in minutes with modular schedules, speaker profiles, QR tickets, and live capacity tracking.',
    tags: ['QR Tickets & PDF', 'Event Builder', 'Live Guest List'],
    actions: [
      {
        label: 'Visit Live App',
        href: 'https://godlyevents.com/',
        primary: true,
        icon: 'external',
      },
      {
        label: 'Book a call',
        href: SITE_LINKS.bookingUrl,
        icon: 'calendar',
      },
    ],
    visual: (
      <div className="wk-shot" aria-hidden="true">
        <div className="wk-browser-top">
          <span className="wk-dots"><i /><i /><i /></span>
          <span className="wk-url">godlyevents.com</span>
          <span className="wk-chip wk-chip--rose">QR Tickets</span>
        </div>
        <div className="wk-shot-frame">
          <img
            src="/images/work/godlyevents.png"
            alt="Godly Events homepage preview"
            width={1440}
            height={900}
            loading="lazy"
          />
        </div>
      </div>
    ),
  },
  {
    id: 'godly-weddings',
    category: 'apps',
    theme: 'amber',
    span: 'narrow',
    sector: 'Weddings & Marketplace · Web Platform',
    status: 'Live Platform',
    title: 'Godly Weddings',
    summary:
      'Complete faith-centred wedding toolkit and vendor marketplace across the UK, Ghana, and the US — combining custom wedding websites, RSVP and seating charts, QR usher check-in, multi-currency budgets, and trusted vendor discovery.',
    tags: ['Wedding Websites', 'Seating & QR Check-In', 'Vendor Directory'],
    actions: [
      {
        label: 'Visit Live Platform',
        href: 'https://godlyweddings.com/',
        primary: true,
        icon: 'external',
      },
      {
        label: 'Live Example',
        href: 'https://godlyweddings.com/w/romeo-juliet-1',
        icon: 'external',
      },
      {
        label: 'Book a call',
        href: SITE_LINKS.bookingUrl,
        icon: 'calendar',
      },
    ],
    visual: (
      <div className="wk-shot" aria-hidden="true">
        <div className="wk-browser-top">
          <span className="wk-dots"><i /><i /><i /></span>
          <span className="wk-url">godlyweddings.com</span>
          <span className="wk-chip wk-chip--amber">Couples &amp; Vendors</span>
        </div>
        <div className="wk-shot-frame">
          <img
            src="/images/work/godlyweddings.png"
            alt="Godly Weddings Romeo & Juliet live wedding site"
            width={1440}
            height={900}
            loading="lazy"
          />
        </div>
      </div>
    ),
  },
  {
    id: 'liveoutline',
    category: 'apps',
    theme: 'sky',
    span: 'narrow',
    sector: 'Live Events & AV · Real-Time SaaS',
    status: 'Live SaaS App',
    title: 'LiveOutline',
    summary:
      'Paperless live event schedules that stay in sync across every phone, backstage crew view, venue TV screen, and speaker countdown monitor — with private AV cues and instant full-screen alerts.',
    tags: ['Real-Time Sync', 'Backstage & AV Cues', 'Stage Timers'],
    actions: [
      {
        label: 'Visit Live App',
        href: 'https://www.liveoutline.com/',
        primary: true,
        icon: 'external',
      },
      {
        label: 'Book a call',
        href: SITE_LINKS.bookingUrl,
        icon: 'calendar',
      },
    ],
    visual: (
      <div className="wk-shot" aria-hidden="true">
        <div className="wk-browser-top">
          <span className="wk-dots"><i /><i /><i /></span>
          <span className="wk-url">liveoutline.com</span>
          <span className="wk-chip wk-chip--sky">Live Sync</span>
        </div>
        <div className="wk-shot-frame">
          <img
            src="/images/work/liveoutline.png"
            alt="LiveOutline homepage preview"
            width={1440}
            height={900}
            loading="lazy"
          />
        </div>
      </div>
    ),
  },
  {
    id: 'newlife-course',
    category: 'apps',
    theme: 'indigo',
    span: 'half',
    sector: 'Charity · AI Learning Platform',
    status: 'Live AI LMS',
    title: 'NewLife Course',
    summary:
      'AI-enabled internal learning management system built for a national charity — delivering structured multi-module courses, an AI study companion, and real-time learner progress tracking.',
    tags: ['AI Study Assistant', 'Multi-Module LMS', 'Cohort Tracking'],
    actions: [
      {
        label: 'Live Platform',
        href: 'https://copuk-ndldc.vercel.app/',
        primary: true,
        icon: 'external',
      },
      {
        label: 'Preview Lesson',
        href: 'https://copuk-ndldc.vercel.app/preview-lesson/lesson-intro?courseSlug=new-life-course',
        icon: 'lesson',
      },
      {
        label: 'Book a call',
        href: SITE_LINKS.bookingUrl,
        icon: 'calendar',
      },
    ],
    visual: (
      <div className="wk-browser" aria-hidden="true">
        <div className="wk-browser-top">
          <span className="wk-dots"><i /><i /><i /></span>
          <span className="wk-url">new-life-course / lesson-intro</span>
          <span className="wk-chip wk-chip--indigo">AI Tutor</span>
        </div>
        <div className="wk-browser-body wk-lms-stage">
          <div className="wk-lms-prog">
            <div className="wk-lms-prog-top">
              <span>Module 01 · Foundations</span>
              <strong>78%</strong>
            </div>
            <div className="wk-bar-track"><span style={{ width: '78%' }} /></div>
          </div>
          <div className="wk-ai-bubble">
            <Sparkles size={14} />
            <span>
              <strong>AI Study Companion:</strong> &ldquo;Want a 3-point summary or quick
              practice quiz for this chapter?&rdquo;
            </span>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 'asset-register',
    category: 'apps',
    theme: 'sky',
    span: 'half',
    sector: 'Operations · Enterprise App',
    status: 'Private Client System',
    title: 'Asset & Property Register',
    summary:
      'Centralized asset and property management system replacing scattered spreadsheets with role-based admin dashboards, document vaults, and audit-ready reporting.',
    tags: ['Asset & Property DB', 'Role-Based Access', 'Audit Trail'],
    actions: [
      {
        label: 'Book a Live Demo',
        href: SITE_LINKS.bookingUrl,
        primary: true,
        icon: 'calendar',
      },
    ],
    visual: (
      <div className="wk-dash" aria-hidden="true">
        <div className="wk-dash-top">
          <span className="wk-chip wk-chip--sky">
            <Building2 size={12} /> Audit-Ready Register
          </span>
          <span className="wk-mono">100% VERIFIED</span>
        </div>
        <div className="wk-dash-grid">
          <div className="wk-chart" role="presentation">
            <span style={{ height: '42%' }} />
            <span style={{ height: '65%' }} />
            <span style={{ height: '54%' }} />
            <span style={{ height: '82%' }} />
            <span style={{ height: '74%' }} />
            <span style={{ height: '94%' }} className="is-peak" />
          </div>
          <div className="wk-dash-kpis">
            <div>
              <strong>Assets &amp; Fleet</strong>
              <span>Live inventory log</span>
            </div>
            <div>
              <strong>Property Deeds</strong>
              <span>Role-locked vault</span>
            </div>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 'linkedin-engine',
    category: 'ai',
    theme: 'teal',
    span: 'half',
    sector: 'AI Agents · Marketing Automation',
    status: 'Running 24/7',
    title: 'Autonomous LinkedIn Engine',
    summary:
      '24/7 cloud agent that scouts trending AI news, drafts brand-voice posts with custom candid visuals, sends them to Slack for 1-tap approval, and publishes automatically via the LinkedIn API.',
    tags: ['24/7 Cloud Agent', '1-Tap Slack Approval', 'Auto Image & Post'],
    actions: [
      {
        label: 'Build This For Your Brand',
        href: SITE_LINKS.bookingUrl,
        primary: true,
        icon: 'calendar',
      },
    ],
    visual: (
      <div className="wk-agent" aria-hidden="true">
        <div className="wk-agent-top">
          <span className="wk-live-pill">
            <Radio size={12} /> 24/7 Autonomous Loop
          </span>
          <span className="wk-mono">GITHUB ACTIONS · SLACK</span>
        </div>
        <div className="wk-flow">
          <div className="wk-flow-beam" />
          <div className="wk-flow-node">
            <b>01</b>
            <span>Scout News</span>
          </div>
          <div className="wk-flow-node">
            <b>02</b>
            <span>Draft + Photo</span>
          </div>
          <div className="wk-flow-node is-lit">
            <b>03</b>
            <span>Review on phone</span>
          </div>
          <div className="wk-flow-node is-lit">
            <b>04</b>
            <span>Published</span>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 'avatar-video-studio',
    category: 'ai',
    theme: 'rose',
    span: 'half',
    sector: 'AI Media · Production Pipeline',
    status: 'Production AI Pipeline',
    title: 'End-to-End Avatar Video Studio',
    summary:
      'Automated video production pipeline turning scripts into studio-grade long-form videos and vertical Shorts — complete with AI voiceover, synced motion graphics, captions, storyboard review, and upload.',
    tags: ['AI Script & Voice', 'Motion Graphics', 'Auto Captions & Upload'],
    actions: [
      {
        label: 'Book a Demo',
        href: SITE_LINKS.bookingUrl,
        primary: true,
        icon: 'calendar',
      },
    ],
    visual: (
      <div className="wk-studio" aria-hidden="true">
        <div className="wk-studio-top">
          <span className="wk-chip wk-chip--rose">
            <Clapperboard size={12} /> Studio Pipeline
          </span>
          <div className="wk-eq">
            <i /><i /><i /><i /><i /><i />
          </div>
          <span className="wk-mono">1080P · -16 LUFS</span>
        </div>
        <div className="wk-nle">
          <div className="wk-playhead" />
          <div className="wk-nle-row">
            <span className="wk-clip wk-clip--violet" style={{ width: '32%' }}>AI Script + VO</span>
            <span className="wk-clip wk-clip--rose" style={{ width: '40%' }}>Motion Graphics</span>
            <span className="wk-clip wk-clip--teal" style={{ width: '24%' }}>Export</span>
          </div>
          <div className="wk-nle-row">
            <span className="wk-clip wk-clip--dim" style={{ width: '48%' }}>Word-Sync Captions</span>
            <span className="wk-clip wk-clip--dim" style={{ width: '48%' }}>Studio SFX + BGM Mix</span>
          </div>
        </div>
      </div>
    ),
  },
];

const FILTERS: { id: Category; label: string }[] = [
  { id: 'all', label: 'All Work (9)' },
  { id: 'apps', label: 'Apps & Platforms (7)' },
  { id: 'ai', label: 'AI & Automation (2)' },
];

const EASE: [number, number, number, number] = [0.2, 0, 0, 1];

function renderActionIcon(icon?: ProjectAction['icon']) {
  switch (icon) {
    case 'play':
      return <Smartphone size={14} />;
    case 'calendar':
      return <Calendar size={14} />;
    case 'lesson':
      return <BookOpen size={14} />;
    case 'external':
      return <ExternalLink size={14} />;
    default:
      return <ArrowRight size={14} />;
  }
}

export const ProofSection = () => {
  const [filter, setFilter] = useState<Category>('all');

  const visibleProjects =
    filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="work" className="section section--ink">
      <div className="container">
        <div className="work-head-row">
          <div className="section-head" style={{ marginBottom: 0 }}>
            <div className="eyebrow">Selected work</div>
            <h2 className="section-title">Shipped apps &amp; AI systems</h2>
            <p className="section-intro">
              Real products in users&rsquo; hands — from Google Play learning apps and charity
              platforms to autonomous AI content and video engines.
            </p>
          </div>

          <div className="work-filters" role="tablist" aria-label="Filter projects">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={filter === f.id}
                className={`work-filter-btn${filter === f.id ? ' is-active' : ''}`}
                onClick={() => setFilter(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="bento-grid">
          {visibleProjects.map((project, i) => (
            <motion.article
              key={project.id}
              className={`bento-card bento-card--${project.span} bento-theme--${project.theme}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: i * 0.05, ease: EASE }}
            >
              <div className="bento-body">
                <div className="work-meta">
                  <span className="work-sector">{project.sector}</span>
                  <span className="bento-status">{project.status}</span>
                </div>

                <h3 className="bento-title">{project.title}</h3>
                <p className="work-desc">{project.summary}</p>
              </div>

              <div className="bento-stage">{project.visual}</div>

              <div className="bento-foot">
                <div className="work-tags">
                  {project.tags.map((t) => (
                    <span key={t} className="work-tag">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="work-actions">
                  {project.actions.map((act) => (
                    <a
                      key={act.label}
                      href={act.href}
                      target="_blank"
                      rel="noreferrer"
                      className={act.primary ? 'work-btn work-btn--primary' : 'work-btn'}
                    >
                      {act.label}
                      {renderActionIcon(act.icon)}
                    </a>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
