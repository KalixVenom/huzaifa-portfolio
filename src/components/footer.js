import { cvData } from '../data/cvData.js';

export function renderFooter(container) {
  const { personal } = cvData;

  const linkedinSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="btn-icon-svg"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>`;

  container.innerHTML = `
    <footer class="footer">
      <div class="container footer-container">
        <div class="footer-top">
          <div class="footer-brand">
            <a href="#hero" class="navbar-logo">
              <div class="logo-icon">HF</div>
              <div class="logo-text">
                <span class="logo-name">Huzaifa Farooq</span>
                <span class="logo-sub">Cyber Security & AI</span>
              </div>
            </a>
            <p class="footer-bio">
              President of STEM Society @ Highbrow College. Cyber Security Analyst & AI Practitioner passionate about ethical hacking, machine learning algorithms, and tech education.
            </p>
            <div class="footer-social-row" style="margin-top: 16px; display: flex; gap: 12px;">
              <a href="${personal.linkedin}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-outline" title="LinkedIn Profile">
                ${linkedinSvg} LinkedIn Profile
              </a>
              <a href="${personal.whatsapp}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-primary" title="WhatsApp Direct">
                <i data-lucide="message-square"></i> WhatsApp
              </a>
            </div>
          </div>

          <div class="footer-links-col">
            <h4>Quick Navigation</h4>
            <ul>
              <li><a href="#hero">Home</a></li>
              <li><a href="#terminal-section">Cyber CLI Shell</a></li>
              <li><a href="#ds-sandbox-section">AI Model Sandbox</a></li>
              <li><a href="#projects-section">Projects Gallery</a></li>
            </ul>
          </div>

          <div class="footer-links-col">
            <h4>Credentials & Leadership</h4>
            <ul>
              <li><a href="#experience-section">Executive Experience</a></li>
              <li><a href="#skills-section">Technical Skills</a></li>
              <li><a href="#certifications-section">Academics & Diplomas</a></li>
              <li><a href="#achievements-section">Special Honors</a></li>
            </ul>
          </div>
        </div>

        <div class="footer-bottom">
          <p class="footer-copy">
            &copy; 2026 Hafiz Muhammad Huzaifa Farooq. Engineered with Modern Luxury Neutral Theme.
          </p>

          <button id="scrollTopBtn" class="btn-scroll-top" title="Scroll to Top">
            <i data-lucide="arrow-up"></i>
          </button>
        </div>
      </div>
    </footer>
  `;

  const topBtn = container.querySelector('#scrollTopBtn');
  if (topBtn) {
    topBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}
