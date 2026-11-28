import { cvData } from '../data/cvData.js';

export function renderNavbar(container, activeTheme, onToggleTheme) {
  const { personal } = cvData;

  container.innerHTML = `
    <nav class="navbar" id="navbar">
      <div class="container navbar-container">
        <a href="#hero" class="navbar-logo">
          <div class="logo-icon">HF</div>
          <div class="logo-text">
            <span class="logo-name">Huzaifa Farooq</span>
            <span class="logo-sub">Cyber Security & AI</span>
          </div>
        </a>

        <ul class="nav-menu" id="navMenu">
          <li><a href="#hero" class="nav-link active">Home</a></li>
          <li><a href="#terminal-section" class="nav-link"><i data-lucide="terminal"></i> Terminal</a></li>
          <li><a href="#ds-sandbox-section" class="nav-link"><i data-lucide="cpu"></i> AI Sandbox</a></li>
          <li><a href="#projects-section" class="nav-link">Projects</a></li>
          <li><a href="#badges-section" class="nav-link"><i data-lucide="award"></i> Badges</a></li>
          <li><a href="#experience-section" class="nav-link">Experience</a></li>
          <li><a href="#skills-section" class="nav-link">Skills</a></li>
          <li><a href="#achievements-section" class="nav-link">Achievements</a></li>
          <li><a href="#contact-section" class="nav-link">Contact</a></li>
        </ul>

        <div class="navbar-actions">
          <button id="themeToggleBtn" class="theme-toggle-btn" title="Toggle Light/Dark Neutral Theme" aria-label="Toggle Theme">
            <span class="theme-icon">${activeTheme === 'dark' ? '☀️' : '🌙'}</span>
          </button>
          
          <a href="${personal.whatsapp}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-nav-cta">
            <i data-lucide="message-square"></i>
            <span>Connect WhatsApp</span>
          </a>

          <button class="mobile-toggle-btn" id="mobileMenuBtn" aria-label="Toggle Navigation Menu">
            <span></span><span></span><span></span>
          </button>
        </div>
      </div>
    </nav>
  `;

  // Attach event listeners
  const themeBtn = document.getElementById('themeToggleBtn');
  if (themeBtn) {
    themeBtn.addEventListener('click', onToggleTheme);
  }

  const mobileBtn = document.getElementById('mobileMenuBtn');
  const navMenu = document.getElementById('navMenu');
  if (mobileBtn && navMenu) {
    mobileBtn.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      mobileBtn.classList.toggle('active');
    });
  }

  // Close mobile menu on link click
  const navLinks = container.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (navMenu) navMenu.classList.remove('active');
      if (mobileBtn) mobileBtn.classList.remove('active');
    });
  });
}
