import { initHeroCanvas } from './matrixCanvas.js';
import { cvData } from '../data/cvData.js';

export function renderHero(container) {
  const { personal, stats, verificationTicker } = cvData;

  const linkedinSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="btn-icon-svg"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>`;

  container.innerHTML = `
    <section id="hero" class="hero-section">
      <canvas id="heroCanvas" class="hero-canvas"></canvas>
      <div class="hero-glow-overlay"></div>

      <div class="container hero-container">
        <div class="hero-split-grid">
          <!-- Text Column -->
          <div class="hero-text-content">
            <div class="hero-badge-wrap">
              <span class="badge badge-gold">
                <span class="badge-dot"></span>
                President of STEM Society & Cyber Security Analyst
              </span>
            </div>

            <h1 class="hero-title">
              Hafiz Muhammad<br/>
              <span class="highlight-text">Huzaifa Farooq</span>
            </h1>

            <div class="hero-typewriter">
              <span class="type-prefix">Core Focus: </span>
              <span id="typewriterText" class="type-dynamic"></span>
              <span class="type-cursor">|</span>
            </div>

            <p class="hero-objective">
              ${personal.objective}
            </p>

            <div class="hero-actions">
              <a href="#badges-section" class="btn btn-primary">
                <i data-lucide="award"></i>
                <span>Verified Badges</span>
              </a>

              <a href="${personal.whatsapp}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">
                <i data-lucide="message-square"></i>
                <span>Connect WhatsApp</span>
              </a>

              <a href="#terminal-section" class="btn btn-outline">
                <i data-lucide="terminal"></i>
                <span>Cyber CLI</span>
              </a>

              <a href="${personal.linkedin}" target="_blank" rel="noopener noreferrer" class="btn btn-outline">
                ${linkedinSvg}
                <span>LinkedIn</span>
              </a>
            </div>

            <div class="hero-stats-grid">
              ${stats.map(stat => `
                <div class="stat-card glass-card">
                  <div class="stat-value">${stat.value}</div>
                  <div class="stat-label">${stat.label}</div>
                  <div class="stat-subtext">${stat.subtext}</div>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Image & Matrix HUD Card Column -->
          <div class="hero-image-content">
            <div class="matrix-portrait-card glass-card" id="portraitCard">
              <div class="hud-corner hud-top-left"></div>
              <div class="hud-corner hud-top-right"></div>
              <div class="hud-corner hud-bottom-left"></div>
              <div class="hud-corner hud-bottom-right"></div>

              <div class="laser-scanner-line"></div>

              <div class="portrait-image-wrapper">
                <img src="${personal.image}" alt="${personal.name}" class="portrait-img" />
                <div class="portrait-matrix-overlay"></div>
              </div>

              <!-- Holographic HUD Badges -->
              <div class="hud-float-badge hud-float-top">
                <span class="hud-dot"></span>
                <div class="hud-badge-info">
                  <strong>STEM President</strong>
                  <span>Highbrow College</span>
                </div>
              </div>

              <div class="hud-float-badge hud-float-credly">
                <img src="/badges/cisco-modern-ai.png" alt="Cisco AI" class="hud-badge-icon" />
                <div class="hud-badge-info">
                  <strong>Cisco & IBM Certified</strong>
                  <span>Credly Verified</span>
                </div>
              </div>

              <div class="hud-float-badge hud-float-bottom">
                <i data-lucide="shield-check" style="color: var(--accent-cyber);"></i>
                <div class="hud-badge-info">
                  <strong>Ethical Hacker</strong>
                  <span>NIAIS Certified</span>
                </div>
              </div>

              <div class="hud-float-badge hud-float-side">
                <i data-lucide="book-open" style="color: var(--accent-gold);"></i>
                <div class="hud-badge-info">
                  <strong>HIFZ-e-Quran</strong>
                  <span>80% WIFAQ Board</span>
                </div>
              </div>

              <div class="portrait-footer-bar">
                <span class="hud-code-text">SYS.NODE_ID // 0x484646</span>
                <span class="hud-status-text">CREDENTIALS: AUTHENTICATED</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Real-Time Verification Marquee Ticker -->
        <div class="verification-ticker-wrap">
          <div class="ticker-header">
            <span class="ticker-pulse"></span>
            <span class="ticker-label">CREDLY AUTHENTICATION STREAM:</span>
          </div>
          <div class="ticker-track">
            <div class="ticker-content">
              ${verificationTicker.map(item => `
                <span class="ticker-item">
                  <span class="ticker-tag" style="color: ${item.color};">[${item.status}]</span>
                  <strong>${item.label}</strong>
                  ${item.id ? `<span class="ticker-id">(${item.id.substring(0, 10)}...)</span>` : ''}
                  ${item.event ? `<span class="ticker-event">@ ${item.event}</span>` : ''}
                  ${item.institution ? `<span class="ticker-event">@ ${item.institution}</span>` : ''}
                </span>
              `).join('<span class="ticker-divider">•</span>')}
            </div>
            <!-- Duplicated for infinite smooth seamless marquee -->
            <div class="ticker-content" aria-hidden="true">
              ${verificationTicker.map(item => `
                <span class="ticker-item">
                  <span class="ticker-tag" style="color: ${item.color};">[${item.status}]</span>
                  <strong>${item.label}</strong>
                  ${item.id ? `<span class="ticker-id">(${item.id.substring(0, 10)}...)</span>` : ''}
                  ${item.event ? `<span class="ticker-event">@ ${item.event}</span>` : ''}
                  ${item.institution ? `<span class="ticker-event">@ ${item.institution}</span>` : ''}
                </span>
              `).join('<span class="ticker-divider">•</span>')}
            </div>
          </div>
        </div>
      </div>
    </section>
  `;

  // Initialize Canvas background
  const canvas = document.getElementById('heroCanvas');
  initHeroCanvas(canvas);

  // Initialize Typewriter Effect
  const phrases = [
    "President of STEM Society @ Highbrow College",
    "Certified Modern AI Specialist (Cisco Credly)",
    "Python for Data Science Practitioner (IBM Credly)",
    "NASA Open Science Certified Scholar",
    "Cyber Security Analyst & White Hat Hacker",
    "HIFZ-e-Quran (80% WIFAQ Board Score)"
  ];
  
  let phraseIdx = 0;
  let charIdx = 0;
  let isDeleting = false;
  const target = document.getElementById('typewriterText');

  function typeStep() {
    if (!target) return;
    const currentPhrase = phrases[phraseIdx];

    if (isDeleting) {
      target.textContent = currentPhrase.substring(0, charIdx - 1);
      charIdx--;
    } else {
      target.textContent = currentPhrase.substring(0, charIdx + 1);
      charIdx++;
    }

    let typeSpeed = isDeleting ? 30 : 60;

    if (!isDeleting && charIdx === currentPhrase.length) {
      typeSpeed = 2200;
      isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      phraseIdx = (phraseIdx + 1) % phrases.length;
      typeSpeed = 400;
    }

    setTimeout(typeStep, typeSpeed);
  }

  typeStep();

  // 3D Parallax Tilt Effect on Portrait Card
  const portraitCard = document.getElementById('portraitCard');
  if (portraitCard) {
    portraitCard.addEventListener('mousemove', (e) => {
      const rect = portraitCard.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = (y - centerY) / 14;
      const rotateY = (centerX - x) / 14;

      portraitCard.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    });

    portraitCard.addEventListener('mouseleave', () => {
      portraitCard.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    });
  }
}
