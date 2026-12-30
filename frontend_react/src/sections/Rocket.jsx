import React from 'react';

// Drawn upright; rotate it with CSS to change heading. The flame is `data-flame` so CSS can flicker it.
const Rocket = ({ className }) => (
  <svg className={className} viewBox="0 0 40 96" aria-hidden="true">
    <path data-flame d="M14 70c-2 10 2 18 6 25 4-7 8-15 6-25z" fill="var(--color-accent)" />
    <path d="M20 2c9 10 11 24 11 38v30H9V40C9 26 11 12 20 2z" fill="var(--color-text)" />
    <path d="M9 50L1 68v8l8-6zM31 50l8 18v8l-8-6z" fill="var(--color-accent)" />
    <circle cx="20" cy="32" r="5.5" fill="#000" stroke="var(--color-accent)" strokeWidth="2" />
  </svg>
);

export default Rocket;
