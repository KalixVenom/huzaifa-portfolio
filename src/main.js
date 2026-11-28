import './style.css';
import { createIcons, icons } from 'lucide';

import { renderNavbar } from './components/navbar.js';
import { renderHero } from './components/hero.js';
import { renderTerminal } from './components/terminal.js';
import { renderDSSandbox } from './components/dsSandbox.js';
import { renderProjects } from './components/projects.js';
import { renderBadges } from './components/badges.js';
import { renderExperience } from './components/experience.js';
import { renderSkills } from './components/skills.js';
import { renderCertifications } from './components/certifications.js';
import { renderAchievements } from './components/achievements.js';
import { renderContact } from './components/contact.js';
import { renderFooter } from './components/footer.js';

// Application State
let activeTheme = localStorage.getItem('huzaifa_theme') || 'dark';
document.documentElement.setAttribute('data-theme', activeTheme);

// Toast Manager
function showToast(message) {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `
    <i data-lucide="info" style="color: var(--accent-gold);"></i>
    <span>${message}</span>
  `;
  container.appendChild(toast);

  createIcons({ icons });

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

// Modal Manager
function openModal(contentHtml) {
  const overlay = document.getElementById('globalModalOverlay');
  const body = document.getElementById('modalBody');
  if (overlay && body) {
    body.innerHTML = contentHtml;
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    createIcons({ icons });
  }
}

function closeModal() {
  const overlay = document.getElementById('globalModalOverlay');
  if (overlay) {
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  }
}

// Theme Toggle
function toggleTheme() {
  activeTheme = activeTheme === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', activeTheme);
  localStorage.setItem('huzaifa_theme', activeTheme);

  // Re-render Navbar to update theme icon
  const navContainer = document.getElementById('navbar-mount');
  if (navContainer) {
    renderNavbar(navContainer, activeTheme, toggleTheme);
    createIcons({ icons });
  }

  showToast(`Theme switched to ${activeTheme.toUpperCase()} Neutral Mode`);
}

// Main App Initialization
function initApp() {
  const app = document.getElementById('app');
  if (!app) return;

  app.innerHTML = `
    <div id="navbar-mount"></div>
    <main>
      <div id="hero-mount"></div>
      <div id="terminal-mount"></div>
      <div id="ds-sandbox-mount"></div>
      <div id="projects-mount"></div>
      <div id="badges-mount"></div>
      <div id="experience-mount"></div>
      <div id="skills-mount"></div>
      <div id="certs-mount"></div>
      <div id="achievements-mount"></div>
      <div id="contact-mount"></div>
    </main>
    <div id="footer-mount"></div>
  `;

  // Render Sub-components
  renderNavbar(document.getElementById('navbar-mount'), activeTheme, toggleTheme);
  renderHero(document.getElementById('hero-mount'));
  renderTerminal(document.getElementById('terminal-mount'));
  renderDSSandbox(document.getElementById('ds-sandbox-mount'));
  renderProjects(document.getElementById('projects-mount'), openModal);
  renderBadges(document.getElementById('badges-mount'), openModal, showToast);
  renderExperience(document.getElementById('experience-mount'));
  renderSkills(document.getElementById('skills-mount'));
  renderCertifications(document.getElementById('certs-mount'));
  renderAchievements(document.getElementById('achievements-mount'));
  renderContact(document.getElementById('contact-mount'), showToast);
  renderFooter(document.getElementById('footer-mount'));

  // Global Modal Listeners
  const closeBtn = document.getElementById('modalCloseBtn');
  const overlay = document.getElementById('globalModalOverlay');

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (overlay) {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  // Activate Lucide Icons across all rendered components
  createIcons({ icons });
}

// Run app init when DOM ready
document.addEventListener('DOMContentLoaded', initApp);
