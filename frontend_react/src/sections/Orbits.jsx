import React from 'react';

import styles from './About.module.css';

// Web flies concentric orbits; mobile flies tilted ones.
const RINGS = {
  Web: [[34, 34, 0, 16], [60, 60, 0, 24], [88, 88, 0, 36]],
  Mobile: [[46, 18, -28, 18], [72, 28, -28, 26], [92, 36, -28, 34]],
};

const Orbits = ({ kind }) => {
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  return (
    <svg className={styles.orbits} viewBox="0 0 200 200" fill="none" aria-hidden="true">
      {RINGS[kind].map(([rx, ry, rot, dur]) => (
        <g key={rx} transform={`rotate(${rot} 100 100)`}>
          <ellipse cx="100" cy="100" rx={rx} ry={ry} stroke="rgba(255,255,255,0.16)" />
          <circle cx={still ? 100 + rx : 0} cy={still ? 100 : 0} r="3" fill="#f5f5f7">
            {!still && <animateMotion dur={`${dur}s`} repeatCount="indefinite" path={`M${100 + rx} 100a${rx} ${ry} 0 1 1 ${-2 * rx} 0a${rx} ${ry} 0 1 1 ${2 * rx} 0`} />}
          </circle>
        </g>
      ))}
      <circle cx="100" cy="100" r="10" fill="#f2a65a" />
    </svg>
  );
};

export default Orbits;
