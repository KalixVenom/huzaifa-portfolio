import { cvData } from '../data/cvData.js';

export function renderExperience(container) {
  const { experience } = cvData;

  container.innerHTML = `
    <section id="experience-section" class="section experience-section">
      <div class="container">
        <div class="section-header">
          <span class="section-tag"><i data-lucide="crown"></i> Executive Track Record</span>
          <h2 class="section-title">Leadership & <span>Industry Experience</span></h2>
          <p class="section-subtitle">
            Executive leadership across collegiate STEM ecosystems, competitive Olympiad delegations, applied data science internships, and global corporate security simulations.
          </p>
        </div>

        <div class="experience-bento-grid">
          <!-- Main Hero Bento Card: President of STEM Society -->
          <div class="bento-card bento-card-lead glass-card">
            <div class="bento-glow-accent"></div>
            
            <div class="bento-header">
              <div class="bento-role-meta">
                <span class="badge badge-gold"><i data-lucide="crown"></i> Executive Leadership</span>
                <span class="bento-period">${experience[0].period}</span>
              </div>
              <span class="bento-live-badge"><span class="badge-dot"></span> Active Tenure</span>
            </div>

            <div class="bento-body">
              <h3 class="bento-title">${experience[0].role}</h3>
              <h4 class="bento-company">${experience[0].company}</h4>

              <div class="bento-highlights-grid">
                <div class="bento-pill-stat">
                  <span class="stat-number">600+</span>
                  <span class="stat-desc">STEM Summit Delegates Directed</span>
                </div>
                <div class="bento-pill-stat">
                  <span class="stat-number">CodeVenture</span>
                  <span class="stat-desc">Discord Ecosystem & Courses</span>
                </div>
                <div class="bento-pill-stat">
                  <span class="stat-number">Multi-Domain</span>
                  <span class="stat-desc">Online Mentorship Network</span>
                </div>
              </div>

              <ul class="bento-achievements-list">
                ${experience[0].achievements.map(ach => `
                  <li><i data-lucide="check-circle-2"></i> <span>${ach}</span></li>
                `).join('')}
              </ul>
            </div>
          </div>

          <!-- Bento Card 2: Vice-President & Olympiad Honors -->
          <div class="bento-card glass-card">
            <div class="bento-header">
              <div class="bento-role-meta">
                <span class="badge badge-cyber"><i data-lucide="award"></i> Olympiad Leadership</span>
                <span class="bento-period">${experience[1].period}</span>
              </div>
            </div>
            <h3 class="bento-title">${experience[1].role}</h3>
            <h4 class="bento-company">${experience[1].company}</h4>
            <div class="bento-award-banner">
              <div class="award-tag gold"><i data-lucide="trophy"></i> 1st Robo-Cars</div>
              <div class="award-tag silver"><i data-lucide="zap"></i> 2nd Voltaic</div>
            </div>
            <ul class="bento-achievements-list compact">
              ${experience[1].achievements.map(ach => `
                <li><i data-lucide="chevron-right"></i> <span>${ach}</span></li>
              `).join('')}
            </ul>
          </div>

          <!-- Bento Card 3: NodeBook Junior Data Scientist -->
          <div class="bento-card glass-card">
            <div class="bento-header">
              <div class="bento-role-meta">
                <span class="badge badge-gold"><i data-lucide="cpu"></i> Data Science Internship</span>
                <span class="bento-period">${experience[2].period}</span>
              </div>
            </div>
            <h3 class="bento-title">${experience[2].role}</h3>
            <h4 class="bento-company">${experience[2].company}</h4>
            <div class="bento-tags-row">
              <span class="tech-chip">Titanic ML</span>
              <span class="tech-chip">VGG16 ALPR</span>
              <span class="tech-chip">F1 & Netflix Predictor</span>
            </div>
            <ul class="bento-achievements-list compact">
              ${experience[2].achievements.map(ach => `
                <li><i data-lucide="chevron-right"></i> <span>${ach}</span></li>
              `).join('')}
            </ul>
          </div>

          <!-- Bento Card 4: Mastercard Cybersecurity Virtual Analyst -->
          <div class="bento-card glass-card">
            <div class="bento-header">
              <div class="bento-role-meta">
                <span class="badge badge-cyber"><i data-lucide="shield-check"></i> Security Simulation</span>
                <span class="bento-period">${experience[3].period}</span>
              </div>
            </div>
            <h3 class="bento-title">${experience[3].role}</h3>
            <h4 class="bento-company">${experience[3].company}</h4>
            <ul class="bento-achievements-list compact">
              ${experience[3].achievements.map(ach => `
                <li><i data-lucide="chevron-right"></i> <span>${ach}</span></li>
              `).join('')}
            </ul>
          </div>

          <!-- Bento Card 5: Deloitte Australia Data Analytics -->
          <div class="bento-card glass-card">
            <div class="bento-header">
              <div class="bento-role-meta">
                <span class="badge badge-gold"><i data-lucide="bar-chart-3"></i> Forensic Simulation</span>
                <span class="bento-period">${experience[4].period}</span>
              </div>
            </div>
            <h3 class="bento-title">${experience[4].role}</h3>
            <h4 class="bento-company">${experience[4].company}</h4>
            <ul class="bento-achievements-list compact">
              ${experience[4].achievements.map(ach => `
                <li><i data-lucide="chevron-right"></i> <span>${ach}</span></li>
              `).join('')}
            </ul>
          </div>
        </div>
      </div>
    </section>
  `;
}
