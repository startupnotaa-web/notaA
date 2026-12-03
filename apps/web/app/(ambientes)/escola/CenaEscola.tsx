'use client';

import { useEffect, useRef } from 'react';
import { carregarAnimacoesEscola } from './EscolaConectada';
import { FachadaEscola } from './FachadaEscola';
import styles from './fachada-escola.module.css';

export function CenaEscola() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let disposed = false;
    let revision = 0;
    let context: { revert: () => void } | undefined;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const start = () => {
      const current = ++revision;
      context?.revert();
      context = undefined;
      if (reduced.matches) return;
      carregarAnimacoesEscola()
        .then((gsap) => {
          if (disposed || current !== revision || reduced.matches) return;
          context = gsap.context(() => {
            gsap.from(el.querySelectorAll('[data-scene-piece]'), {
              y: 30,
              opacity: 0,
              duration: 1,
              stagger: 0.09,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: { trigger: el, start: 'top 95%', once: true },
            });
            const ink = el.querySelectorAll('[data-scene-ink]');
            const rooms = el.querySelectorAll('[data-campus-room]');
            if (rooms.length)
              gsap.from(rooms, {
                y: 12,
                opacity: 0,
                delay: 0.7,
                duration: 0.9,
                stagger: 0.14,
                ease: 'power3.out',
                clearProps: 'transform,opacity',
                scrollTrigger: { trigger: el, start: 'top 95%', once: true },
              });
            if (ink.length)
              gsap.from(ink, {
                strokeDashoffset: 1,
                duration: 1.8,
                stagger: 0.12,
                ease: 'power2.inOut',
                scrollTrigger: { trigger: el, start: 'top 95%', once: true },
              });
            gsap.to(el.querySelector('[data-scene-scroll]')!, {
              y: -18,
              ease: 'none',
              scrollTrigger: { trigger: el, start: 'top 15%', end: 'bottom top', scrub: 0.8 },
            });
          }, el);
        })
        .catch(() => {});
    };
    start();
    reduced.addEventListener('change', start);
    return () => {
      disposed = true;
      revision++;
      context?.revert();
      reduced.removeEventListener('change', start);
    };
  }, []);
  return (
    <div ref={root} className={styles.scene} role="group" aria-label="Escola ilustrada interativa">
      <div className={styles.sceneInner} data-scene-scroll>
        <FachadaEscola />
      </div>
    </div>
  );
}
