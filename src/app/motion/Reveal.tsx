'use client';

import { m, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';
import { ease, timing } from './tokens';

const elements = { div: m.div, article: m.article, section: m.section, h2: m.h2, p: m.p };

interface RevealProps {
  children?: ReactNode;
  as?: keyof typeof elements;
  id?: string;
  className?: string;
  decorative?: boolean;
  heroOrder?: number;
}

export default function Reveal({ children, as = 'div', heroOrder, decorative, ...props }: RevealProps) {
  const Component = elements[as];
  const reduce = useReducedMotion();
  const hero = heroOrder !== undefined;

  return (
    <Component
      {...props}
      aria-hidden={decorative || undefined}
      whileInView={reduce ? undefined : {
        y: [hero ? 12 : 14, 0],
        opacity: [0.94, 1],
        transition: {
          duration: hero ? timing.hero : timing.reveal,
          delay: hero ? heroOrder * timing.stagger : 0,
          ease,
        },
      }}
      viewport={{ once: true, amount: 'some' }}
    >
      {children}
    </Component>
  );
}
