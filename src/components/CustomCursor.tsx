import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

/* Translucent brand-cyan cursor: a solid dot that tracks the pointer 1:1,
   plus a translucent glowing ring that trails on a spring and grows over
   interactive elements. Only active on precision pointers (mouse/trackpad). */
export const CustomCursor = () => {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 280, damping: 26, mass: 0.6 });
  const ringY = useSpring(y, { stiffness: 280, damping: 26, mass: 0.6 });

  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [pressed, setPressed] = useState(false);

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    setEnabled(true);
    document.documentElement.classList.add('has-custom-cursor');

    const onMove = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
      const target = e.target as Element | null;
      setHovering(!!target?.closest?.('a, button, input, select, textarea, [role="button"], label'));
    };
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);
    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    document.documentElement.addEventListener('mouseleave', onLeave);
    document.documentElement.addEventListener('mouseenter', onEnter);

    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      document.documentElement.removeEventListener('mouseleave', onLeave);
      document.documentElement.removeEventListener('mouseenter', onEnter);
    };
  }, [x, y]);

  if (!enabled) return null;

  return (
    <>
      {/* Trailing translucent ring */}
      <motion.div
        aria-hidden="true"
        className="fixed top-0 left-0 z-[9998] pointer-events-none w-10 h-10 -ml-5 -mt-5 rounded-full bg-brand-400/15 border border-brand-400/50 backdrop-blur-[1.5px] shadow-[0_0_22px_rgba(34,211,238,0.35)]"
        style={{ x: ringX, y: ringY }}
        animate={{
          scale: pressed ? 0.75 : hovering ? 2 : 1,
          opacity: visible ? 1 : 0,
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 22 }}
      />
      {/* Center dot */}
      <motion.div
        aria-hidden="true"
        className="fixed top-0 left-0 z-[9999] pointer-events-none w-2 h-2 -ml-1 -mt-1 rounded-full bg-brand-400/90 shadow-[0_0_10px_rgba(34,211,238,0.8)]"
        style={{ x, y }}
        animate={{ scale: pressed ? 1.6 : 1, opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.15 }}
      />
    </>
  );
};
