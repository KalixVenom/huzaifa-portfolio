import { cvData } from '../data/cvData.js';

export function renderContact(container, showToast) {
  const { personal } = cvData;

  const linkedinSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="btn-icon-svg"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>`;

  container.innerHTML = `
    <section id="contact-section" class="section contact-section">
      <div class="container">
        <div class="section-header">
          <span class="section-tag"><i data-lucide="mail"></i> Get In Touch</span>
          <h2 class="section-title">Let's Connect & <span>Collaborate</span></h2>
          <p class="section-subtitle">
            Interested in cybersecurity consultations, AI research, or STEM initiatives? Send a direct message or connect via WhatsApp and LinkedIn.
          </p>
        </div>

        <div class="contact-grid">
          <!-- Info Column -->
          <div class="contact-info-col">
            <div class="info-card glass-card">
              <div class="info-icon"><i data-lucide="mail"></i></div>
              <div class="info-details">
                <span class="info-label">Direct Email</span>
                <a href="mailto:${personal.email}" class="info-value">${personal.email}</a>
              </div>
              <button class="btn-copy-icon" id="copyEmailBtn" title="Copy Email">
                <i data-lucide="copy"></i>
              </button>
            </div>

            <div class="info-card glass-card">
              <div class="info-icon"><i data-lucide="message-square"></i></div>
              <div class="info-details">
                <span class="info-label">WhatsApp & Phone</span>
                <a href="${personal.whatsapp}" target="_blank" rel="noopener noreferrer" class="info-value">${personal.phones[0]}</a>
              </div>
              <button class="btn-copy-icon" id="copyPhoneBtn" title="Copy Phone Number">
                <i data-lucide="copy"></i>
              </button>
            </div>

            <div class="info-card glass-card">
              <div class="info-icon" style="color: var(--accent-gold);">${linkedinSvg}</div>
              <div class="info-details">
                <span class="info-label">LinkedIn Profile</span>
                <a href="${personal.linkedin}" target="_blank" rel="noopener noreferrer" class="info-value">Huzaifa Farooq on LinkedIn</a>
              </div>
            </div>

            <div class="info-card glass-card">
              <div class="info-icon"><i data-lucide="map-pin"></i></div>
              <div class="info-details">
                <span class="info-label">Location</span>
                <span class="info-value">Karachi, Pakistan</span>
              </div>
            </div>

            <div class="socials-card glass-card">
              <h4>Direct Messaging Channels</h4>
              <div class="social-links-grid">
                <a href="${personal.whatsapp}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-social">
                  <i data-lucide="message-square"></i> WhatsApp Direct
                </a>
                <a href="${personal.linkedin}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-social">
                  ${linkedinSvg} LinkedIn Profile
                </a>
              </div>
            </div>
          </div>

          <!-- Form Column -->
          <div class="contact-form-col">
            <div class="contact-form-card glass-card">
              <h3><i data-lucide="send"></i> Send Message Directly to Outlook</h3>
              
              <form id="contactForm" class="contact-form">
                <div class="form-row">
                  <div class="form-group">
                    <label for="contactName">Your Name</label>
                    <input type="text" id="contactName" placeholder="e.g. Sarah Jenkins" required />
                  </div>
                  <div class="form-group">
                    <label for="contactEmail">Your Email</label>
                    <input type="email" id="contactEmail" placeholder="sarah@company.com" required />
                  </div>
                </div>

                <div class="form-group">
                  <label for="contactSubject">Subject / Topic</label>
                  <input type="text" id="contactSubject" placeholder="Cybersecurity Consultation / AI Project" required />
                </div>

                <div class="form-group">
                  <label for="contactMessage">Message</label>
                  <textarea id="contactMessage" rows="4" placeholder="Briefly describe your inquiry..." required></textarea>
                </div>

                <button type="submit" class="btn btn-primary btn-submit-message">
                  <span>Dispatch Message to Outlook Email</span>
                  <i data-lucide="send"></i>
                </button>
              </form>

              <div id="aiReplyBox" class="ai-reply-box" style="display: none;">
                <div class="ai-reply-header">
                  <i data-lucide="mail-check"></i>
                  <span>Outlook Dispatch Prepared</span>
                </div>
                <p id="aiReplyText"></p>
                <div class="ai-reply-actions" style="margin-top:12px; display:flex; gap:10px;">
                  <a id="openMailtoLink" href="#" class="btn btn-sm btn-primary" target="_blank">
                    <i data-lucide="external-link"></i> Launch Email App
                  </a>
                  <a href="${personal.whatsapp}" class="btn btn-sm btn-outline" target="_blank" rel="noopener noreferrer">
                    <i data-lucide="message-square"></i> Send via WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;

  // Copy Email
  const copyEmailBtn = container.querySelector('#copyEmailBtn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', () => {
      navigator.clipboard.writeText(personal.email);
      if (showToast) showToast('Email copied to clipboard: ' + personal.email);
    });
  }

  // Copy Phone
  const copyPhoneBtn = container.querySelector('#copyPhoneBtn');
  if (copyPhoneBtn) {
    copyPhoneBtn.addEventListener('click', () => {
      navigator.clipboard.writeText(personal.phones[0]);
      if (showToast) showToast('Phone number copied to clipboard: ' + personal.phones[0]);
    });
  }

  // Form Submit Simulation & Direct Outlook mailto Trigger
  const form = container.querySelector('#contactForm');
  const aiReplyBox = container.querySelector('#aiReplyBox');
  const aiReplyText = container.querySelector('#aiReplyText');
  const openMailtoLink = container.querySelector('#openMailtoLink');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = container.querySelector('#contactName').value;
      const email = container.querySelector('#contactEmail').value;
      const subject = container.querySelector('#contactSubject').value;
      const message = container.querySelector('#contactMessage').value;

      // Construct mailto link directly targeting Huzaifa's outlook email
      const mailtoUrl = `mailto:${personal.email}?subject=${encodeURIComponent('Portfolio Inquiry: ' + subject)}&body=${encodeURIComponent('Name: ' + name + '\nSender Email: ' + email + '\n\nMessage:\n' + message)}`;

      // Open mailto link
      window.location.href = mailtoUrl;

      if (showToast) showToast('Prepared email dispatch to mhuzaifa.farooq@outlook.com!');

      if (aiReplyBox && aiReplyText && openMailtoLink) {
        aiReplyBox.style.display = 'block';
        openMailtoLink.href = mailtoUrl;
        aiReplyText.textContent = `Your message from ${name} (${email}) has been formatted and addressed directly to mhuzaifa.farooq@outlook.com. If your mail client did not launch automatically, click the button below or contact via WhatsApp.`;
      }
    });
  }
}
