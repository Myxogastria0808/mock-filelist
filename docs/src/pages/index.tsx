import type { ReactNode } from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Heading from '@theme/Heading';
import Layout from '@theme/Layout';

import styles from './index.module.css';

type Package = {
  name: string;
  to: string;
  description: string;
};

const packages: Package[] = [
  {
    name: '@mock-filelist/filelist',
    to: '/docs/packages/filelist',
    description: 'File, FileList and File[] from local files and URLs. For Node.js + happy-dom.',
  },
  {
    name: '@mock-filelist/browser',
    to: '/docs/packages/browser',
    description: 'File, FileList and File[] from URLs. For browsers, or Node.js + happy-dom.',
  },
  {
    name: '@mock-filelist/node',
    to: '/docs/packages/node',
    description: 'File and File[] from local files and URLs. For Node.js, without any DOM.',
  },
];

export default function Home(): ReactNode {
  const { siteConfig } = useDocusaurusContext();
  return (
    <Layout description={siteConfig.tagline}>
      <header className={clsx('hero hero--primary', styles.heroBanner)}>
        <div className="container">
          <Heading as="h1" className="hero__title">
            {siteConfig.title}
          </Heading>
          <p className="hero__subtitle">{siteConfig.tagline}</p>
          <div className={styles.buttons}>
            <Link className="button button--secondary button--lg" to="/docs/intro">
              Get Started
            </Link>
          </div>
        </div>
      </header>
      <main className="container margin-vert--xl">
        <div className="row">
          {packages.map(({ name, to, description }) => (
            <div key={name} className="col col--4 margin-bottom--lg">
              <Heading as="h2" className={styles.packageName}>
                <Link to={to}>{name}</Link>
              </Heading>
              <p>{description}</p>
            </div>
          ))}
        </div>
      </main>
    </Layout>
  );
}
