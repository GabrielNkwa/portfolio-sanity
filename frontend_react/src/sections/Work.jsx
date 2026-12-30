import React, { useState } from 'react';

import { imageSrcSet, imageUrl } from '../data/portfolio';
import { Button, SectionHead, Skeleton, StatusMessage, cx, useInView } from '../ui';
import { badgeOf, statusOf } from '../ui/code';
import styles from './Work.module.css';

const FEATURED = 6;
const FILTERS = ['All', 'Web', 'Mobile'];
const visitLabel = (work) => (work.kind === 'Mobile' ? 'Visit app' : 'Visit site');

// A featured project: a line-ended badge and facts that stay put while its screens scroll past.
const Plate = ({ work, eager }) => {
  const [ref, seen] = useInView();
  return (
    <li id={`p-${work.id}`} ref={ref} className={cx(styles.plate, seen && styles.seen)}>
      <div className={styles.side}>
        <p className={styles.marker} aria-hidden="true">
          <span>{badgeOf(work.title)}</span>
        </p>
        <h3 className={styles.name}>{work.title}</h3>
        <dl className={styles.facts}>
          <div>
            <dt>Status</dt>
            <dd>{statusOf(work)}</dd>
          </div>
          <div>
            <dt>Stack</dt>
            <dd>{work.tags.join(' · ') || work.kind}</dd>
          </div>
        </dl>
        {work.description && <p className={styles.desc}>{work.description}</p>}
        {work.link && (
          <Button href={work.link} external variant="quiet" size="sm" arrow="up-right" aria-label={`${visitLabel(work)} for ${work.title}`}>
            {visitLabel(work)}
          </Button>
        )}
      </div>
      <div className={styles.screens}>
        <img
          className={cx(styles.shot, work.portrait && styles.portrait)}
          src={imageUrl(work.image, 1200)}
          srcSet={imageSrcSet(work.image, [480, 800, 1200, 1600])}
          sizes="(max-width: 900px) 90vw, 700px"
          alt={`${work.title} screenshot`}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
        />
        {work.mobileImage && (
          <img className={styles.handset} src={imageUrl(work.mobileImage, 320)} alt={`${work.title} on a phone`} loading="lazy" decoding="async" />
        )}
      </div>
    </li>
  );
};

const Card = ({ work }) => (
  <li id={`p-${work.id}`} className={styles.card}>
    <h4>{work.title}</h4>
    <p>
      {work.tags.join(' · ') || work.kind} <span>{statusOf(work)}</span>
    </p>
    {work.link && (
      <a href={work.link} target="_blank" rel="noreferrer" aria-label={`${visitLabel(work)} for ${work.title}`}>
        {visitLabel(work)}
      </a>
    )}
  </li>
);

const Work = ({ status, works = [], onRetry }) => {
  const [filter, setFilter] = useState('All');
  // Plates need a screenshot; everything else is listed below them.
  const featured = works.filter((w) => w.image).slice(0, FEATURED);
  const rest = works.filter((w) => !featured.includes(w));
  const shown = filter === 'All' ? rest : rest.filter((w) => w.kind === filter);

  let body;
  if (status === 'error') {
    body = <StatusMessage onRetry={onRetry}>Projects could not be loaded.</StatusMessage>;
  } else if (status === 'loading') {
    body = <Skeleton style={{ height: 'min(60vh, 480px)' }} />;
  } else if (!works.length) {
    body = <StatusMessage>No projects are published yet.</StatusMessage>;
  } else {
    body = (
      <>
        <ol>
          {featured.map((work, i) => (
            <Plate key={work.id} work={work} eager={i === 0} />
          ))}
        </ol>
        {rest.length > 0 && (
          <>
            <div className={styles.moreHead}>
              <h3>More launches</h3>
              <div role="group" aria-label="Filter these projects">
                {FILTERS.map((name) => (
                  <button key={name} type="button" aria-pressed={filter === name} onClick={() => setFilter(name)}>
                    {name}
                  </button>
                ))}
              </div>
            </div>
            {/* The key replays the entrance when the filter changes. */}
            <ul key={filter} className={styles.cards}>
              {shown.map((work) => (
                <Card key={work.id} work={work} />
              ))}
            </ul>
            {!shown.length && <p className={styles.none}>Nothing here under {filter}.</p>}
          </>
        )}
      </>
    );
  }

  return (
    <section id="work" className={styles.section} aria-labelledby="work-title">
      <div className="container">
        <SectionHead id="work-title" title="Projects">
          {works.length > 0 ? `${works.length} projects shipped. These are the ones I'd show a new client first.` : null}
        </SectionHead>
        {body}
      </div>
    </section>
  );
};

export default Work;
