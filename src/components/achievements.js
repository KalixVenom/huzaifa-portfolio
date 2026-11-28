import { cvData } from '../data/cvData.js';

export function renderAchievements(container) {
  const { achievements } = cvData;

  container.innerHTML = `
    <section id="achievements-section" class="section achievements-section">
      <div class="container">
        <div class="section-header">
          <span class="section-tag"><i data-lucide="trophy"></i> Recognition</span>
          <h2 class="section-title">Achievements & <span>Special Honors</span></h2>
          <p class="section-subtitle">
            Key honors spanning religious memorization, collegiate executive leadership, national Olympiad victories, and academic distinction.
          </p>
        </div>

        <div class="achievements-grid">
          ${achievements.map(ach => `
            <div class="achievement-card glass-card glass-card-interactive">
              <div class="ach-card-top">
                <div class="ach-icon-badge">
                  <i data-lucide="${ach.icon}"></i>
                </div>
                <span class="badge badge-gold">${ach.badgeText}</span>
              </div>

              <span class="ach-category">${ach.category}</span>
              <h3 class="ach-title">${ach.title}</h3>
              <h4 class="ach-subtitle">${ach.subtitle}</h4>
              <p class="ach-description">${ach.description}</p>
            </div>
          `).join('')}
        </div>
      </div>
    </section>
  `;
}
