import React from 'react';

import cx from './cx';
import Typed from './Typed';
import useInView from './useInView';
import styles from './SectionHead.module.css';

// Oversized heading that types itself, its note set on the same baseline, and a rule that draws across.
const SectionHead = ({ id, title, children }) => {
  const [ref, seen] = useInView();
  return (
    <div ref={ref} className={cx(styles.head, seen && styles.seen)}>
      <h2 id={id} className={styles.title}>
        <Typed text={title} play={seen} />
      </h2>
      {children && <div className={styles.note}>{children}</div>}
    </div>
  );
};

export default SectionHead;
