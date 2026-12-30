import React from 'react';

import { cx } from '../ui';
import { badgeOf, statusOf } from '../ui/code';
import Flap from './Flap';
import styles from './MissionLog.module.css';

const ROWS = 6;
const month = new Date().toLocaleDateString('en-GB', { month: 'short', year: 'numeric' });

// Departures board for the latest work. The last row is the one a visitor could book.
const MissionLog = ({ works }) => (
  <div className={styles.board}>
    <div className={styles.head}>
      <span>Mission log</span>
      <span>{month}</span>
    </div>
    <ol>
      {works.slice(0, ROWS).map((work, i) => (
        <li key={work.id}>
          <a className={styles.row} href={`#p-${work.id}`}>
            <span className={styles.badge}>{badgeOf(work.title)}</span>
            <Flap text={work.title.replace(/^The /, '').replace(/^(.*) \(app\)$/, '$1 app').replace('Fantasy Pro League app', 'FPL mobile app')} cells={18} delay={i * 110} />
            <span className={styles.status}>
              <Flap text={statusOf(work)} cells={8} delay={250 + i * 110} />
            </span>
          </a>
        </li>
      ))}
      <li>
        <a className={cx(styles.row, styles.next)} href="#contact">
          <span className={styles.badge}>NXT</span>
          <Flap text="Your product" cells={18} delay={ROWS * 110} />
          <span className={styles.status}>
            <Flap text="Awaiting" cells={8} delay={250 + ROWS * 110} />
          </span>
        </a>
      </li>
    </ol>
  </div>
);

export default MissionLog;
