import { cvData } from '../data/cvData.js';

export function renderTerminal(container) {
  container.innerHTML = `
    <section id="terminal-section" class="section terminal-section">
      <div class="container">
        <div class="section-header">
          <span class="section-tag"><i data-lucide="terminal"></i> Kali Linux Simulator</span>
          <h2 class="section-title">Interactive <span>Cyber Security CLI</span></h2>
          <p class="section-subtitle">
            Experience Huzaifa's ethical hacking suite, security tools, and vulnerability assessments in a live interactive shell.
          </p>
        </div>

        <div class="terminal-wrapper glass-card">
          <div class="terminal-header">
            <div class="terminal-dots">
              <span class="dot dot-red"></span>
              <span class="dot dot-yellow"></span>
              <span class="dot dot-green"></span>
            </div>
            <div class="terminal-title">
              <i data-lucide="shield"></i> kali@huzaifa-security-lab:~ (zsh)
            </div>
            <div class="terminal-actions">
              <button class="term-btn" id="termClearBtn" title="Clear Output">Clear</button>
            </div>
          </div>

          <div class="terminal-body" id="terminalOutput">
            <div class="term-line term-welcome">
              [+] Cyber Security & Penetration Testing Environment v2.4 initialized.<br/>
              [+] Certified Ethical Hacking Labs (NIAIS Lahore & Mastercard Security).<br/>
              [+] Type <span class="term-highlight">help</span> to list available security commands or click the chips below.
            </div>
          </div>

          <div class="terminal-chips">
            <span class="chip-label">Quick Commands:</span>
            <button class="term-chip" data-cmd="whoami">whoami</button>
            <button class="term-chip" data-cmd="verify --all">verify --all</button>
            <button class="term-chip" data-cmd="badges">badges</button>
            <button class="term-chip" data-cmd="skills">skills</button>
            <button class="term-chip" data-cmd="projects">projects</button>
            <button class="term-chip" data-cmd="nmap">nmap -sV target</button>
            <button class="term-chip" data-cmd="hacks">hacks</button>
            <button class="term-chip" data-cmd="dvwa">dvwa-exploit</button>
            <button class="term-chip" data-cmd="experience">experience</button>
            <button class="term-chip" data-cmd="contact">contact</button>
          </div>

          <div class="terminal-input-row">
            <span class="prompt-user">huzaifa@kali-os:~$</span>
            <input type="text" id="terminalInput" class="terminal-input" placeholder="Type command (e.g., 'help', 'nmap', 'whoami')..." autocomplete="off" spellcheck="false" />
          </div>
        </div>
      </div>
    </section>
  `;

  const inputEl = document.getElementById('terminalInput');
  const outputEl = document.getElementById('terminalOutput');
  const clearBtn = document.getElementById('termClearBtn');
  const chips = container.querySelectorAll('.term-chip');

  function appendLine(text, type = 'output') {
    const line = document.createElement('div');
    line.className = `term-line term-${type}`;
    line.innerHTML = text;
    outputEl.appendChild(line);
    outputEl.scrollTop = outputEl.scrollHeight;
  }

  function handleCommand(cmdRaw) {
    const cmd = cmdRaw.trim().toLowerCase();
    if (!cmd) return;

    appendLine(`<span class="prompt-user">huzaifa@kali-os:~$</span> ${cmdRaw}`, 'cmd-echo');

    const [mainCmd, ...args] = cmd.split(' ');

    switch (mainCmd) {
      case 'help':
        appendLine(`
<span class="term-title">AVAILABLE KALI CLI COMMANDS:</span>
  • <span class="term-highlight">whoami</span>       : Profile summary & Security specialization
  • <span class="term-highlight">verify</span>       : Cryptographic verification of Credly digital badges
  • <span class="term-highlight">badges</span>       : View verified Credly digital credentials (Cisco, IBM, NASA)
  • <span class="term-highlight">skills</span>       : Cybersecurity & technical skill ratings
  • <span class="term-highlight">projects</span>     : List ethical hacking & security lab projects
  • <span class="term-highlight">nmap</span>         : Simulate network port enumeration & vulnerability scan
  • <span class="term-highlight">hacks</span>        : List demonstrated cyber attacks & preventions (MITM, XSS, etc.)
  • <span class="term-highlight">dvwa</span>         : Inspect DVWA web application exploitation logs
  • <span class="term-highlight">experience</span>   : View leadership & virtual security analyst roles
  • <span class="term-highlight">contact</span>      : Display direct contact details (Email, WhatsApp)
  • <span class="term-highlight">clear</span>        : Clear terminal output
        `);
        break;

      case 'verify':
        appendLine(`[+] Connecting to Credly PKI verification authority...`);
        appendLine(`[+] Querying certificate issuer endpoints [api.credly.com]...`);
        appendLine(`[+] Validating RSA 4096-bit public key signatures...`);
        appendLine(`<span class="term-title">[✓] CERTIFICATE VERIFICATION SUCCESSFUL (4/4):</span>`);
        appendLine(`  [1] <span class="term-highlight">Cisco Networking Academy</span>: Modern AI (ID: 9f0e9bca) -> <span style="color:#27C93F;">[AUTHENTICATED]</span>`);
        appendLine(`  [2] <span class="term-highlight">Cisco Networking Academy</span>: Python Essentials 1 (ID: 19be35c3) -> <span style="color:#27C93F;">[AUTHENTICATED]</span>`);
        appendLine(`  [3] <span class="term-highlight">IBM Skills Network</span>: Python for Data Science (ID: 99d23973) -> <span style="color:#27C93F;">[AUTHENTICATED]</span>`);
        appendLine(`  [4] <span class="term-highlight">NASA Open Science</span>: Open Science Essentials (ID: e804e2fd) -> <span style="color:#27C93F;">[AUTHENTICATED]</span>`);
        appendLine(`[+] Digest status: 100% Verified. No tamper or revocation detected.`);
        break;

      case 'whoami':
        appendLine(`
<span class="term-highlight">Hafiz Muhammad Huzaifa Farooq</span>
Role        : Cyber Security Analyst & AI Professional
Education   : A-Levels Computer Science @ Highbrow College (AS-Level: 1 A)
Leadership  : President of STEM Society @ Highbrow College
Badges      : 4 Verified Credly Credentials (Cisco AI, Cisco Python, IBM Data Science, NASA)
Certificates: Diploma in Cyber Security (NIAIS Lahore), Data Science (NIAIS), NodeBook ML
Special     : HIFZ-e-Quran Completed at Age 8 (80% WIFAQ Examinations)
Email       : mhuzaifa.farooq@outlook.com
WhatsApp    : +92 315 2344580
        `);
        break;

      case 'badges':
        appendLine(`
<span class="term-title">VERIFIED DIGITAL CREDENTIALS (CREDLY):</span>
  [1] <span class="term-highlight">Introduction to Modern AI</span> — Cisco Networking Academy
      • Issued: 11/27/2026 | ID: 9f0e9bca-ff1d-4e08-81c2-a581322d0d96
      • Verify: <a href="https://www.credly.com/earner/earned/badge/9f0e9bca-ff1d-4e08-81c2-a581322d0d96" target="_blank" class="term-link">credly.com/earner/earned/badge/9f0e9bca...</a>
  [2] <span class="term-highlight">Python Essentials 1</span> — Cisco Networking Academy
      • Issued: 11/27/2026 | ID: 19be35c3-2024-44ba-a700-78a0ba4c0c39
      • Verify: <a href="https://www.credly.com/earner/earned/badge/19be35c3-2024-44ba-a700-78a0ba4c0c39" target="_blank" class="term-link">credly.com/earner/earned/badge/19be35c3...</a>
  [3] <span class="term-highlight">Python for Data Science</span> — IBM Skills Network
      • Issued: 11/27/2026 | ID: 99d23973-c892-42b4-af5d-bc18394831d0
      • Verify: <a href="https://www.credly.com/earner/earned/badge/99d23973-c892-42b4-af5d-bc18394831d0" target="_blank" class="term-link">credly.com/earner/earned/badge/99d23973...</a>
  [4] <span class="term-highlight">NASA Open Science Essentials</span> — NASA Open Science
      • Issued: 11/27/2026 | ID: e804e2fd-173b-4faf-b690-312af7045ec7
      • Verify: <a href="https://www.credly.com/earner/earned/badge/e804e2fd-173b-4faf-b690-312af7045ec7" target="_blank" class="term-link">credly.com/earner/earned/badge/e804e2fd...</a>
        `);
        break;

      case 'skills':
        appendLine(`
<span class="term-title">TECHNICAL SECURITY & PROGRAMMING SKILLS:</span>
  [+] Ethical Hacking (White Hat)  : [██████████████████░░] 92%
  [+] Network Enumeration & MITM   : [█████████████████░░░] 90%
  [+] DVWA Exploitation (XSS, LFI) : [███████████████████░] 94%
  [+] Python & Algorithm Design    : [███████████████████░] 94%
  [+] Password Cracking (Hydra)   : [███████████████░░░░░] 85%
  [+] Linux CLI (Debian, Kali)     : [██████████████████░░] 92%
  [+] Metasploit & NetCat Shells   : [█████████████████░░░] 86%
        `);
        break;

      case 'projects':
        appendLine(`
<span class="term-title">CYBER SECURITY PROJECTS & LABS:</span>
  1. <span class="term-highlight">Hacking & Scamming Awareness Project</span> @ HPGS
     - Demonstrated threats & preventions on Kali Linux.
  2. <span class="term-highlight">DVWA Web Exploitation</span> @ Apache/XAMPP
     - Executed XSS, File Inclusion (LFI), & Metasploit Command Injection.
  3. <span class="term-highlight">Password Cracking & Forensics</span>
     - Hash cracking using Hydra, RainbowCrack, & HashCat.
  4. <span class="term-highlight">Mastercard Security Simulation</span> (Forage)
     - Phishing detection and security awareness gap analysis.
        `);
        break;

      case 'nmap':
        appendLine(`Starting Nmap 7.94 ( https://nmap.org ) at 2026-08-09 15:00 PKT`);
        appendLine(`Nmap scan report for huzaifa-security-node.local (192.168.1.105)`);
        appendLine(`Host is up (0.00042s latency).`);
        appendLine(`PORT     STATE SERVICE       VERSION`);
        appendLine(`22/tcp   open  ssh           OpenSSH 9.3p1 (Debian Linux)`);
        appendLine(`80/tcp   open  http          Apache httpd 2.4.57 ((Unix) OpenSSL/3.0.8)`);
        appendLine(`443/tcp  open  ssl/https     OpenSSL 3.0.8 (TLS v1.3 hardened)`);
        appendLine(`3306/tcp open  mysql         MySQL 8.0.33 (Database Admin)`);
        appendLine(`8080/tcp open  http-proxy    DVWA Vulnerability Lab Environment`);
        appendLine(`<span class="term-highlight">[+] Service detection complete. No critical unpatched CVEs found on production node.</span>`);
        break;

      case 'hacks':
        appendLine(`
<span class="term-title">DEMONSTRATED CYBER ATTACKS & COUNTERMEASURES:</span>
  ✔ <span class="term-highlight">Packet Sniffing</span>: Man-In-The-Middle (MITM)ARP Poisoning & Wireshark Analysis.
  ✔ <span class="term-highlight">Camera Access Exploitation</span>: Accessing target camera via bogus link delivery.
  ✔ <span class="term-highlight">Social Engineering</span>: Simulated Phishing vector awareness campaigns.
  ✔ <span class="term-highlight">Android Exploitation</span>: Open-Source 2023 payload testing & sandbox analysis.
  ✔ <span class="term-highlight">Network Enumeration</span>: Server metadata extraction from IP addresses & headers.
  ✔ <span class="term-highlight">DVWA File Deletion</span>: Custom HTML/PHP trigger execution via DVWA.
  ✔ <span class="term-highlight">Password Hash Cracking</span>: Executed dictionary & rainbow attacks with HashCat.
  ✔ <span class="term-highlight">Google Dorking</span>: Reconnaissance of public web cameras & exposed indices.
        `);
        break;

      case 'dvwa':
        appendLine(`[+] Connecting to http://localhost/dvwa ...`);
        appendLine(`[+] Session cookie authenticated as admin (Security Level: Low).`);
        appendLine(`[+] Testing XSS Payload: &lt;script&gt;alert('Vulnerability Verified')&lt;/script&gt; -> SUCCESS`);
        appendLine(`[+] Testing LFI Payload: page=../../../../etc/passwd -> EXPOSED`);
        appendLine(`[+] Executing Metasploit Command Injection listener on port 4444...`);
        appendLine(`<span class="term-highlight">[+] Meterpreter session 1 opened (192.168.1.105:4444 -> 192.168.1.110:52130)</span>`);
        break;

      case 'experience':
        appendLine(`
<span class="term-title">LEADERSHIP & WORK EXPERIENCE:</span>
  • <span class="term-highlight">Vice-President (STEM Society)</span> @ Highbrow College (Sep 24 - Jun 25)
    - Led 3 delegations for NASA Space Apps Challenge 2024.
    - Led EPSILON Science Olympiad team (1st in Robotics, 2nd in Voltaic).
  • <span class="term-highlight">Junior Data Scientist (Intern)</span> @ NodeBook (Sep 24 - Mar 26)
    - Built 9+ ML & Computer Vision models (Titanic, VGG16, Traffic Detection).
  • <span class="term-highlight">Cybersecurity Virtual Analyst</span> @ Mastercard (July 26)
    - Phishing threat analysis and security policy implementation.
  • <span class="term-highlight">Data Analytics Analyst</span> @ Deloitte Australia (July 26)
    - Forensic technology job simulation & Tableau dashboards.
        `);
        break;

      case 'contact':
        appendLine(`
<span class="term-title">DIRECT CONTACT CHANNELS:</span>
  📧 Email  : <a href="mailto:mhuzaifa.farooq@outlook.com" class="term-link">mhuzaifa.farooq@outlook.com</a>
  📱 Mobile : +92 315 2344580 / +92 349 7379849
  📍 Location: Karachi, Pakistan
        `);
        break;

      case 'clear':
        outputEl.innerHTML = '';
        appendLine(`[+] Terminal cleared.`);
        break;

      default:
        appendLine(`zsh: command not found: ${mainCmd}. Type <span class="term-highlight">help</span> for commands.`, 'error');
        break;
    }
  }

  if (inputEl) {
    inputEl.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const val = inputEl.value;
        inputEl.value = '';
        handleCommand(val);
      }
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      outputEl.innerHTML = '';
      appendLine(`[+] Terminal output cleared.`);
    });
  }

  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      const cmd = chip.getAttribute('data-cmd');
      if (cmd) handleCommand(cmd);
    });
  });
}
