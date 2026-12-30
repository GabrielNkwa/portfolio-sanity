import React, { useEffect, useRef, useState } from 'react';

import { cx } from '../ui';
import Rocket from './Rocket';
import styles from './Altimeter.module.css';

// Listed from the top of the gauge down; the page climbs from the bottom stop to the top one.
const STOPS = [
  { id: 'contact', label: 'Orbit' },
  { id: 'work', label: 'Payloads' },
  { id: 'experience', label: 'Flight log' },
  { id: 'about', label: 'Crew' },
  { id: 'schedule', label: 'Schedule' },
  { id: 'top', label: 'Launch pad' },
];

// Scrolling down the page is a climb: the rocket rises as the visitor goes.
const Altimeter = () => {
  const ref = useRef(null);
  const [active, setActive] = useState('top');

  useEffect(() => {
    let frame = 0;
    const read = () => {
      frame = 0;
      const line = window.innerHeight * 0.4;
      // Each section owns an equal slice of the gauge, so the rocket meets its label.
      const tops = [...STOPS].reverse().map(({ id }) => {
        const el = document.getElementById(id);
        return el ? el.getBoundingClientRect().top + window.scrollY : Infinity;
      });
      const at = window.scrollY + line;
      let i = 0;
      while (i < tops.length - 1 && at >= tops[i + 1]) i += 1;
      const end = tops[i + 1] ?? document.documentElement.scrollHeight;
      const within = window.scrollY === 0 ? 0 : Math.min(1, Math.max(0, (at - tops[i]) / (end - tops[i] || 1)));
      const atEnd = window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      const last = tops.length - 1;
      const p = atEnd ? 1 : Math.min(1, (i + within) / last);
      ref.current?.style.setProperty('--p', p.toFixed(4));
      setActive(STOPS[last - (atEnd ? last : i)].id);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(read);
    };
    read();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <nav ref={ref} className={styles.gauge} aria-label="Page altitude">
      <span className={styles.line} aria-hidden="true" />
      <Rocket className={styles.rocket} />
      <ol>
        {STOPS.map(({ id, label }) => (
          <li key={id}>
            <a href={`#${id}`} className={cx(active === id && styles.on)} aria-current={active === id ? 'true' : undefined}>
              <span>{label}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default Altimeter;
