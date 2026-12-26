import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { WorkflowAgentPanel } from './visuals/WorkflowAgentPanel';

const EASE: [number, number, number, number] = [0.2, 0, 0, 1];

export const HeroSection = () => {
  return (
    <section className="hero container">
      <div className="hero-inner">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE }}
        >
          <div className="eyebrow">AI first thinking</div>
          <h1 className="hero-title">
            Building &amp; automating workflows{' '}
            <span className="accent">with AI.</span>
          </h1>
          <p className="hero-lead">
            App Development, Process Automation, AI Training, and AI Agents — engineered with
            over 20 years of enterprise banking and pharma rigor so your systems actually hold up
            in production.
          </p>
          <div className="hero-actions">
            <a href="#contact" className="btn btn--primary btn--lg">
              Book a call
              <ArrowRight size={18} />
            </a>
            <a href="#services" className="btn btn--secondary btn--lg">
              Explore services
            </a>
          </div>
          <div className="hero-note">
            App Development · Process Automation · AI Training · AI Agents
          </div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15, ease: EASE }}
        >
          <WorkflowAgentPanel />
        </motion.div>
      </div>
    </section>
  );
};
