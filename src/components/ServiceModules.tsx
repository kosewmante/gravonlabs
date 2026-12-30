import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Code2, Workflow, GraduationCap, Bot, ArrowRight } from 'lucide-react';

const SERVICES = [
  {
    id: 'app-development',
    icon: <Code2 size={22} />,
    title: 'App Development',
    desc: 'Web, mobile, and custom internal applications built with AI-first architecture — shipped cleanly to production and handed over maintainable.',
    tags: ['Web & Mobile', 'Internal Tools', 'Data Platforms'],
  },
  {
    id: 'process-automation',
    icon: <Workflow size={22} />,
    title: 'Process Automation',
    desc: 'Turning slow, repetitive manual work across operations, reporting, and data pipelines into dependable automated systems with humans in the loop where it counts.',
    tags: ['Workflow Pipelines', 'API Integrations', 'Reporting'],
  },
  {
    id: 'ai-training',
    icon: <GraduationCap size={22} />,
    title: 'AI Training',
    desc: 'Practical, hands-on workshops and executive briefings that cut through the hype — so your team can build, run, and extend AI workflows with confidence.',
    tags: ['Team Workshops', 'Executive Briefings', 'Hands-On Labs'],
    cta: { label: 'Join our free beginner workshop', to: '/workshop' },
  },
  {
    id: 'ai-agents',
    icon: <Bot size={22} />,
    title: 'AI Agents',
    desc: 'Autonomous and semi-autonomous AI agents grounded in your own company data — designed with clear guardrails, approvals, and audit-ready reliability.',
    tags: ['Agentic Workflows', 'RAG & Knowledge', 'Guardrails'],
  },
];

const EASE: [number, number, number, number] = [0.2, 0, 0, 1];

export const ServiceModules = () => {
  return (
    <section id="services" className="section section--alt">
      <div className="container">
        <div className="section-head">
          <div className="eyebrow">What we do</div>
          <h2 className="section-title">Four focused ways we put AI to work</h2>
          <p className="section-intro">
            We&rsquo;re a senior, hands-on studio. Whether you need a custom app, an automated
            workflow, practical team training, or autonomous AI agents — we build things that ship.
          </p>
        </div>

        <div className="cap-grid">
          {SERVICES.map((service, i) => (
            <motion.div
              key={service.id}
              className="cap-card"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: EASE }}
            >
              <span className="cap-icon">{service.icon}</span>
              <h3 className="cap-title">{service.title}</h3>
              <p className="cap-desc">{service.desc}</p>
              <div className="cap-tags">
                {service.tags.map((t) => (
                  <span key={t} className="tag">{t}</span>
                ))}
              </div>
              {service.cta && (
                <div className="cap-link">
                  <Link to={service.cta.to} className="link-arrow">
                    {service.cta.label}
                    <ArrowRight size={15} />
                  </Link>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        <motion.div
          className="cloud-callout"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.45, ease: EASE }}
        >
          <div className="cloud-callout-copy">
            <div className="eyebrow">Also from GravonLabs · Microsoft Azure &amp; Entra</div>
            <h3>Cloud Foundations, Identity Security &amp; Migrations</h3>
            <p>
              From Zero Trust sign-in and UK compliance (Cyber Essentials Plus, ISO 27001, DORA) to
              smooth Azure migrations, cost control, and project rescue — built in plain English.
            </p>
          </div>
          <Link to="/cloud" className="btn btn--on-ink-primary btn--lg">
            Explore Cloud Services
            <ArrowRight size={17} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};
