import React from 'react';

import { SectionHead, Skeleton, cx, useInView } from '../ui';
import Orbits from './Orbits';
import styles from './About.module.css';

const DISCIPLINES = [
  { kind: 'Web', title: 'Web platforms', stack: 'React, Next.js, Node' },
  { kind: 'Mobile', title: 'Mobile apps', stack: 'iOS, Android, Flutter' },
];

// Draft copy: Gabriel confirms how he actually runs an engagement before launch.
const STEPS = [
  { name: 'Brief', text: 'We agree what ships, for whom and by when. You get a written scope and a fixed price before any code is written.' },
  { name: 'Build', text: 'Short cycles with working builds you can open and click. One engineer, so there is no handoff between teams.' },
  { name: 'Launch', text: 'Deployment, store submission, domains and a go-live checklist, handled.' },
  { name: 'After launch', text: 'Bugs found after go-live are fixed. Larger changes are scoped as their own project, with the same written brief.' },
];

const About = ({ status, abouts = [], skills = [] }) => {
  const byKind = Object.fromEntries(abouts.map((a) => [a.kind, a.description]));
  const [stagesRef, seen] = useInView('0px 0px -20% 0px');

  return (
    <section id="about" className={styles.section} aria-labelledby="about-title">
      <div className="container">
        <SectionHead id="about-title" title="One engineer, two orbits">
          Web and mobile come from the same person, so nothing is lost between teams.
        </SectionHead>

        <div className={styles.grid}>
          {DISCIPLINES.map(({ kind, title, stack }) => (
            <article key={kind} className={styles.discipline}>
              <Orbits kind={kind} />
              <h3>{title}</h3>
              {status === 'loading' && <Skeleton style={{ height: 72, width: '100%' }} />}
              {byKind[kind] && <p>{byKind[kind]}</p>}
              <p className={styles.stack}>{stack}</p>
            </article>
          ))}
        </div>

        {skills.length > 0 && (
          <ul className={styles.chips} aria-label="Tools I ship with">
            {skills.map((s) => (
              <li key={s.id}>{s.name}</li>
            ))}
          </ul>
        )}

        <h3 className={styles.how}>How a project runs, in four stages</h3>
        <ol ref={stagesRef} className={cx(styles.stages, seen && styles.seen)}>
          {STEPS.map((step, i) => (
            <li key={step.name} style={{ '--i': i }}>
              <span aria-hidden="true">{i + 1}</span>
              <h4>{step.name}</h4>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default About;
