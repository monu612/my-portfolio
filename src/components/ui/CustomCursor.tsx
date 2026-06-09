'use client';

import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

export default function CustomCursor() {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 25, stiffness: 300, mass: 0.5 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);
  
  const dotSpringConfig = { damping: 20, stiffness: 400, mass: 0.2 };
  const dotXSpring = useSpring(useTransform(cursorX, x => x + 12), dotSpringConfig);
  const dotYSpring = useSpring(useTransform(cursorY, y => y + 12), dotSpringConfig);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX - 16);
      cursorY.set(e.clientY - 16);
    };

    const handleMouseEnter = () => setIsVisible(true);
    const handleMouseLeave = () => setIsVisible(false);

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isPointer = window.getComputedStyle(target).cursor === 'pointer';
      const isClickable = ['A', 'BUTTON'].includes(target.tagName);
      if (isPointer || isClickable || target.closest('a') || target.closest('button')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', moveCursor);
    document.documentElement.addEventListener('mouseenter', handleMouseEnter);
    document.documentElement.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('mouseover', handleMouseOver);
    
    // Hide default cursor
    document.body.style.cursor = 'none';

    // Show cursor on initial move
    const showOnMove = () => {
      setIsVisible(true);
      window.removeEventListener('mousemove', showOnMove);
    };
    window.addEventListener('mousemove', showOnMove);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      document.documentElement.removeEventListener('mouseenter', handleMouseEnter);
      document.documentElement.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('mousemove', showOnMove);
      document.body.style.cursor = 'auto';
    };
  }, [cursorX, cursorY]);

  // Don't render on server to avoid hydration mismatch
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  return (
    <>
      {/* Outer Circle */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-indigo-400 pointer-events-none z-[9999] mix-blend-screen"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          opacity: isVisible ? (isHovering ? 0 : 1) : 0,
          scale: isHovering ? 1.5 : 1,
        }}
      />
      {/* Inner Dot */}
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-cyan-300 pointer-events-none z-[9999] mix-blend-screen"
        style={{
          // Offset by 12px to center the 8x8 dot inside the 32x32 outer circle (16 - 4)
          // Wait, outer is 32x32, positioned at cursor - 16. Center is cursor.
          // Inner is 8x8. If x is set to cursor - 16, to center it, we add 12.
          // Let's modify moveCursor so x and y are the exact cursor pos, and we translate in css
          x: dotXSpring,
          y: dotYSpring,
          opacity: isVisible ? 1 : 0,
          scale: isHovering ? 3 : 1,
        }}
      />
    </>
  );
}
