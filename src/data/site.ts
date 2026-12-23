import advan from '@/assets/work/advan-800.webp';
import advanLong from '@/assets/work/advan-long-800.webp';
import arabsec800 from '@/assets/work/arabsec-800.webp';
import arabsec1600 from '@/assets/work/arabsec-1600.webp';
import distribution800 from '@/assets/work/distribution-800.webp';
import distribution1600 from '@/assets/work/distribution-1600.webp';
import holding800 from '@/assets/work/holding-800.webp';
import holding1600 from '@/assets/work/holding-1600.webp';
import portal800 from '@/assets/work/portal-800.webp';
import portal1600 from '@/assets/work/portal-1600.webp';
import rawc from '@/assets/work/rawc-800.webp';
import rawcLong from '@/assets/work/rawc-long-800.webp';
import sofia from '@/assets/work/sofia-800.webp';
import sofiaLong from '@/assets/work/sofia-long-800.webp';
import surebs from '@/assets/work/surebs-800.webp';
import sureedu from '@/assets/work/sureedu-800.webp';

export const contact = {
  email: 'zeyadelbadawi.ze@gmail.com',
  phone: '+201069942554',
  phoneLabel: '+20 106 994 2554',
  whatsapp: 'https://wa.me/201069942554',
  linkedin: 'https://www.linkedin.com/in/zeyad-elbadawi',
  github: 'https://github.com/zeyadelbadawi',
};

export const whatsappLink = (text: string) =>
  `${contact.whatsapp}?text=${encodeURIComponent(text)}`;

export const defaultWhatsapp = whatsappLink(
  "Hi Ziad, I'd like to discuss a project with you.",
);

export const portalImage = { small: portal800, large: portal1600 };

export type Project = {
  id: string;
  title: string;
  kind: string;
  year: string;
  summary: string;
  built: string[];
  stack: string;
  image: { small: string; large: string; alt: string };
  link: string;
};

export const projects: Record<
  'portal' | 'arabsec' | 'holding' | 'distribution',
  Project
> = {
  portal: {
    id: 'portal',
    title: 'RAWC Rehabilitation Center Portal',
    kind: 'Healthcare management system',
    year: '2025',
    summary:
      'Students, doctors and accountants at a rehabilitation centre in the UAE work from one portal: programmes, appointments, documents and payments.',
    built: [
      'Role-based access for every type of user, with an audit log behind it',
      'Appointment scheduling and enrolment across several therapy programmes',
      'A document workflow that reads DOCX, edits it in the browser and outputs PDF',
      'Payments by more than one method, and live updates over Socket.io',
    ],
    stack: 'Next.js, React, Node.js, Express, MongoDB, Socket.io',
    image: {
      small: portal800,
      large: portal1600,
      alt: 'RAWC portal dashboard showing student, doctor and accountant totals, income, and a list of departments',
    },
    link: 'https://rawc.vercel.app/clientportal',
  },
  arabsec: {
    id: 'arabsec',
    title: 'Arab Security Group',
    kind: 'Corporate site with its own CMS',
    year: '2025/2026',
    summary:
      'The main website for a group that installs surveillance, access control and smart-city systems across the Middle East. It runs on a CMS built for it.',
    built: [],
    stack: 'React, Vite, Node.js, custom CMS',
    image: {
      small: arabsec800,
      large: arabsec1600,
      alt: 'Arab Security Group home page with the headline The Integrated Intelligence Behind Tomorrow’s Smart Cities',
    },
    link: 'https://arab-security.com',
  },
  holding: {
    id: 'holding',
    title: 'ASG Holding Company',
    kind: 'Group site',
    year: '2026',
    summary:
      'Introduces the holding company: its business units, its subsidiaries and the projects they deliver, with motion carrying the story.',
    built: [],
    stack: 'React, Vite, animation',
    image: {
      small: holding800,
      large: holding1600,
      alt: 'ASG Holding featured project page for the Egypt radar smart system',
    },
    link: 'https://www.asg.com.eg/',
  },
  distribution: {
    id: 'distribution',
    title: 'ASG Distribution',
    kind: 'B2B distribution platform',
    year: '2023',
    summary:
      'Connects suppliers, partners and customers of a security-equipment distributor.',
    built: [
      'REST APIs for inventory, the partner network and sales',
      'A lucky-draw system that picks its winners automatically',
      'JWT authentication',
    ],
    stack: 'Next.js, Node.js, PostgreSQL',
    image: {
      small: distribution800,
      large: distribution1600,
      alt: 'ASG Distribution home page with the headline Where Value Meets Excellence',
    },
    link: 'https://asgdistribution.com',
  },
};

export type LiveSite = {
  name: string;
  what: string;
  url: string;
  thumb?: string;
  /** Full-page capture; the preview pans down it. */
  long?: string;
};

export const liveSites: LiveSite[] = [
  { name: 'Dr Sofia Mora', what: 'Skincare and self-care store', url: 'https://drsofiamora.com', thumb: sofia, long: sofiaLong },
  { name: 'RAWC UAE', what: 'Rehabilitation center', url: 'https://rawc.ae', thumb: rawc, long: rawcLong },
  { name: 'RAWC Portal', what: 'Rehabilitation center portal', url: 'https://rawc.vercel.app/clientportal', thumb: portal800 },
  { name: 'Arab Security', what: 'Security solutions', url: 'https://arab-security.com', thumb: arabsec800 },
  { name: 'ASG Holding Company', what: 'Corporate group', url: 'https://www.asg.com.eg/', thumb: holding800 },
  { name: 'ASG Distribution', what: 'Distribution platform', url: 'https://asgdistribution.com', thumb: distribution800 },
  { name: 'Sure Education', what: 'Education platform', url: 'https://sure-education.com', thumb: sureedu },
  { name: 'Sure Business Solutions', what: 'Business services', url: 'https://sure-bs.com', thumb: surebs },
  { name: 'Advan Sec', what: 'Access control and road security', url: 'https://advan-sec.com', thumb: advan, long: advanLong },
  { name: 'BritMed Healthcare', what: 'UK healthcare platform', url: 'https://britmedhealthcare.co.uk' },
  { name: 'Arab Security Gulf', what: 'Gulf operations', url: 'https://arabsecuritygulf.com' },
];

export const roles = [
  {
    company: 'Arab Security Group',
    role: 'Full-stack developer',
    period: 'Jun 2024 to now',
    place: 'Cairo, Egypt',
    points: [
      'Build web and e-commerce applications with Next.js, React, Node.js and PostgreSQL',
      'Build and customise WordPress and Shopify sites, from theme to plugin to payment',
      'Run production: VPS setup, deployments, domains and company email',
    ],
  },
  {
    company: 'Elmaady Solutions',
    role: 'Full-stack developer',
    period: 'Nov 2023 to Jan 2024',
    place: 'Giza, Egypt',
    points: ['Built interfaces and backend APIs for web applications in an Agile team'],
  },
  {
    company: 'Information Technology Institute (ITI)',
    role: 'Full-stack web intern',
    period: 'Feb to Mar 2023',
    place: 'Giza, Egypt',
    points: ['Built responsive React apps and REST APIs on Node.js and MongoDB'],
  },
];

export const degrees = [
  {
    school: 'University of Greenwich',
    degree: 'BSc Computer Science (Software Engineering)',
    detail: 'London, United Kingdom. Exchange programme, 2021 to 2023',
    verify: 'https://graduatedocsverifyqr.gre.ac.uk/?reference=58999905-01-QW43',
  },
  {
    school: 'MSA University',
    degree: 'BSc Software Engineering',
    detail: '6th of October City, Egypt. 2019 to 2023',
  },
];

export const skills: [string, string][] = [
  ['Interfaces', 'React, Next.js, Tailwind CSS, HTML, CSS, SCSS'],
  ['Servers', 'Node.js, Express, NestJS, PHP'],
  ['Databases', 'PostgreSQL, MongoDB, MySQL, Oracle'],
  ['Real time', 'WebSockets, Socket.io, Redis, Bull queues'],
  ['Security', 'JWT, role-based access, REST API and web security'],
  ['WordPress', 'Custom plugins, themes, performance, hardening'],
  ['Shopify', 'Custom development and payment integration'],
  ['Hosting', 'Docker, Linux VPS, CI/CD, Git'],
];
