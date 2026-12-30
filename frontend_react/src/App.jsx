import React from 'react';

import { usePortfolio } from './data/portfolio';
import About from './sections/About';
import Altimeter from './sections/Altimeter';
import Contact from './sections/Contact';
import Experience from './sections/Experience';
import Hero from './sections/Hero';
import LaunchSchedule from './sections/LaunchSchedule';
import Nav from './sections/Nav';
import Starfield from './sections/Starfield';
import Work from './sections/Work';

const NONE = [];

const App = () => {
  const { status, data, retry } = usePortfolio();
  const works = data?.works ?? NONE;

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Starfield />
      <div className="page">
        <Nav />
        <Altimeter />
        <main id="main">
          <Hero works={works} />
          <LaunchSchedule status={status} works={works} />
          <About status={status} abouts={data?.abouts} skills={data?.skills} />
          <Experience status={status} experiences={data?.experiences} since={data?.stats.since} onRetry={retry} />
          <Work status={status} works={works} onRetry={retry} />
          <Contact />
        </main>
      </div>
    </>
  );
};

export default App;
