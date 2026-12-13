'use client';

import { m, useReducedMotion } from 'framer-motion';
import { ease, imageVariants, previewVariants, timing } from '../motion/tokens';

import Image from 'next/image';
import { useState } from 'react';
import { FiMaximize2 } from 'react-icons/fi';
import Modal from './Modal';
import type { StaticImageData } from 'next/image';

interface PreviewProps {
  image: StaticImageData;
  title: string;
  alt: string;
}

export default function Preview({ image, title, alt }: PreviewProps) {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);

  return (
    <>
      <m.button
        initial={false}
        animate="rest"
        whileHover={reduce ? undefined : 'hover'}
        whileFocus={reduce ? undefined : 'hover'}
        whileTap={reduce ? undefined : 'press'}
        variants={previewVariants}
        transition={{ duration: timing.hover, ease }}
        className="preview" aria-label={'Enlarge ' + title} aria-haspopup="dialog" onClick={() => setOpen(true)}>
        <m.span className="preview-image" variants={imageVariants} transition={{ duration: timing.hover, ease }}>
          <Image src={image} alt={alt} sizes="(max-width: 760px) 85vw, (max-width: 1060px) 44vw, 470px" placeholder="blur" />
        </m.span>
        <FiMaximize2 aria-hidden />
      </m.button>
      <Modal isOpen={open} onClose={() => setOpen(false)} title={title}>
        <div className="enlarged" tabIndex={0} role="region" aria-label={title}>
          <Image src={image} alt={alt} sizes="(max-width: 800px) 800px, 1200px" placeholder="blur" />
        </div>
      </Modal>
    </>
  );
}
