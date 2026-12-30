import React, { useState } from 'react';

import { SectionHead, Skeleton, StatusMessage, cx } from '../ui';
import { badgeOf } from '../ui/code';
import styles from './Experience.module.css';

// One role per row. A row with notes opens to show them.
const Row = ({ role, open, onToggle }) => {
  const summary = (
    <>
      <span className={styles.year}>{role.year}</span>
      <span className={styles.badge}>{badgeOf(role.company)}</span>
      <span className={styles.company}>{role.company}</span>
      <span className={styles.role}>{role.role}</span>
      <span className={role.description ? styles.chevron : undefined} aria-hidden="true" />
    </>
  );

  if (!role.description) return <li className={styles.item}><div className={styles.row}>{summary}</div></li>;

  return (
    <li className={cx(styles.item, open && styles.open)}>
      <h3>
        <button type="button" className={styles.row} aria-expanded={open} aria-controls={`role-${role.id}`} onClick={onToggle}>
          {summary}
        </button>
      </h3>
      <div id={`role-${role.id}`} className={styles.panel} inert={open ? undefined : ''}>
        <div>
          <p>{role.description}</p>
        </div>
      </div>
    </li>
  );
};

const Experience = ({ status, experiences = [], since, onRetry }) => {
  const [open, setOpen] = useState(null);
  const roles = experiences.flatMap((entry) => entry.roles.map((r) => ({ ...r, year: entry.year })));

  let body;
  if (status === 'error') {
    body = <StatusMessage onRetry={onRetry}>Experience could not be loaded.</StatusMessage>;
  } else if (status === 'loading') {
    body = [0, 1, 2].map((i) => <Skeleton key={i} style={{ height: 64, marginBottom: 12 }} />);
  } else if (!roles.length) {
    body = <StatusMessage>No roles are published yet.</StatusMessage>;
  } else {
    body = (
      <ol className={styles.list}>
        {roles.map((role) => (
          <Row key={role.id} role={role} open={open === role.id} onToggle={() => setOpen((o) => (o === role.id ? null : role.id))} />
        ))}
      </ol>
    );
  }

  return (
    <section id="experience" className={styles.section} aria-labelledby="experience-title">
      <div className="container">
        <SectionHead id="experience-title" title="Experience">
          Where I've worked{since ? ` since ${since}` : ''}, newest first. Open a row to see what I did.
        </SectionHead>
        {body}
      </div>
    </section>
  );
};

export default Experience;
