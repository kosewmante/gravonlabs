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
  GraduationCap,
  Send,
  ShieldAlert,
  Smartphone,
  Sparkles,
  UtensilsCrossed,
} from 'lucide-react';
import { SITE_LINKS } from '../lib/leads';

type Category = 'all' | 'apps' | 'ai';

interface ProjectAction {
  label: string;
  href: string;
  primary?: boolean;
  icon?: 'external' | 'play' | 'calendar' | 'lesson';
}

interface ProjectItem {
  id: string;
  category: Exclude<Category, 'all'>;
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
    sector: 'EdTech · Mobile & Web',
    status: 'Live · Google Play & Web',
    title: 'GrammarEdge+',
    summary:
      '11+ and Key Stage 2 exam preparation app with interactive practice questions, exam-board modes, and mastery analytics — live on Google Play and the web (iOS coming soon).',
    tags: ['11+ & KS2', 'Android & Web', 'Mastery Analytics'],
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
    ],
    visual: (
      <div className="wk-vis wk-vis--edu" aria-hidden="true">
        <div className="wk-vis-bar">
          <span className="wk-vis-pill is-teal">
            <GraduationCap size={12} /> 11+ &amp; KS2
          </span>
          <span className="wk-vis-mono">GOOGLE PLAY · WEB</span>
        </div>
        <div className="wk-edu-grid">
          <div className="wk-edu-score">
            <span className="wk-edu-num">92%</span>
            <span className="wk-edu-lbl">Exam Readiness</span>
          </div>
          <div className="wk-edu-bars">
            <div>
              <span>Maths Reasoning</span>
              <div className="wk-track"><i style={{ width: '94%' }} /></div>
            </div>
            <div>
              <span>Verbal &amp; English</span>
              <div className="wk-track"><i style={{ width: '88%' }} /></div>
            </div>
            <div>
              <span>Non-Verbal</span>
              <div className="wk-track"><i style={{ width: '91%' }} /></div>
            </div>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 'newlife-course',
    category: 'apps',
    sector: 'Charity · AI LMS',
    status: 'Live · Web App',
    title: 'NewLife Course (COP UK)',
    summary:
      'AI-enabled internal learning management system built for a national charity — delivering structured multi-module courses, AI study support, and real-time learner progress tracking.',
    tags: ['AI Study Assistant', 'Multi-Module LMS', 'Progress Tracking'],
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
    ],
    visual: (
      <div className="wk-vis" aria-hidden="true">
        <div className="wk-vis-bar">
          <span className="wk-vis-pill is-teal">
            <BookOpen size={12} /> AI LMS
          </span>
          <span className="wk-vis-mono">NEXT.JS · PRISMA · AI</span>
        </div>
        <div className="wk-lms-list">
          <div className="wk-lms-row is-active">
            <CheckCircle2 size={14} className="wk-teal" />
            <span>01 · Foundations &amp; Orientation</span>
            <span className="wk-vis-mono">100%</span>
          </div>
          <div className="wk-lms-row">
            <Sparkles size={14} className="wk-teal" />
            <span>02 · AI Study Companion Active</span>
            <span className="wk-vis-mono">LIVE</span>
          </div>
          <div className="wk-lms-row">
            <CheckCircle2 size={14} className="wk-muted" />
            <span>03 · Leadership &amp; Cohort Analytics</span>
            <span className="wk-vis-mono">TRACKED</span>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 'hobbs-catering',
    category: 'apps',
    sector: 'Food & Schools · Web App',
    status: 'Live · Web App',
    title: 'Hobbs School Meal Ordering',
    summary:
      'Mobile-first school lunch ordering platform where parents pre-order meals, manage student dietary profiles, and get automatic allergen conflict alerts before checkout.',
    tags: ['Allergen Conflict Guard', 'Dietary Profiles', 'Parent Ordering'],
    actions: [
      {
        label: 'View Live App',
        href: 'https://hobbs-catering.vercel.app/',
        primary: true,
        icon: 'external',
      },
    ],
    visual: (
      <div className="wk-vis" aria-hidden="true">
        <div className="wk-vis-bar">
          <span className="wk-vis-pill is-teal">
            <UtensilsCrossed size={12} /> SCHOOL MENU
          </span>
          <span className="wk-vis-mono">ALLERGEN SAFE</span>
        </div>
        <div className="wk-lms-list">
          <div className="wk-lms-row is-active">
            <CheckCircle2 size={14} className="wk-teal" />
            <span>Mon · Roast Chicken &amp; Veg</span>
            <span className="wk-badge-ok">SAFE</span>
          </div>
          <div className="wk-lms-row">
            <ShieldAlert size={14} className="wk-warn" />
            <span>Tue · Creamy Pasta Bake</span>
            <span className="wk-badge-warn">DAIRY CHECK</span>
          </div>
          <div className="wk-lms-row">
            <CheckCircle2 size={14} className="wk-teal" />
            <span>BACS Order Summary Ready</span>
            <span className="wk-vis-mono">5 DAYS</span>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 'copuk-register',
    category: 'apps',
    sector: 'Operations · Enterprise App',
    status: 'Live · Private Client System',
    title: 'COP UK Asset Register',
    summary:
      'Centralized asset and property registration platform replacing scattered spreadsheets with role-based admin dashboards, document storage, and audit-ready reporting.',
    tags: ['Asset & Property DB', 'Role-Based Access', 'Audit Dashboards'],
    actions: [
      {
        label: 'Book a Live Demo',
        href: SITE_LINKS.bookingUrl,
        primary: true,
        icon: 'calendar',
      },
    ],
    visual: (
      <div className="wk-vis" aria-hidden="true">
        <div className="wk-vis-bar">
          <span className="wk-vis-pill is-teal">
            <Building2 size={12} /> ASSET REGISTER
          </span>
          <span className="wk-vis-mono">AUDIT READY</span>
        </div>
        <div className="wk-stat-row">
          <div className="wk-stat-box">
            <strong>Assets</strong>
            <span>Tracked Live</span>
          </div>
          <div className="wk-stat-box">
            <strong>Properties</strong>
            <span>Docs &amp; Deeds</span>
          </div>
          <div className="wk-stat-box is-accent">
            <strong>Admin</strong>
            <span>Verified</span>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 'linkedin-engine',
    category: 'ai',
    sector: 'AI Agents · Marketing Automation',
    status: 'Production AI Engine',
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
      <div className="wk-vis" aria-hidden="true">
        <div className="wk-vis-bar">
          <span className="wk-vis-pill is-teal">
            <Send size={12} /> 24/7 AGENT
          </span>
          <span className="wk-vis-mono">GITHUB ACTIONS · AI</span>
        </div>
        <div className="wk-pipe">
          <div className="wk-pipe-node">Scout News</div>
          <span className="wk-pipe-arrow">→</span>
          <div className="wk-pipe-node">Draft + Photo</div>
          <span className="wk-pipe-arrow">→</span>
          <div className="wk-pipe-node is-lit">Slack ✅</div>
          <span className="wk-pipe-arrow">→</span>
          <div className="wk-pipe-node is-lit">Published</div>
        </div>
      </div>
    ),
  },
  {
    id: 'avatar-video-studio',
    category: 'ai',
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
      <div className="wk-vis" aria-hidden="true">
        <div className="wk-vis-bar">
          <span className="wk-vis-pill is-teal">
            <Clapperboard size={12} /> VIDEO PIPELINE
          </span>
          <span className="wk-vis-mono">1080P · -16 LUFS</span>
        </div>
        <div className="wk-timeline">
          <div className="wk-tl-track">
            <span className="wk-tl-seg is-teal" style={{ width: '34%' }}>SCRIPT + VO</span>
            <span className="wk-tl-seg" style={{ width: '38%' }}>MOTION FX</span>
            <span className="wk-tl-seg is-teal" style={{ width: '24%' }}>RENDER</span>
          </div>
          <div className="wk-tl-track">
            <span className="wk-tl-seg is-dim" style={{ width: '48%' }}>WORD-SYNC CAPTIONS</span>
            <span className="wk-tl-seg is-dim" style={{ width: '48%' }}>STUDIO SFX + BGM</span>
          </div>
        </div>
      </div>
    ),
  },
];

const FILTERS: { id: Category; label: string }[] = [
  { id: 'all', label: 'All Work (6)' },
  { id: 'apps', label: 'Apps & Platforms (4)' },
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

        <div className="work-grid">
          {visibleProjects.map((project, i) => (
            <motion.article
              key={project.id}
              className="work-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.45, delay: i * 0.06, ease: EASE }}
            >
              <div className="work-visual-wrap">{project.visual}</div>

              <div className="work-body">
                <div className="work-meta">
                  <span className="work-sector">{project.sector}</span>
                  <span className="work-status">{project.status}</span>
                </div>

                <h3 className="work-title">{project.title}</h3>
                <p className="work-desc">{project.summary}</p>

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
