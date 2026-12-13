export const ease = [0.22, 1, 0.36, 1] as const;

export const timing = {
  hover: 0.22,
  reveal: 0.44,
  hero: 0.54,
  stagger: 0.065,
  dialog: 0.24,
  exit: 0.18,
};

export const progressSpring = { stiffness: 240, damping: 35, mass: 0.35 };

export const dialogVariants = {
  entry: { opacity: 0.65, y: 10, scale: 0.985 },
  open: { opacity: 1, y: 0, scale: 1, transition: { duration: timing.dialog, ease } },
  exit: { opacity: 0, y: 5, scale: 0.99, transition: { duration: timing.exit, ease } },
};

export const previewVariants = {
  rest: { y: 0, scale: 1 },
  hover: { y: -2, scale: 1 },
  press: { y: 0, scale: 0.988 },
};

export const imageVariants = { rest: { scale: 1 }, hover: { scale: 1.035 }, press: { scale: 1.012 } };
