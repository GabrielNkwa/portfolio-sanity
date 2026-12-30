import React, { useEffect, useState } from 'react';

import styles from './Flap.module.css';

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';

/*
  Split-flap text in a fixed number of cells, like a real board. Each cell riffles and
  lands, left to right. Screen readers get the plain string. No riffling with reduced motion.
*/
const Flap = ({ text, cells, delay = 0 }) => {
  const target = text.toUpperCase().slice(0, cells).padEnd(cells, ' ');
  const [shown, setShown] = useState(() => ' '.repeat(cells));

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShown(target);
      return undefined;
    }
    let tick = 0;
    let timer;
    const step = () => {
      tick += 1;
      let settled = true;
      setShown(
        [...target]
          .map((char, i) => {
            if (char === ' ' || tick > 5 + i * 0.9) return char;
            settled = false;
            return GLYPHS[(i * 7 + tick * 5) % GLYPHS.length];
          })
          .join('')
      );
      if (!settled) timer = setTimeout(step, 55);
    };
    timer = setTimeout(step, delay);
    return () => clearTimeout(timer);
  }, [target, delay]);

  return (
    <span className={styles.wrap}>
      <span className="visually-hidden">{text}</span>
      <span className={styles.flap} aria-hidden="true">
        {[...shown].map((glyph, i) => (
          <span key={i} className={styles.tile}>
            {glyph}
          </span>
        ))}
      </span>
    </span>
  );
};

export default Flap;
