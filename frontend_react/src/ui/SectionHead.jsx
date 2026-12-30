import React from 'react';

import cx from './cx';
import useInView from './useInView';
import styles from './SectionHead.module.css';

// Centred heading that comes into focus out of a blur, under a small orbit mark.
const SectionHead = ({ id, title, children }) => {
  const [ref, seen] = useInView();
  return (
    <div ref={ref} className={cx(styles.head, seen && styles.seen)}>
      <svg className={styles.mark} viewBox="0 0 64 28" aria-hidden="true">
        <ellipse cx="32" cy="14" rx="30" ry="9" pathLength="1" />
        <circle cx="32" cy="14" r="5" />
      </svg>
      <h2 id={id} className={styles.title}>
        {title}
      </h2>
      {children && <p className={styles.note}>{children}</p>}
    </div>
  );
};

export default SectionHead;
