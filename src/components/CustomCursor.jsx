import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

/**
 * Desktop-only custom animated cursor with smooth spring lag and interactive target scaling.
 */
export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [cursorMode, setCursorMode] = useState('default'); // 'default' | 'pointer' | 'text'

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 320, damping: 28, mass: 0.45 });
  const ringY = useSpring(mouseY, { stiffness: 320, damping: 28, mass: 0.45 });

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine) and (hover: hover)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    if (!finePointer.matches || reducedMotion.matches) {
      return undefined;
    }

    setEnabled(true);
    document.body.classList.add('has-custom-cursor');

    const handleMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target;
      if (!target || !(target instanceof Element)) return;

      const interactive = target.closest('a, button, [role="button"], input, textarea, [data-magnetic]');
      if (interactive) {
        setCursorMode('pointer');
      } else if (target.closest('p, h1, h2, h3, span')) {
        setCursorMode('text');
      } else {
        setCursorMode('default');
      }
    };

    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
    };
  }, [mouseX, mouseY, visible]);

  if (!enabled) return null;

  const ringSize = cursorMode === 'pointer' ? 46 : cursorMode === 'text' ? 28 : 34;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden"
      style={{ opacity: visible ? 1 : 0, transition: 'opacity 0.2s ease' }}
    >
      {/* Outer glowing telemetry ring */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: ringSize,
          height: ringSize,
          borderColor:
            cursorMode === 'pointer'
              ? 'rgba(66, 232, 255, 0.85)'
              : 'rgba(155, 92, 255, 0.55)',
          backgroundColor:
            cursorMode === 'pointer'
              ? 'rgba(66, 232, 255, 0.08)'
              : 'rgba(155, 92, 255, 0.03)',
        }}
        transition={{ duration: 0.18 }}
        className="fixed top-0 left-0 rounded-full border backdrop-blur-[1px]"
      />

      {/* Precision core dot */}
      <motion.div
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: cursorMode === 'pointer' ? 0.65 : 1,
          backgroundColor: cursorMode === 'pointer' ? '#42E8FF' : '#FF77C8',
        }}
        className="fixed top-0 left-0 h-2 w-2 rounded-full shadow-[0_0_12px_rgba(66,232,255,0.9)]"
      />
    </div>
  );
}
