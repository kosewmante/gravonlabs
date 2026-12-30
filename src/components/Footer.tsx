import { Link } from 'react-router-dom';
import { BrandLogo } from './BrandLogo';

const YEAR = new Date().getFullYear();

export const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="footer-brand-title">
              <BrandLogo variant="dark" size="sm" />
            </div>
            <p className="footer-blurb">
              AI first thinking — building and automating workflows with AI.
            </p>
          </div>

          <div className="footer-cols">
            <div className="footer-col">
              <h5>Explore</h5>
              <ul>
                <li><a href="/#services">Services</a></li>
                <li><Link to="/cloud">Cloud &amp; Security</Link></li>
                <li><a href="/#work">Selected work</a></li>
                <li><a href="/#approach">How we work</a></li>
                <li><Link to="/resources">Free Resources</Link></li>
                <li><Link to="/workshop">Free Workshop</Link></li>
                <li><Link to="/about">About</Link></li>
              </ul>
            </div>
            <div className="footer-col">
              <h5>Get in touch</h5>
              <ul>
                <li><a href="/#contact">Book a call</a></li>
                <li><a href="mailto:info@gravonlabs.com">info@gravonlabs.com</a></li>
                <li>
                  <a
                    href="https://www.youtube.com/@gravonlabs"
                    target="_blank"
                    rel="noreferrer"
                  >
                    YouTube (@gravonlabs)
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.linkedin.com/in/kwadwomante/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    LinkedIn
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {YEAR} GravonLabs. All rights reserved.</span>
          <span className="mono">AI &amp; Automation · Cloud &amp; Security · Advisory</span>
        </div>
      </div>
    </footer>
  );
};
