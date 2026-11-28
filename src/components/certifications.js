import { cvData } from '../data/cvData.js';

export function renderCertifications(container) {
  const { education, certifications } = cvData;

  container.innerHTML = `
    <section id="certifications-section" class="section certs-section">
      <div class="container">
        <div class="section-header">
          <span class="section-tag"><i data-lucide="graduation-cap"></i> Academics & Credentials</span>
          <h2 class="section-title">Education & <span>Professional Certifications</span></h2>
          <p class="section-subtitle">
            Formal Computer Science education alongside accredited specialization diplomas in Cybersecurity and Machine Learning.
          </p>
        </div>

        <div class="edu-certs-grid">
          <!-- Education Column -->
          <div class="edu-column">
            <h3 class="column-title"><i data-lucide="book-open"></i> Formal Education</h3>
            <div class="edu-cards-list">
              ${education.map(edu => `
                <div class="edu-card glass-card">
                  <div class="edu-card-header">
                    <span class="badge badge-gold">${edu.status}</span>
                  </div>
                  <h4 class="edu-degree">${edu.degree}</h4>
                  <h5 class="edu-institution">${edu.institution}</h5>

                  <ul class="edu-highlights">
                    ${edu.highlights.map(h => `<li><i data-lucide="check"></i> ${h}</li>`).join('')}
                  </ul>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Certifications Column -->
          <div class="certs-column">
            <h3 class="column-title"><i data-lucide="award"></i> Certified Diplomas</h3>
            <div class="certs-cards-list">
              ${certifications.map(cert => `
                <div class="cert-card glass-card">
                  <div class="cert-header">
                    <div class="cert-icon">
                      <i data-lucide="${cert.icon}"></i>
                    </div>
                    <div class="cert-meta">
                      <span class="cert-period">${cert.period}</span>
                      <h4 class="cert-title">${cert.title}</h4>
                    </div>
                  </div>
                  <h5 class="cert-issuer">${cert.issuer}</h5>
                  <p class="cert-description">${cert.description}</p>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}
