import React from 'react';
import { renderToString } from 'react-dom/server';
import App from '../src/App';
import { contact, roles, degrees } from '../src/data/site';
import { prerender as prerenderBlog } from './blog';

const siteUrl = `${import.meta.env.VITE_SITE_URL}/`;

const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Ziad Elbadawi',
  url: siteUrl,
  jobTitle: 'Full-Stack Developer',
  email: `mailto:${contact.email}`,
  worksFor: { '@type': 'Organization', name: roles[0].company },
  alumniOf: degrees.map(({ school }) => ({ '@type': 'CollegeOrUniversity', name: school })),
  sameAs: [contact.linkedin, contact.github],
};

export async function prerender(data) {
  if (data.url !== '/') {
    return prerenderBlog(data);
  }

  return {
    html: renderToString(React.createElement(App)),
    head: {
      lang: 'en',
      title: import.meta.env.VITE_APP_TITLE,
      elements: new Set([
        { type: 'link', props: { rel: 'canonical', href: siteUrl } },
        { type: 'meta', props: { property: 'og:url', content: siteUrl } },
        {
          type: 'script',
          props: { type: 'application/ld+json', textContent: JSON.stringify(person) },
        },
      ]),
    },
  };
}
