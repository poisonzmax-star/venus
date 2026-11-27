import React, { useEffect, useRef, useState } from 'react';

/**
 * Non-Occluding Chrome Gazing Cursor Companion:
 * - Preserves crisp native pointer so text & buttons are NEVER hidden
 * - Free browse: compact 18px chrome sky-orange gazing satellite floats beside pointer (+20px, +20px)
 * - Hovering interactive targets: smoothly morphs into a hollow specular sky-orange ring framing the cursor, zero text occlusion!
 */
export const GazingBallCursor: React.FC = () => {
  const orbRef = useRef<HTMLDivElement | null>(null);
  const hoveringRef = useRef(false);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!finePointer) return;

    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      if (currentX < 0) {
        currentX = e.clientX;
        currentY = e.clientY;
      }
      targetX = e.clientX;
      targetY = e.clientY;
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const interactive = Boolean(
        target?.closest('a, button, input, [role="button"], [role="tab"], [data-interactive]')
      );
      hoveringRef.current = interactive;
      setHovering(interactive);
    };

    const onLeave = () => setVisible(false);

    const tick = () => {
      currentX += (targetX - currentX) * 0.22;
      currentY += (targetY - currentY) * 0.22;

      if (orbRef.current) {
        const size = orbRef.current.offsetWidth || 18;
        const offset = hoveringRef.current ? 0 : 18;
        orbRef.current.style.transform = `translate3d(${currentX + offset - size / 2}px, ${currentY + offset - size / 2}px, 0)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      cancelAnimationFrame(rafId);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      ref={orbRef}
      className={`gazing-cursor-orb ${hovering ? 'is-hovering' : ''}`}
      aria-hidden="true"
    />
  );
};
