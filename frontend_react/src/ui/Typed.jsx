import React, { useEffect, useState } from 'react';

import styles from './Typed.module.css';

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/*
  Types `text` out once `play` turns true. The untyped remainder is kept in the layout,
  invisible, so nothing below moves. Screen readers get the whole string at once.
*/
const Typed = ({ text, play }) => {
  const [n, setN] = useState(() => (reduced() ? text.length : 0));
  const done = n >= text.length;

  useEffect(() => {
    if (!play || done) return undefined;
    const timer = setTimeout(() => setN((v) => v + 1), 42);
    return () => clearTimeout(timer);
  }, [play, n, done]);

  return (
    <>
      <span className="visually-hidden">{text}</span>
      <span aria-hidden="true">
        {text.slice(0, n)}
        <span className={play && !done ? styles.cursor : styles.off} />
        <span className={styles.ghost}>{text.slice(n)}</span>
      </span>
    </>
  );
};

export default Typed;
