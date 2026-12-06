'use client';

import type { CSSProperties } from 'react';
import { useEffect, useRef, useState } from 'react';
import { Portrait } from './PortraitTile';
import { Roll } from './Roll';

const RESUME_URL = 'https://drive.google.com/file/d/1cHR0VBa89xqoUbnsBkWa3HLdmQr659AV/view';

const links: [string, string][] = [
  ['home', '#top'],
  ['work', '#work'],
  ['about', '#about'],
  ['faq', '#faqs'],
  ['contact', '#hire'],
];

const socials: [string, string][] = [
  ['linkedin', 'https://linkedin.com/in/priyankar-majumdar'],
  ['github', 'https://github.com/Sushitrashhhh'],
  ['leetcode', 'https://leetcode.com/u/priyankar_majumdar'],
  ['resume', RESUME_URL],
  ['mail', 'mailto:priyankar.majumdar1206@gmail.com'],
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const burger = useRef<HTMLButtonElement>(null);
  const firstLink = useRef<HTMLAnchorElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    panel.current?.toggleAttribute('inert', !open);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    firstLink.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        burger.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    document.documentElement.classList.add('menu-open');
    return () => {
      document.removeEventListener('keydown', onKey);
      document.documentElement.classList.remove('menu-open');
    };
  }, [open]);

  return (
    <header id="site-nav" className={open ? 'is-open' : ''}>
      <nav className="nav-inner" aria-label="Main">
        <a className="nav-logo" href="#top" aria-label="Priyankar Majumdar, back to top" onClick={() => setOpen(false)}>
          priyankar
        </a>
        <button
          ref={burger}
          type="button"
          className="nav-burger"
          aria-expanded={open}
          aria-controls="nav-takeover"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
        </button>
      </nav>

      <div id="nav-takeover" ref={panel} className="nav-takeover" aria-hidden={!open}>
        <nav className="takeover-links" aria-label="Menu">
          {links.map(([label, href], li) => (
            <a
              key={label}
              ref={li === 0 ? firstLink : undefined}
              className="takeover-link"
              href={href}
              onClick={() => setOpen(false)}
              style={{ '--li': li } as CSSProperties}
            >
              <span className="sr-only">{label}</span>
              <span aria-hidden="true" className="takeover-chars">
                {Array.from(label).map((c, i) => (
                  <span className="ch" key={i} style={{ '--ci': i } as CSSProperties}>
                    {c}
                  </span>
                ))}
              </span>
            </a>
          ))}
        </nav>
        <div className="takeover-photo" aria-hidden="true">
          <Portrait still />
        </div>
        <ul className="takeover-social">
          {socials.map(([label, href]) => (
            <li key={label}>
              <a
                className="label"
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noreferrer' : undefined}
              >
                <Roll text={label} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
