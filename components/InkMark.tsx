'use client';

import { useEffect, useId, useRef } from 'react';

/** A hand-inked phrase for the footer: brush lettering plus a swoosh, with the same "boil" as the portrait doodles. */
export function InkMark({ text }: { text: string }) {
  const filterId = `ink${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  const turb = useRef<SVGFETurbulenceElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let seed = 1;
    const id = window.setInterval(() => {
      seed = (seed % 6) + 1;
      turb.current?.setAttribute('seed', String(seed));
    }, 140);
    return () => window.clearInterval(id);
  }, []);

  return (
    <svg className="ink-mark" viewBox="0 0 880 250" role="img" aria-label={text}>
      <defs>
        <filter id={filterId} x="-4%" y="-8%" width="108%" height="116%">
          <feTurbulence ref={turb} type="fractalNoise" baseFrequency="0.04" numOctaves={2} seed={1} />
          <feDisplacementMap in="SourceGraphic" scale={4} />
        </filter>
      </defs>
      <g filter={`url(#${filterId})`}>
        <text className="ink-mark__text" x="14" y="168">
          {text}
        </text>
        <path className="ink-mark__swoosh" d="M24 214C190 196 420 190 610 200C700 205 770 214 836 226" />
      </g>
    </svg>
  );
}
