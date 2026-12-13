'use client';

import { FiArrowUpRight } from 'react-icons/fi';
import { CONTACT_INFO } from '@/constants';
import Modal from './Modal';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAfterClose?: () => void;
}

export default function ContactModal(props: ContactModalProps) {
  return (
    <Modal {...props} title="get in touch">
      {CONTACT_INFO.map(({ type, href, value, icon: Icon }) => (
        <a className="contact-link" key={type} href={href}>
          <Icon aria-hidden />{value}<FiArrowUpRight aria-hidden />
        </a>
      ))}
    </Modal>
  );
}
