'use client';

import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollSmoother } from 'gsap/ScrollSmoother';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * All scroll motion in one place. Everything is visible without it: this only adds
 * smooth scrolling, pinned folds and reveals when the visitor has not asked for less motion.
 */
export function Motion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger, ScrollSmoother);
    let smoother: ScrollSmoother | null = null;
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      document.documentElement.classList.add('js-motion');
      smoother = ScrollSmoother.create({
        wrapper: '#smooth-wrapper',
        content: '#smooth-content',
        smooth: 1.1,
        smoothTouch: false,
      });

      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
        ScrollTrigger.create({ trigger: el, start: 'top 85%', once: true, onEnter: () => el.classList.add('in') });
      });

      return () => {
        smoother?.kill();
        smoother = null;
        document.documentElement.classList.remove('js-motion');
      };
    });

    mm.add('(prefers-reduced-motion: no-preference) and (min-width: 810px)', () => {
      // the proof fold: the rank grows into the screen
      gsap
        .timeline({ scrollTrigger: { trigger: '.proof', start: 'top top', end: '+=120%', pin: true, scrub: 0.6 } })
        .from('.proof-figure', { scale: 0.3, opacity: 0, ease: 'none' })
        .from('.proof-line', { yPercent: 140, opacity: 0, stagger: 0.2, ease: 'none' }, '<0.35');

      // the services fold: each discipline comes into focus in turn
      gsap
        .timeline({ scrollTrigger: { trigger: '.sfold', start: 'top top', end: '+=140%', pin: true, scrub: 0.6 } })
        .from('.sfold-w', { filter: 'blur(14px)', opacity: 0.12, stagger: 0.35, ease: 'none' });

      // the work pile: tiles drop in and settle at their tilt
      gsap
        .timeline({ scrollTrigger: { trigger: '.wstrip', start: 'top top', end: '+=180%', pin: true, scrub: 0.6 } })
        .from('.wtile', {
          yPercent: 170,
          rotation: (i: number) => (i % 2 ? 22 : -22),
          stagger: 0.3,
          ease: 'power2.out',
        });

      // the hire stage: lines slide in from alternate sides
      gsap.utils.toArray<HTMLElement>('.hli-line').forEach((line, i) => {
        gsap.from(line, {
          xPercent: i % 2 ? 70 : -70,
          ease: 'none',
          scrollTrigger: { trigger: '.hli', start: 'top bottom', end: 'top 15%', scrub: 0.6 },
        });
      });
    });

    // in-page links scroll through the smoother, so pinned folds stay in step
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('a[href^="#"]');
      if (!a) return;
      const hash = a.getAttribute('href') ?? '';
      const target = hash === '#top' ? document.body : document.querySelector<HTMLElement>(hash);
      if (!target) return;
      e.preventDefault();
      if (smoother) smoother.scrollTo(hash === '#top' ? 0 : target, true, 'top top');
      else if (hash === '#top') window.scrollTo({ top: 0 });
      else target.scrollIntoView();
      history.replaceState(null, '', hash);
    };
    document.addEventListener('click', onClick);

    return () => {
      document.removeEventListener('click', onClick);
      mm.revert();
    };
  }, []);

  return null;
}
