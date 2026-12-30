import React, { useState } from 'react';

import { imageSrcSet, imageUrl } from '../data/portfolio';
import { Button, SectionHead, Skeleton, StatusMessage, cx } from '../ui';
import { statusOf } from '../ui/code';
import styles from './Work.module.css';

const FEATURED = 6;
const FILTERS = ['All', 'Web', 'Mobile'];
const visitLabel = (work) => (work.kind === 'Mobile' ? 'Visit app' : 'Visit site');

// A featured project: a card that pins near the top while the next one slides over it.
const Payload = ({ work, index }) => (
  <li id={`p-${work.id}`} className={styles.payload} style={{ '--i': index }}>
    <div className={styles.copy}>
      <p className={styles.status}>{work.link ? 'In orbit' : 'Shipped'}</p>
      <h3>{work.title}</h3>
      {work.description && <p className={styles.desc}>{work.description}</p>}
      <p className={styles.stack}>{work.tags.join(' · ') || work.kind}</p>
      {work.link && (
        <Button href={work.link} external size="sm" arrow="up-right" aria-label={`${visitLabel(work)} for ${work.title}`}>
          {visitLabel(work)}
        </Button>
      )}
    </div>
    <div className={cx(styles.screen, work.portrait && styles.portrait)}>
      <img
        src={imageUrl(work.image, 1200)}
        srcSet={imageSrcSet(work.image, [480, 800, 1200, 1600])}
        sizes="(max-width: 900px) 90vw, 700px"
        alt={`${work.title} screenshot`}
        loading={index === 0 ? 'eager' : 'lazy'}
        decoding="async"
      />
      {work.mobileImage && (
        <img className={styles.handset} src={imageUrl(work.mobileImage, 320)} alt={`${work.title} on a phone`} loading="lazy" decoding="async" />
      )}
    </div>
  </li>
);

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
        <ol className={styles.deck}>
          {featured.map((work, i) => (
            <Payload key={work.id} work={work} index={i} />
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
        <SectionHead id="work-title" title="Payloads">
          {works.length > 0 ? `${works.length} projects shipped. These are the ones I'd show a new client first.` : null}
        </SectionHead>
        {body}
      </div>
    </section>
  );
};

export default Work;
