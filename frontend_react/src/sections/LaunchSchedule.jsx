import React, { useEffect, useRef, useState } from 'react';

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

const clock = (n) => `T−00:${String(n).padStart(2, '0')}`;

// The open slot at the top of the schedule. It counts down, then holds for the visitor.
const NextLaunch = () => {
  const [ref, seen] = useInView();
  const n = useCountdown(10, seen, 450);
  return (
    <div ref={ref} className={cx(styles.next, n === 0 && styles.holding)}>
      <div className={styles.pad} aria-hidden="true">
        <Rocket className={styles.parked} />
        <span className={styles.tower} />
        <span className={styles.steam} />
      </div>
      <div>
        <p className={styles.label}>Next launch</p>
        <h3 className={styles.payload}>Your product</h3>
        <p className={styles.note}>The pad is clear. The countdown holds here until there is a brief.</p>
      </div>
      <div className={styles.count}>
        <p className={styles.digits} aria-hidden="true">
          {clock(n)}
        </p>
        <p className={styles.hold}>{n === 0 ? 'Holding for your brief' : 'Counting down'}</p>
        <Button href="#contact" arrow>
          Book an intro call
        </Button>
      </div>
    </div>
  );
};

// One mission. It runs a short countdown as it scrolls in, then lifts off to its status.
const Mission = ({ work, number }) => {
  const [ref, seen] = useInView('0px 0px -12% 0px');
  const n = useCountdown(3, seen, 320);
  const up = n === 0;
  return (
    <li ref={ref} className={cx(styles.mission, seen && styles.seen, up && styles.up)}>
      <a href={`#p-${work.id}`}>
        <span className={styles.number}>GN-{String(number).padStart(2, '0')}</span>
        <span className={styles.name}>{work.title}</span>
        <span className={styles.vehicle}>
          <small>Vehicle</small>
          {work.tags.filter((t) => t !== work.kind).join(' · ') || work.kind}
        </span>
        <span className={styles.orbit}>
          <small>Destination</small>
          {work.kind === 'Mobile' ? 'Mobile orbit' : 'Web orbit'}
        </span>
        <span className={cx(styles.status, work.link && styles.live)}>{up ? (work.link ? 'In orbit' : 'Shipped') : clock(n)}</span>
      </a>
    </li>
  );
};

// A rocket that descends the rail beside the schedule as the visitor scrolls through it.
const useFlight = (count) => {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    let frame = 0;
    const read = () => {
      frame = 0;
      const box = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (window.innerHeight * 0.6 - box.top) / box.height));
      el.style.setProperty('--p', p.toFixed(4));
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
  }, [count]);
  return ref;
};

const LaunchSchedule = ({ status, works }) => {
  const flight = useFlight(works.length);
  if (status === 'error') return null; // The projects section reports the failure.

  return (
    <section className={styles.section} aria-labelledby="schedule-title">
      <div className="container">
        <SectionHead id="schedule-title" title="Launch schedule">
          One open slot, then every mission that has already flown. Choose one to see the work.
        </SectionHead>
        <NextLaunch />
        {!works.length ? (
          <Skeleton style={{ height: 420 }} />
        ) : (
          <div ref={flight} className={styles.flight}>
            <div className={styles.rail} aria-hidden="true">
              <span className={styles.trail} />
              <Rocket className={styles.flyer} />
            </div>
            <ol>
              {works.map((work, i) => (
                <Mission key={work.id} work={work} number={i + 1} />
              ))}
            </ol>
          </div>
        )}
      </div>
    </section>
  );
};

export default LaunchSchedule;
