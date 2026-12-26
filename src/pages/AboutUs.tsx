import { Check } from 'lucide-react';
import { AboutServices } from '../components/AboutServices';
import { AboutTeam } from '../components/AboutTeam';
import { ContactSection } from '../components/ContactSection';

const POINTS = [
  'AI-first engineering — apps, process automation, training, and autonomous agents',
  '20+ years of regulated enterprise rigor across banking, pharma, and public sector',
  'We ship to production, then train your team to own it — not slideware',
];

export const AboutUs = () => {
  return (
    <main>
      <section className="section section--paper">
        <div className="container">
          <div className="about-hero-grid">
            <div>
              <div className="eyebrow">About GravonLabs · AI first thinking</div>
              <h1 style={{ fontSize: 'clamp(2.2rem, 5vw, 3.6rem)', letterSpacing: '-0.03em' }}>
                Practical AI workflows, built with enterprise rigor.
              </h1>
              <p className="about-lead">
                GravonLabs is an AI-first software and automation studio. We build custom apps,
                automate repetitive processes, train teams, and deploy reliable AI agents —
                bringing two decades of high-stakes banking and pharma discipline to every system
                we ship.
              </p>
              <ul className="about-points">
                {POINTS.map((p) => (
                  <li key={p}>
                    <span className="check"><Check size={13} strokeWidth={3} /></span>
                    {p}
                  </li>
                ))}
              </ul>
            </div>

            <aside className="about-panel">
              <p className="quote">
                We&rsquo;d rather tell you a model{' '}
                <span className="accent">isn&rsquo;t ready</span> than ship one that fails an audit.
              </p>
              <div className="attrib">— How we operate</div>
            </aside>
          </div>
        </div>
      </section>

      <AboutServices />
      <AboutTeam />
      <ContactSection />
    </main>
  );
};
