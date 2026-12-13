'use client';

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
  const [open, setOpen] = useState(false);

  return (
    <>
      <button className="preview" aria-label={'Enlarge ' + title} aria-haspopup="dialog" onClick={() => setOpen(true)}>
        <Image src={image} alt={alt} sizes="(max-width: 760px) 85vw, (max-width: 1060px) 44vw, 470px" placeholder="blur" />
        <FiMaximize2 aria-hidden />
      </button>
      <Modal isOpen={open} onClose={() => setOpen(false)} title={title}>
        <div className="enlarged" tabIndex={0} role="region" aria-label={title}>
          <Image src={image} alt={alt} sizes="(max-width: 800px) 800px, 1200px" placeholder="blur" />
        </div>
      </Modal>
    </>
  );
}
