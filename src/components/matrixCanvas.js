export function initHeroCanvas(canvas) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let width, height;
  let animationFrameId;

  function resize() {
    width = canvas.width = canvas.parentElement.offsetWidth;
    height = canvas.height = canvas.parentElement.offsetHeight;
  }

  resize();
  window.addEventListener('resize', resize);

  // Matrix Rain Column setup
  const matrixChars = '0101010101010101010101010101010101010101010101010101010101010101010101010101010101010101010101010101010101010101';
  const fontSize = 14;
  const columns = Math.floor(width / fontSize);
  const drops = Array(columns).fill(1).map(() => Math.floor(Math.random() * -50));

  // Particle Node mesh setup
  const nodeCount = Math.min(Math.floor(width / 24), 55);
  const nodes = [];

  for (let i = 0; i < nodeCount; i++) {
    nodes.push({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.7,
      vy: (Math.random() - 0.5) * 0.7,
      radius: Math.random() * 2 + 1.5,
    });
  }

  let mouse = { x: -1000, y: -1000 };
  window.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  });

  function draw() {
    ctx.clearRect(0, 0, width, height);

    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    const matrixColor = isLight ? 'rgba(74, 110, 99, 0.12)' : 'rgba(210, 180, 140, 0.15)';
    const nodeColor = isLight ? 'rgba(74, 110, 99, 0.5)' : 'rgba(210, 180, 140, 0.5)';
    const lineBaseColor = isLight ? '74, 110, 99' : '210, 180, 140';

    // 1. Draw Slowed Matrix Rain Background (50% slower speed)
    ctx.fillStyle = matrixColor;
    ctx.font = `${fontSize}px 'JetBrains Mono', monospace`;

    for (let i = 0; i < drops.length; i += 2) {
      const char = matrixChars[Math.floor(Math.random() * matrixChars.length)];
      const x = i * fontSize;
      const y = Math.floor(drops[i]) * fontSize;

      ctx.fillText(char, x, y);

      if (y > height && Math.random() > 0.975) {
        drops[i] = 0;
      }
      drops[i] += 0.5; // Incremented by 0.5 for 50% slower matrix rain speed
    }

    // 2. Draw Interconnected Cyber Neural Node Grid
    for (let i = 0; i < nodes.length; i++) {
      const node = nodes[i];
      node.x += node.vx;
      node.y += node.vy;

      if (node.x < 0 || node.x > width) node.vx *= -1;
      if (node.y < 0 || node.y > height) node.vy *= -1;

      // Mouse interactive force
      const dx = mouse.x - node.x;
      const dy = mouse.y - node.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 130) {
        node.x -= (dx / dist) * 0.6;
        node.y -= (dy / dist) * 0.6;
      }

      ctx.beginPath();
      ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
      ctx.fillStyle = nodeColor;
      ctx.fill();

      // Draw Connection Lines
      for (let j = i + 1; j < nodes.length; j++) {
        const other = nodes[j];
        const ndx = other.x - node.x;
        const ndy = other.y - node.y;
        const nDist = Math.sqrt(ndx * ndx + ndy * ndy);

        if (nDist < 135) {
          const alpha = (1 - nDist / 135) * 0.22;
          ctx.beginPath();
          ctx.moveTo(node.x, node.y);
          ctx.lineTo(other.x, other.y);
          ctx.strokeStyle = `rgba(${lineBaseColor}, ${alpha})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }

    animationFrameId = requestAnimationFrame(draw);
  }

  draw();

  return () => {
    cancelAnimationFrame(animationFrameId);
    window.removeEventListener('resize', resize);
  };
}
