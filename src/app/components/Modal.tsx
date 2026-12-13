'use client';

import { useEffect, useId, useRef } from 'react';
import { FiX } from 'react-icons/fi';
import type { ModalProps } from '@/types';

export default function Modal({ isOpen, onClose, children, title }: ModalProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const heading = useId();

  useEffect(() => {
    const element = dialog.current;
    if (!element || !isOpen) return;
    element.showModal();
    return () => element.close();
  }, [isOpen]);

  return (
    <dialog
      ref={dialog}
      aria-labelledby={heading}
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="dialog-body">
        <div className="section-heading">
          <h2 id={heading}>{title}</h2>
          <button className="close" onClick={onClose} aria-label="Close dialog"><FiX aria-hidden /></button>
        </div>
        {isOpen && children}
      </div>
    </dialog>
  );
}
