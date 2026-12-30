import React from 'react';

import { Button, Skeleton } from '../ui';
import Orrery from './Orrery';
import styles from './Hero.module.css';

const Hero = ({ works }) => (
  <section id="top" className={styles.hero} aria-labelledby="hero-title">
    <div className={`container ${styles.copy}`}>
      <p className={styles.who}>Gabriel Nkwa, senior software engineer</p>
      <h1 id="hero-title" className={styles.title}>
        I put products <em>into orbit.</em>
      </h1>
      <p className={styles.lede}>Web platforms and mobile apps for startups, designed, built and launched by one engineer.</p>
      <div className={styles.actions}>
        <Button href="#contact" arrow>
          Book an intro call
        </Button>
        <Button href="#work" variant="quiet">
          See the work
        </Button>
      </div>
    </div>
    <div className="container">{works.length ? <Orrery works={works} /> : <Skeleton style={{ height: 320 }} />}</div>
  </section>
);

export default Hero;
