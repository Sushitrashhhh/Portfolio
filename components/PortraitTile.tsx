'use client';

import type { CSSProperties } from 'react';
import { useEffect, useId, useRef, useState } from 'react';
import { ARMS, PHOTO } from './portraitArt';

const LABEL = 'Priyankar, arms crossed, with a doodled brown cat on his shoulder and blue octopus arms reaching out from behind him';

/** The photo with its doodles. `still` drops the hand-drawn wiggle (used in the menu). */
export function Portrait({ still = false, paused = false }: { still?: boolean; paused?: boolean }) {
  const filterId = `boil${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  const turb = useRef<SVGFETurbulenceElement>(null);

  // Re-seed the noise a few times a second so the ink lines "boil" like a hand-drawn loop.
  useEffect(() => {
    if (still || paused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let seed = 1;
    const id = window.setInterval(() => {
      seed = (seed % 6) + 1;
      turb.current?.setAttribute('seed', String(seed));
    }, 130);
    return () => window.clearInterval(id);
  }, [still, paused]);

  const boil = still ? undefined : `url(#${filterId})`;

  return (
    <svg className={`portrait${paused ? ' is-paused' : ''}`} viewBox="0 0 1000 640" role="img" aria-label={LABEL}>
      {!still && (
        <defs>
          <filter id={filterId} x="-5%" y="-5%" width="110%" height="110%">
            <feTurbulence ref={turb} type="fractalNoise" baseFrequency="0.03" numOctaves={2} seed={1} />
            <feDisplacementMap in="SourceGraphic" scale={3.2} />
          </filter>
        </defs>
      )}

      <g filter={boil}>
        {ARMS.map((arm, i) => (
          <g
            key={i}
            className="pt-arm"
            style={{ transformOrigin: `${arm.base[0]}px ${arm.base[1]}px`, '--dur': `${3.2 + (i % 4) * 0.55}s`, '--delay': `${-i * 0.7}s` } as CSSProperties}
          >
            <path className="pt-arm-skin" d={arm.d} />
            {arm.suckers.map(([x, y, r], k) => (
              <circle key={k} className="pt-sucker" cx={x} cy={y} r={r} />
            ))}
          </g>
        ))}
      </g>

      <image href="/brand/priyankar.png" x={PHOTO.x} y={PHOTO.y} width={PHOTO.width} height={PHOTO.height} />

      {/* the cat, perched on his shoulder and leaning in */}
      <g filter={boil}>
        <g transform="translate(377 66) rotate(6 65 143) scale(1.3)">
          <g className="pt-tail">
            <path className="pt-tail-ink" d="M22 103C4 106-9 124-4 144C0 158 15 157 13 146" />
            <path className="pt-tail-fur" d="M22 103C4 106-9 124-4 144C0 158 15 157 13 146" />
          </g>
          <path className="pt-fur" d="M20 110C10 86 18 60 50 58C82 60 90 86 80 110Z" />
          <ellipse className="pt-belly" cx="50" cy="93" rx="15" ry="13" />
          <path className="pt-fur" d="M25 36L21 6L43 21Z M57 21L79 6L75 36Z" />
          <path className="pt-ear" d="M27 30L25 14L37 22Z M63 22L75 14L73 30Z" />
          <path className="pt-fur" d="M22 52C18 30 30 18 50 18C70 18 82 30 78 52C76 66 62 72 50 72C38 72 24 66 22 52Z" />
          <path className="pt-line" d="M44 21L45 29M50 19L50 28M56 21L55 29" />
          <g className="pt-eyes">
            <ellipse cx="38" cy="45" rx="5" ry="6" />
            <ellipse cx="62" cy="45" rx="5" ry="6" />
            <circle className="pt-glint" cx="40" cy="43" r="1.8" />
            <circle className="pt-glint" cx="64" cy="43" r="1.8" />
          </g>
          <ellipse className="pt-blush" cx="29" cy="57" rx="5" ry="3" />
          <ellipse className="pt-blush" cx="71" cy="57" rx="5" ry="3" />
          <path className="pt-nose" d="M47 52L53 52L50 55.5Z" />
          <path className="pt-line pt-thin" d="M44 57Q47 61 50 57Q53 61 56 57" />
          <path className="pt-line pt-hair" d="M27 54L10 50M27 58L11 60M73 54L83 51M73 58L82 60" />
          <ellipse className="pt-fur" cx="39" cy="109" rx="9" ry="5" />
          <ellipse className="pt-fur" cx="61" cy="109" rx="9" ry="5" />
        </g>
      </g>
    </svg>
  );
}

/** The hero's centrepiece: the portrait on an accent-pink tile, with a pause for its motion. */
export function PortraitTile() {
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPaused(true);
  }, []);

  return (
    <figure className="hero-tile">
      <div className="hero-tile-frame">
        <Portrait paused={paused} />
      </div>
      <figcaption>
        <button type="button" className="micro tile-toggle" onClick={() => setPaused(!paused)} aria-pressed={paused}>
          [ {paused ? 'play' : 'pause'} ]
        </button>
      </figcaption>
    </figure>
  );
}
