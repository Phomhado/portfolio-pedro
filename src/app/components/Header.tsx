'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useRef, useState } from 'react';
import { FiArrowUpRight, FiMenu } from 'react-icons/fi';
import { NAV_ITEMS } from '@/constants';
import ContactModal from './ContactModal';
import Modal from './Modal';

export default function Header() {
  const [panel, setPanel] = useState<'contact' | 'menu' | null>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const contactFromMenu = useRef(false);
  const pathname = usePathname();
  const close = () => setPanel(null);

  const links = (
    <nav aria-label="Main">
      {NAV_ITEMS.map(({ href, label }) => (
        <Link key={href} href={href} aria-current={pathname === href ? 'page' : undefined} onClick={close}>
          {label}
        </Link>
      ))}
      <button onClick={() => {
        contactFromMenu.current = panel === 'menu';
        setPanel('contact');
      }} aria-haspopup="dialog">
        contact <FiArrowUpRight aria-hidden />
      </button>
    </nav>
  );

  return (
    <header className="masthead">
      <Link className="brand" href="/" aria-label="pedroheoli.dev home">
        <span className="mark" aria-hidden />
        pedroheoli.dev
      </Link>
      {links}
      <button ref={menuButton} className="menu" onClick={() => setPanel('menu')} aria-haspopup="dialog">
        menu <FiMenu aria-hidden />
      </button>
      <Modal isOpen={panel === 'menu'} onClose={close} title="navigation">
        {links}
      </Modal>
      <ContactModal isOpen={panel === 'contact'} onClose={close} onAfterClose={() => {
        if (contactFromMenu.current) menuButton.current?.focus();
      }} />
    </header>
  );
}
