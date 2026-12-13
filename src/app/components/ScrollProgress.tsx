'use client';

import { m, useScroll, useSpring } from 'framer-motion';
import { progressSpring } from '../motion/tokens';

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, progressSpring);

  return <m.div aria-hidden className="progress" style={{ scaleX }} />;
}
