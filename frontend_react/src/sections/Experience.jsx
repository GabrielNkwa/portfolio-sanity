import React from 'react';

import { SectionHead, Skeleton, StatusMessage, cx, useInView } from '../ui';
import styles from './Experience.module.css';

// One role, on its own side of the trajectory.
const Role = ({ role }) => {
  const [ref, seen] = useInView('0px 0px -18% 0px');
  return (
    <li ref={ref} className={cx(styles.role, seen && styles.seen)}>
      <p className={styles.year}>{role.year}</p>
      <h3>{role.company}</h3>
      <p className={styles.title}>{role.role}</p>
      {role.description && <p className={styles.desc}>{role.description}</p>}
    </li>
  );
};

const Experience = ({ status, experiences = [], since, onRetry }) => {
  const roles = experiences.flatMap((entry) => entry.roles.map((r) => ({ ...r, year: entry.year })));

  let body;
  if (status === 'error') {
    body = <StatusMessage onRetry={onRetry}>Experience could not be loaded.</StatusMessage>;
  } else if (status === 'loading') {
    body = <Skeleton style={{ height: 320 }} />;
  } else if (!roles.length) {
    body = <StatusMessage>No roles are published yet.</StatusMessage>;
  } else {
    body = (
      <ol className={styles.path}>
        {roles.map((role) => (
          <Role key={role.id} role={role} />
        ))}
      </ol>
    );
  }

  return (
    <section id="experience" className={styles.section} aria-labelledby="experience-title">
      <div className="container">
        <SectionHead id="experience-title" title="Flight log">
          Where I've worked{since ? ` since ${since}` : ''}, newest first.
        </SectionHead>
        {body}
      </div>
    </section>
  );
};

export default Experience;
