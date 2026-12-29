export function burstConfetti(x: number, y: number): void {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const colors = ['#741c28', '#a72d3d', '#d6a13d', '#f1cf78', '#fff1d1'];
  const count = 52;

  for (let i = 0; i < count; i++) {
    const bit = document.createElement('i');
    const angle = Math.random() * Math.PI * 2;
    const distance = 85 + Math.random() * 220;
    const cx = `${Math.cos(angle) * distance}px`;
    const cy = `${Math.sin(angle) * distance + 110}px`;
    const cr = `${-360 + Math.random() * 720}deg`;

    bit.className = 'confetti-bit';
    bit.style.left = `${x}px`;
    bit.style.top = `${y}px`;
    bit.style.background = colors[i % colors.length];
    bit.style.setProperty('--cx', cx);
    bit.style.setProperty('--cy', cy);
    bit.style.setProperty('--cr', cr);
    bit.style.animationDelay = `${Math.random() * 0.12}s`;

    document.body.appendChild(bit);
    window.setTimeout(() => bit.remove(), 1650);
  }
}
