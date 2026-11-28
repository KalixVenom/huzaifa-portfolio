import { cvData } from '../data/cvData.js';

export function renderSkills(container) {
  const { technicalSkills } = cvData;

  container.innerHTML = `
    <section id="skills-section" class="section skills-section">
      <div class="container">
        <div class="section-header">
          <span class="section-tag"><i data-lucide="layers"></i> Capabilities</span>
          <h2 class="section-title">Technical <span>Skills & Competencies</span></h2>
          <p class="section-subtitle">
            Comprehensive skill matrix across Ethical Hacking, Data Analytics, Python Architecture, and System Administration.
          </p>
        </div>

        <div class="skills-search-wrap">
          <div class="skills-search-box">
            <i data-lucide="search"></i>
            <input type="text" id="skillSearchInput" placeholder="Filter skills (e.g. 'Metasploit', 'Python', 'Linux', 'SQL')..." autocomplete="off" />
          </div>
        </div>

        <div class="skills-grid">
          ${technicalSkills.map(cat => `
            <div class="skill-category-card glass-card">
              <div class="skill-category-header">
                <div class="skill-category-icon">
                  <i data-lucide="${cat.icon}"></i>
                </div>
                <h3>${cat.category}</h3>
              </div>

              <div class="skill-items-list">
                ${cat.skills.map(s => `
                  <div class="skill-item" data-name="${s.name.toLowerCase()}">
                    <div class="skill-info">
                      <span class="skill-name">${s.name}</span>
                      <span class="skill-level">${s.level}%</span>
                    </div>
                    <div class="skill-bar-track">
                      <div class="skill-bar-fill" style="width: ${s.level}%;"></div>
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </section>
  `;

  // Search Filter
  const input = container.querySelector('#skillSearchInput');
  const skillItems = container.querySelectorAll('.skill-item');

  if (input) {
    input.addEventListener('input', (e) => {
      const q = e.target.value.toLowerCase().trim();
      skillItems.forEach(item => {
        const name = item.getAttribute('data-name');
        if (!q || name.includes(q)) {
          item.style.display = 'block';
        } else {
          item.style.display = 'none';
        }
      });
    });
  }
}
