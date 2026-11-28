import { cvData } from '../data/cvData.js';

export function renderBadges(container, openModal, showToast) {
  const { digitalBadges } = cvData;

  const credlyLogoSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15-5-5 1.41-1.41L11 14.17l7.59-7.59L20 8l-9 9z"/></svg>`;

  container.innerHTML = `
    <section id="badges-section" class="section badges-section">
      <div class="container">
        <div class="section-header">
          <span class="section-tag"><i data-lucide="award"></i> Credly Verified</span>
          <h2 class="section-title">Verified Digital <span>Badges & Credentials</span></h2>
          <p class="section-subtitle">
            Authentic industry certifications independently authenticated and issued by Cisco Networking Academy, IBM, and NASA on Credly.
          </p>
        </div>

        <div class="badges-filters">
          <button class="badge-filter-btn active" data-category="all">All Credentials (${digitalBadges.length})</button>
          <button class="badge-filter-btn" data-category="Artificial Intelligence">Artificial Intelligence</button>
          <button class="badge-filter-btn" data-category="Python & Software">Python & Software</button>
          <button class="badge-filter-btn" data-category="Data Science">Data Science</button>
          <button class="badge-filter-btn" data-category="Open Science">Open Science</button>
        </div>

        <div class="badges-grid" id="badgesGrid">
          ${digitalBadges.map(badge => `
            <div class="badge-card glass-card glass-card-interactive" data-category="${badge.category}" data-id="${badge.id}">
              <div class="badge-card-glow" style="--badge-accent: ${badge.color};"></div>
              
              <div class="badge-card-header">
                <span class="badge badge-cyber">
                  <i data-lucide="check-circle-2"></i> ${badge.issuerShort}
                </span>
                <span class="credly-verified-pill">
                  ${credlyLogoSvg} Verified on Credly
                </span>
              </div>

              <div class="badge-visual-container">
                <div class="badge-img-frame">
                  <img src="${badge.image}" alt="${badge.title}" class="badge-image" loading="lazy" />
                </div>
              </div>

              <div class="badge-content">
                <div class="badge-meta-top">
                  <span class="badge-category-tag">${badge.category}</span>
                  <span class="badge-issue-date"><i data-lucide="calendar"></i> ${badge.issueDate}</span>
                </div>

                <h3 class="badge-title">${badge.title}</h3>
                <h4 class="badge-issuer-name">${badge.issuer}</h4>

                <p class="badge-summary">${badge.summary}</p>

                <div class="badge-credential-row">
                  <div class="cred-id-group" title="Click to copy Credential ID">
                    <span class="cred-label">Credential ID:</span>
                    <code class="cred-code">${badge.credentialId.substring(0, 14)}...</code>
                    <button class="btn-copy-cred" data-cred="${badge.credentialId}" title="Copy Credential ID" aria-label="Copy Credential ID">
                      <i data-lucide="copy"></i>
                    </button>
                  </div>
                </div>

                <div class="badge-skills-wrap">
                  ${badge.skills.map(s => `<span class="tech-chip">${s}</span>`).join('')}
                </div>

                <div class="badge-card-actions">
                  <a href="${badge.url}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm btn-verify-credly">
                    <i data-lucide="external-link"></i>
                    <span>Verify on Credly</span>
                  </a>
                  <button class="btn btn-outline btn-sm btn-inspect-badge" data-id="${badge.id}">
                    <i data-lucide="eye"></i>
                    <span>Details</span>
                  </button>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </section>
  `;

  // Filter Buttons
  const filterBtns = container.querySelectorAll('.badge-filter-btn');
  const badgeCards = container.querySelectorAll('.badge-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const cat = btn.getAttribute('data-category');
      badgeCards.forEach(card => {
        const cardCat = card.getAttribute('data-category');
        if (cat === 'all' || cardCat === cat) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(15px)';
          setTimeout(() => { card.style.display = 'none'; }, 250);
        }
      });
    });
  });

  // Copy Credential ID Buttons
  const copyBtns = container.querySelectorAll('.btn-copy-cred');
  copyBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = btn.getAttribute('data-cred');
      if (id) {
        navigator.clipboard.writeText(id);
        if (showToast) showToast(`Credential ID copied: ${id.substring(0, 18)}...`);
      }
    });
  });

  // 3D Tilt Effect on Badge Cards
  badgeCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -5;
      const rotateY = ((x - centerX) / centerX) * 5;
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)';
    });
  });

  // Modal Inspection Function
  function openBadgeModal(id) {
    const badge = digitalBadges.find(b => b.id === id);
    if (!badge || !openModal) return;

    openModal(`
      <div class="modal-badge-content">
        <div class="modal-badge-header">
          <div class="modal-badge-img-frame">
            <img src="${badge.image}" alt="${badge.title}" class="modal-badge-img" />
          </div>
          <div class="modal-badge-meta">
            <span class="badge badge-cyber" style="margin-bottom:8px;">
              ${credlyLogoSvg} Credly Authenticated Credential
            </span>
            <h2 class="modal-badge-title">${badge.title}</h2>
            <h4 class="modal-badge-issuer">${badge.issuer}</h4>
            <div class="modal-badge-date"><i data-lucide="calendar"></i> Issue Date: <strong>${badge.issueDate}</strong></div>
          </div>
        </div>

        <p class="modal-badge-desc">${badge.summary}</p>

        <div class="modal-cred-id-block">
          <span class="modal-cred-label">Official Credential ID:</span>
          <div class="modal-cred-code-row">
            <code>${badge.credentialId}</code>
            <button class="btn btn-sm btn-outline btn-modal-copy-id" data-id="${badge.credentialId}">
              <i data-lucide="copy"></i> Copy ID
            </button>
          </div>
        </div>

        <div class="modal-section-block">
          <h4><i data-lucide="check-circle-2"></i> Verified Skills & Competencies</h4>
          <div class="project-tech-chips" style="margin-top: 8px;">
            ${badge.skills.map(s => `<span class="tech-chip tech-chip-lg">${s}</span>`).join('')}
          </div>
        </div>

        <div class="modal-badge-footer-actions" style="margin-top: 28px; display: flex; gap: 14px; flex-wrap: wrap;">
          <a href="${badge.url}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
            <i data-lucide="external-link"></i>
            <span>View Public Credly Verification</span>
          </a>
        </div>
      </div>
    `);

    // Attach copy listener inside modal
    setTimeout(() => {
      const modalCopyBtn = document.querySelector('.btn-modal-copy-id');
      if (modalCopyBtn) {
        modalCopyBtn.addEventListener('click', () => {
          const credId = modalCopyBtn.getAttribute('data-id');
          if (credId) {
            navigator.clipboard.writeText(credId);
            if (showToast) showToast(`Credential ID copied: ${credId}`);
          }
        });
      }
    }, 50);
  }

  // Inspect Buttons
  const inspectBtns = container.querySelectorAll('.btn-inspect-badge');
  inspectBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = btn.getAttribute('data-id');
      openBadgeModal(id);
    });
  });

  // Clicking on card triggers modal (unless clicking direct link or copy)
  badgeCards.forEach(card => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('a') || e.target.closest('.btn-copy-cred')) return;
      const id = card.getAttribute('data-id');
      openBadgeModal(id);
    });
  });
}
