import { useEffect, useState, useRef, useCallback } from 'react';

/**
 * Custom cursor with a cyan outer ring and yellow inner dot.
 * Adds a bubble particle trail and expands over interactive elements.
 */
export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    // Only enable on devices with a precise pointer
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    setEnabled(true);

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let rx = mx;
    let ry = my;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${mx}px, ${my}px) translate(-50%, -50%)`;
      }
      // bubble trail
      spawnBubble(mx, my);
    };

    const ringLoop = () => {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
      }
      raf = requestAnimationFrame(ringLoop);
    };
    raf = requestAnimationFrame(ringLoop);

    const onOver = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest('a, button, input, textarea, [data-cursor="hover"]')) {
        ringRef.current?.classList.add('hovering');
      }
    };
    const onOut = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest('a, button, input, textarea, [data-cursor="hover"]')) {
        ringRef.current?.classList.remove('hovering');
      }
    };

    const onClick = (e: MouseEvent) => {
      const r = document.createElement('span');
      r.className = 'ripple';
      const size = 24;
      r.style.width = r.style.height = `${size}px`;
      r.style.left = `${e.clientX - size / 2}px`;
      r.style.top = `${e.clientY - size / 2}px`;
      r.style.position = 'fixed';
      document.body.appendChild(r);
      setTimeout(() => r.remove(), 600);
    };

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseover', onOver);
    window.addEventListener('mouseout', onOut);
    window.addEventListener('click', onClick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseover', onOver);
      window.removeEventListener('mouseout', onOut);
      window.removeEventListener('click', onClick);
    };
  }, []);

  const spawnBubble = useCallback((x: number, y: number) => {
    if (Math.random() > 0.25) return;
    const b = document.createElement('span');
    const size = 4 + Math.random() * 6;
    b.style.cssText = `position:fixed;left:${x}px;top:${y}px;width:${size}px;height:${size}px;border-radius:50%;background:rgba(0,245,212,0.5);pointer-events:none;z-index:9998;transform:translate(-50%,-50%);transition:opacity 0.6s ease, transform 0.6s ease;`;
    document.body.appendChild(b);
    requestAnimationFrame(() => {
      b.style.opacity = '0';
      b.style.transform = `translate(-50%,-50%) translate(${(Math.random() - 0.5) * 30}px, ${10 + Math.random() * 20}px) scale(0.4)`;
    });
    setTimeout(() => b.remove(), 650);
  }, []);

  if (!enabled) return null;
  return (
    <>
      <div ref={ringRef} className="cursor-ring" />
      <div ref={dotRef} className="cursor-dot" />
    </>
  );
}
