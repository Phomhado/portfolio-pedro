'use client';

import { AnimatePresence, m, useReducedMotion } from 'framer-motion';
import { useEffect, useId, useRef } from 'react';
import { FiX } from 'react-icons/fi';
import type { ModalProps } from '@/types';
import { dialogVariants } from '../motion/tokens';

export default function Modal({ isOpen, onClose, onAfterClose, children, title }: ModalProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const heading = useId();
  const reduce = useReducedMotion();

  useEffect(() => {
    if (isOpen && dialog.current && !dialog.current.open) {
      dialog.current.showModal();
      closeButton.current?.focus();
    }
    if (!isOpen && reduce) dialog.current?.close();
  }, [isOpen, reduce]);

  return (
    <dialog
      ref={dialog}
      aria-labelledby={heading}
      data-closing={!isOpen}
      onClose={onAfterClose}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <AnimatePresence onExitComplete={() => {
        if (!isOpen) dialog.current?.close();
      }}>
        {isOpen && (
          <m.div
            key="panel"
            className="dialog-body"
            variants={reduce ? undefined : dialogVariants}
            initial={reduce ? false : 'entry'}
            animate="open"
            exit="exit"
          >
            <div className="section-heading">
              <h2 id={heading}>{title}</h2>
              <button ref={closeButton} className="close" onClick={onClose} aria-label="Close dialog"><FiX aria-hidden /></button>
            </div>
            {children}
          </m.div>
        )}
      </AnimatePresence>
    </dialog>
  );
}
