import { useEffect } from 'react';

export function usePointerEffects() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const glow = document.createElement('div');
    glow.className = 'cursor-glow';
    document.body.appendChild(glow);

    const trail = Array.from({ length: 5 }, () => {
      const dot = document.createElement('span');
      dot.className = 'cursor-trail';
      document.body.appendChild(dot);
      return { element: dot, x: 0, y: 0 };
    });

    let targetX = 0;
    let targetY = 0;
    let frameId = 0;

    const onPointerMove = (event) => {
      targetX = event.clientX;
      targetY = event.clientY;
      glow.style.opacity = '1';

      const surface = event.target.closest(
        '.skill-card, .cert-card, .achievement-card, .project-card, .gh__card, .contact__info-card, .contact__form, .resume-banner, .repo-mini-card'
      );
      document.querySelectorAll('.pointer-active').forEach((element) => {
        if (element !== surface) element.classList.remove('pointer-active');
      });

      if (surface) {
        surface.classList.add('pointer-active');
        const rect = surface.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width;
        const y = (event.clientY - rect.top) / rect.height;
        surface.style.setProperty('--pointer-x', `${(x * 100).toFixed(1)}%`);
        surface.style.setProperty('--pointer-y', `${(y * 100).toFixed(1)}%`);
        surface.style.setProperty('--tilt-x', `${((x - 0.5) * 5).toFixed(2)}deg`);
        surface.style.setProperty('--tilt-y', `${((0.5 - y) * 5).toFixed(2)}deg`);
      }
    };

    const onPointerLeave = () => {
      glow.style.opacity = '0';
      document.querySelectorAll('.pointer-active').forEach((element) => {
        element.classList.remove('pointer-active');
        element.style.removeProperty('--tilt-x');
        element.style.removeProperty('--tilt-y');
      });
    };

    const animate = () => {
      glow.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;

      let leaderX = targetX;
      let leaderY = targetY;
      trail.forEach((dot, index) => {
        dot.x += (leaderX - dot.x) * (0.34 - index * 0.035);
        dot.y += (leaderY - dot.y) * (0.34 - index * 0.035);
        dot.element.style.transform =
          `translate3d(${dot.x}px, ${dot.y}px, 0) scale(${1 - index * 0.12})`;
        leaderX = dot.x;
        leaderY = dot.y;
      });

      frameId = window.requestAnimationFrame(animate);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.documentElement.addEventListener('mouseleave', onPointerLeave);
    frameId = window.requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      document.documentElement.removeEventListener('mouseleave', onPointerLeave);
      window.cancelAnimationFrame(frameId);
      glow.remove();
      trail.forEach((dot) => dot.element.remove());
    };
  }, []);
}
