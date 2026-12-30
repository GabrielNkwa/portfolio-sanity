import React, { useRef, useState } from 'react';

import { imageUrl } from '../data/portfolio';
import styles from './Orrery.module.css';

const RINGS = [
  { rx: 270, ry: 92, dur: 46 },
  { rx: 530, ry: 180, dur: 80 },
];
const CX = 600;
const CY = 230;

const path = ({ rx, ry }) => `M${CX + rx} ${CY}a${rx} ${ry} 0 1 1 ${-2 * rx} 0a${rx} ${ry} 0 1 1 ${2 * rx} 0`;

/*
  The shipped work in orbit around one planet. Each satellite is a screenshot of a live
  product; pointing at one stops the system and names it.
*/
const Orrery = ({ works }) => {
  const ref = useRef(null);
  const [name, setName] = useState('');
  const [still] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const moons = works.filter((w) => w.image).slice(0, 7);
  // Three fly the inner orbit, the rest the outer one.
  const rings = [moons.slice(0, 3), moons.slice(3)];

  const hold = (title) => () => {
    ref.current.pauseAnimations();
    setName(title);
  };
  const release = () => {
    ref.current.unpauseAnimations();
    setName('');
  };

  return (
    <div className={styles.wrap}>
      <svg ref={ref} className={styles.system} viewBox="0 0 1200 460" role="group" aria-label="Projects in orbit">
        <defs>
          <radialGradient id="planet" cx="0.5" cy="0.16" r="0.85">
            <stop offset="0" stopColor="#ffd9b0" />
            <stop offset="0.3" stopColor="#f2a65a" />
            <stop offset="1" stopColor="#1a0f05" />
          </radialGradient>
          <clipPath id="moon">
            <circle r="40" />
          </clipPath>
        </defs>

        {RINGS.map((ring) => (
          <path key={ring.rx} className={styles.orbit} d={path(ring)} />
        ))}
        <circle className={styles.glow} cx={CX} cy={CY} r="70" />
        <circle cx={CX} cy={CY} r="62" fill="url(#planet)" />

        {rings.map((members, r) =>
          members.map((work, i) => {
            const ring = RINGS[r];
            const at = i / members.length + r * 0.12;
            const angle = at * Math.PI * 2;
            return (
              <a
                key={work.id}
                href={`#p-${work.id}`}
                aria-label={work.title}
                className={styles.moon}
                transform={still ? `translate(${CX + ring.rx * Math.cos(angle)} ${CY + ring.ry * Math.sin(angle)})` : undefined}
                onPointerEnter={hold(work.title)}
                onPointerLeave={release}
                onFocus={hold(work.title)}
                onBlur={release}
              >
                {!still && <animateMotion dur={`${ring.dur}s`} begin={`-${(at * ring.dur).toFixed(1)}s`} repeatCount="indefinite" path={path(ring)} />}
                <g className={styles.body}>
                  <image href={imageUrl(work.image, 200)} x="-40" y="-40" width="80" height="80" preserveAspectRatio="xMidYMin slice" clipPath="url(#moon)" />
                  <circle className={styles.rim} r="40" />
                </g>
              </a>
            );
          })
        )}
      </svg>
      <p className={styles.name} aria-live="polite">
        {name || 'Point at a satellite to meet it'}
      </p>
    </div>
  );
};

export default Orrery;
