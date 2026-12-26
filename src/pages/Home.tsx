import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { HeroSection } from '../components/HeroSection';
import { ServiceModules } from '../components/ServiceModules';
import { ProofSection } from '../components/ProofSection';
import { WorkflowSection } from '../components/WorkflowSection';
import { WhoWeHelp } from '../components/WhoWeHelp';
import { ContactSection } from '../components/ContactSection';

export const Home = () => {
  return (
    <main>
      <div className="ws-banner">
        <div className="container ws-banner-inner">
          <span className="ws-banner-text">
            <span className="ws-banner-dot" aria-hidden="true" />
            <span>
              <strong>Free live workshop:</strong> AI Automation for Beginners — Sunday 21 Feb 2027, 4pm UK
            </span>
          </span>
          <Link to="/workshop" className="ws-banner-link">
            Reserve your free seat
            <ArrowRight size={15} />
          </Link>
        </div>
      </div>
      <HeroSection />
      <ServiceModules />
      <ProofSection />
      <WorkflowSection />
      <WhoWeHelp />
      <ContactSection />
    </main>
  );
};
