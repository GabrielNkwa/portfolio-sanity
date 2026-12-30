import React from 'react';

import { Button, Skeleton } from '../ui';
import Horizon from './Horizon';
import MissionLog from './MissionLog';
import styles from './Hero.module.css';

const EMAIL = 'gabrielnkwa@gmail.com';

const Hero = ({ works }) => (
  <section id="top" className={styles.hero} aria-labelledby="hero-title">
    <Horizon className={styles.horizon} />
    <div className={`container ${styles.layout}`}>
      <div>
        <h1 id="hero-title" className={styles.title}>
          <span>Gabriel</span> <span>Nkwa</span>
        </h1>
        <p className={styles.lede}>
          <strong>Senior software engineer.</strong> I design, build and launch web platforms and mobile apps for startups,
          from first spec to production. Here's what has left the pad.
        </p>
        <div className={styles.actions}>
          <a className={styles.mail} href={`mailto:${EMAIL}`}>
            <span>Email me</span>
            <strong>{EMAIL}</strong>
          </a>
          <Button href="https://github.com/GabrielNkwa" external variant="link" arrow="up-right">
            github.com/GabrielNkwa
          </Button>
        </div>
      </div>
      <div className={styles.board}>
        {works.length ? <MissionLog works={works} /> : <Skeleton style={{ height: 320 }} />}
      </div>
    </div>
  </section>
);

export default Hero;
