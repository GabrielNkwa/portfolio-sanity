import React, { useEffect, useState } from 'react';

import { imageUrl } from '../data/portfolio';
import { Button, SectionHead, Skeleton, cx, useInView } from '../ui';
import Rocket from './Rocket';
import styles from './LaunchSchedule.module.css';

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Counts down to zero once `play` turns true. Reduced motion starts at zero.
const useCountdown = (from, play, step) => {
  const [n, setN] = useState(() => (reduced() ? 0 : from));
  useEffect(() => {
    if (!play || n === 0) return undefined;
    const timer = setTimeout(() => setN((v) => v - 1), step);
    return () => clearTimeout(timer);
  }, [play, n, step]);
  return n;
};

// The open slot: a ring that drains as it counts, then holds with the rocket inside it.
const NextLaunch = () => {
  const [ref, seen] = useInView();
  const n = useCountdown(10, seen, 450);
  return (
    <div ref={ref} className={cx(styles.next, n === 0 && styles.holding)}>
      <div className={styles.dial} aria-hidden="true">
        <svg viewBox="0 0 200 200">
          <circle className={styles.ticks} cx="100" cy="100" r="94" />
          <circle className={styles.drain} cx="100" cy="100" r="82" pathLength="1" style={{ strokeDashoffset: 1 - (seen ? n / 10 : 1) }} />
        </svg>
        {n > 0 ? <span className={styles.digits}>{n}</span> : <Rocket className={styles.parked} />}
      </div>
      <p className={styles.label}>Next launch</p>
      <h3 className={styles.payload}>Your product</h3>
      <p className={styles.note}>The countdown holds here until there is a brief.</p>
      <Button href="#contact" arrow>
        Book an intro call
      </Button>
    </div>
  );
};

// One mission. Its window counts down as it scrolls in, then shows the screen that launched.
const Mission = ({ work }) => {
  const [ref, seen] = useInView('0px 0px -10% 0px');
  const n = useCountdown(3, seen, 320);
  return (
    <li ref={ref} className={cx(styles.mission, seen && styles.seen, n === 0 && styles.up)}>
      <a href={`#p-${work.id}`}>
        <span className={styles.window} aria-hidden="true">
          {n > 0 && <span>{n}</span>}
          {n === 0 && (work.image ? <img src={imageUrl(work.image, 120)} alt="" /> : <Rocket className={styles.mini} />)}
        </span>
        <span className={styles.name}>{work.title}</span>
        <span className={styles.meta}>
          {work.tags.filter((t) => t !== work.kind).join(' · ') || work.kind}
          <span className={cx(work.link && styles.live)}>{work.link ? 'In orbit' : 'Shipped'}</span>
        </span>
      </a>
    </li>
  );
};

const LaunchSchedule = ({ status, works }) => {
  if (status === 'error') return null; // The projects section reports the failure.

  return (
    <section id="schedule" className={styles.section} aria-labelledby="schedule-title">
      <div className="container">
        <SectionHead id="schedule-title" title="Launch schedule">
          One open slot, then every mission that has already flown.
        </SectionHead>
        <NextLaunch />
        {!works.length ? (
          <Skeleton style={{ height: 320 }} />
        ) : (
          <ol className={styles.list}>
            {works.map((work) => (
              <Mission key={work.id} work={work} />
            ))}
          </ol>
        )}
      </div>
    </section>
  );
};

export default LaunchSchedule;
