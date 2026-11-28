import { cvData } from '../data/cvData.js';

export function renderProjects(container, openModal) {
  const { projects } = cvData;

  const getVerifiedBadgeTag = (id) => {
    switch (id) {
      case 'vgg16-vision':
        return '<span class="project-verified-tag cisco-ai"><i data-lucide="award"></i> Verified by Cisco Modern AI</span>';
      case 'titanic-prediction':
        return '<span class="project-verified-tag ibm-ds"><i data-lucide="award"></i> Verified by IBM Data Science</span>';
      case 'nautilus-code':
        return '<span class="project-verified-tag cisco-py"><i data-lucide="award"></i> Verified by Cisco Python 1</span>';
      case 'netflix-f1-analytics':
        return '<span class="project-verified-tag ibm-ds"><i data-lucide="award"></i> Verified by IBM Data Science</span>';
      case 'jigsaw-rules':
        return '<span class="project-verified-tag cisco-ai"><i data-lucide="award"></i> Verified by Cisco Modern AI</span>';
      case 'cyber-awareness':
      case 'dvwa-lab':
        return '<span class="project-verified-tag niais"><i data-lucide="shield-check"></i> NIAIS Cyber Security Lab</span>';
      default:
        return '';
    }
  };

  container.innerHTML = `
    <section id="projects-section" class="section projects-section">
      <div class="container">
        <div class="section-header">
          <span class="section-tag"><i data-lucide="folder-git-2"></i> Applied Technical Matrix</span>
          <h2 class="section-title">Featured <span>Engineering & Security Projects</span></h2>
          <p class="section-subtitle">
            Explore cybersecurity vulnerability labs, deep learning neural networks, and algorithmic engines backed by verified Cisco & IBM industry credentials.
          </p>
        </div>

        <div class="project-filters">
          <button class="filter-btn active" data-category="all">All Projects</button>
          <button class="filter-btn" data-category="Cybersecurity">Cybersecurity & Ethical Hacking</button>
          <button class="filter-btn" data-category="Data Science">Data Science & ML</button>
          <button class="filter-btn" data-category="Python">Python Engineering</button>
        </div>

        <div class="projects-grid" id="projectsGrid">
          ${projects.map(p => `
            <div class="project-card glass-card glass-card-interactive" data-category="${p.category}" data-id="${p.id}">
              <div class="project-card-header">
                <span class="badge ${p.category === 'Cybersecurity' ? 'badge-cyber' : 'badge-gold'}">
                  ${p.badge}
                </span>
                <span class="project-category-text">${p.category}</span>
              </div>

              ${getVerifiedBadgeTag(p.id)}

              <h3 class="project-title">${p.title}</h3>
              <p class="project-summary">${p.summary}</p>

              <div class="project-tech-chips">
                ${p.tech.map(t => `<span class="tech-chip">${t}</span>`).join('')}
              </div>

              <div class="project-card-footer">
                <button class="btn btn-outline btn-sm btn-inspect" data-id="${p.id}">
                  <span>Inspect Tech Specs</span>
                  <i data-lucide="external-link"></i>
                </button>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </section>
  `;

  // Filter Logic
  const filterBtns = container.querySelectorAll('.filter-btn');
  const projectCards = container.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const cat = btn.getAttribute('data-category');
      projectCards.forEach(card => {
        const cardCat = card.getAttribute('data-category');
        if (cat === 'all' || cardCat === cat) {
          card.style.display = 'flex';
          setTimeout(() => { card.style.opacity = '1'; card.style.transform = 'translateY(0)'; }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(15px)';
          setTimeout(() => { card.style.display = 'none'; }, 300);
        }
      });
    });
  });

  // Modal inspection trigger
  const inspectBtns = container.querySelectorAll('.btn-inspect');
  inspectBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = btn.getAttribute('data-id');
      const proj = projects.find(p => p.id === id);
      if (proj && openModal) {
        openModal(`
          <div class="modal-project-content">
            <span class="badge ${proj.category === 'Cybersecurity' ? 'badge-cyber' : 'badge-gold'}" style="margin-bottom:12px;">
              ${proj.badge} • ${proj.category}
            </span>
            <h2 class="modal-project-title">${proj.title}</h2>
            
            <p class="modal-project-details">${proj.details}</p>

            <div class="modal-section-block">
              <h4><i data-lucide="check-circle-2"></i> Key Accomplishments & Highlights</h4>
              <ul class="modal-highlights-list">
                ${proj.highlights.map(h => `<li><i data-lucide="shield-check"></i> ${h}</li>`).join('')}
              </ul>
            </div>

            <div class="modal-section-block">
              <h4><i data-lucide="code"></i> Technologies & Tools Applied</h4>
              <div class="project-tech-chips" style="margin-top: 8px;">
                ${proj.tech.map(t => `<span class="tech-chip tech-chip-lg">${t}</span>`).join('')}
              </div>
            </div>
          </div>
        `);
      }
    });
  });

  // Also make clicking card open modal
  projectCards.forEach(card => {
    card.addEventListener('click', () => {
      const id = card.getAttribute('data-id');
      const proj = projects.find(p => p.id === id);
      if (proj && openModal) {
        openModal(`
          <div class="modal-project-content">
            <span class="badge ${proj.category === 'Cybersecurity' ? 'badge-cyber' : 'badge-gold'}" style="margin-bottom:12px;">
              ${proj.badge} • ${proj.category}
            </span>
            <h2 class="modal-project-title">${proj.title}</h2>
            
            <p class="modal-project-details">${proj.details}</p>

            <div class="modal-section-block">
              <h4><i data-lucide="check-circle-2"></i> Key Accomplishments & Highlights</h4>
              <ul class="modal-highlights-list">
                ${proj.highlights.map(h => `<li><i data-lucide="shield-check"></i> ${h}</li>`).join('')}
              </ul>
            </div>

            <div class="modal-section-block">
              <h4><i data-lucide="code"></i> Technologies & Tools Applied</h4>
              <div class="project-tech-chips" style="margin-top: 8px;">
                ${proj.tech.map(t => `<span class="tech-chip tech-chip-lg">${t}</span>`).join('')}
              </div>
            </div>
          </div>
        `);
      }
    });
  });
}
