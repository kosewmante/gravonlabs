import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const SERVICES = [
  'App Development (Web, Mobile & Internal Tools)',
  'Process Automation & Data Pipelines',
  'AI Training & Executive Workshops',
  'AI Agents & Agentic Workflows',
  'Identity & Access Security (Microsoft Entra)',
  'Cloud Foundations & Hybrid Infrastructure (Azure)',
  'Cloud Migrations & Legacy Modernisation',
  'Cloud Security & Threat Protection',
  'UK Compliance, Risk & Disaster Recovery',
  'Fractional Cloud Advisory, Licence Audits & Rescue',
  'Live Fraud-Detection Models',
  'Banking Credit-Risk & Scorecard Modelling',
];

const EASE: [number, number, number, number] = [0.2, 0, 0, 1];

export const AboutServices = () => {
  return (
    <section className="section section--paper">
      <div className="container">
        <div className="section-head">
          <div className="eyebrow">Capabilities</div>
          <h2 className="section-title">Everything we take on</h2>
          <p className="section-intro">
            From a single fraud model to a full internal platform — here&rsquo;s the range of work
            we deliver.
          </p>
        </div>

        <div className="services-list">
          {SERVICES.map((service, idx) => (
            <motion.div
              key={service}
              className="service-row"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: idx * 0.04, ease: EASE }}
            >
              <span className="service-index">{(idx + 1).toString().padStart(2, '0')}</span>
              <span className="service-title">{service}</span>
              <ArrowRight className="service-arrow" size={18} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
