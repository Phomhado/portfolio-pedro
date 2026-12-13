'use client';

import { animate, useReducedMotion } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { ease, timing } from './tokens';

const numberFormat = new Intl.NumberFormat('en-US');

export default function AnimatedCounter({ value }: { value: number }) {
  const reduce = useReducedMotion();
  const visual = useRef<HTMLSpanElement>(null);
  const previous = useRef(0);

  useEffect(() => {
    const element = visual.current;
    if (!element) return;
    if (reduce) {
      element.textContent = numberFormat.format(value);
      previous.current = value;
      return;
    }

    const control = animate(previous.current, value, {
      duration: timing.hero,
      ease,
      onUpdate: (current) => {
        previous.current = current;
        element.textContent = numberFormat.format(Math.round(current));
      },
    });
    return () => control.stop();
  }, [value, reduce]);

  return (
    <>
      <span className="sr-only">{numberFormat.format(value)}</span>
      <span ref={visual} aria-hidden>{numberFormat.format(value)}</span>
    </>
  );
}
