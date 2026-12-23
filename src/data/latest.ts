const files = import.meta.glob<string>('../assets/work/film/*', {
  eager: true,
  query: '?url',
  import: 'default',
});
const file = (name: string) => files[`../assets/work/film/${name}`];

export type LatestSite = {
  name: string;
  what: string;
  summary: string;
  stack: string;
  url: string;
  poster: { small: string; large: string };
  film: string;
};

const site = (id: string, rest: Omit<LatestSite, 'poster' | 'film'>): LatestSite => ({
  ...rest,
  poster: { small: file(`${id}-720.webp`), large: file(`${id}.webp`) },
  film: file(`${id}.mp4`),
});

export const latest = {
  oneplace: site('oneplace', {
    name: 'One Place',
    what: 'Smart home and security store, Egypt',
    summary:
      'You scroll up to a house, through the front door and from room to room. Each room sells what is in it: cameras at the gate, locks on the door, a cinema behind the glass. Then the shop itself, with cart, checkout, customer accounts and an admin panel.',
    stack: 'Next.js, PostgreSQL, Redis, Paymob',
    url: 'https://oneplace.com.eg/',
  }),
  toys: site('toys', {
    name: 'Toys & More',
    what: 'Toy store, Kuwait',
    summary:
      'A Shopify store in Arabic and English. Parents can shop by age, by child, by brand or by category.',
    stack: 'Shopify, Liquid, custom theme sections',
    url: 'https://ni9xhu-gr.myshopify.com/',
  }),
  mas: site('mas', {
    name: 'MAS',
    what: 'Restaurant management company, Egypt',
    summary:
      'The company behind the two places below. A line of light runs down a dark hall and splits at the end, one way to each restaurant.',
    stack: 'Next.js, GSAP, Turborepo',
    url: 'https://mas-mas-wine.vercel.app/',
  }),
  covy: site('covy', {
    name: 'COVY',
    what: 'Restaurant and café, New Cairo',
    summary:
      'Scrolling walks you off the terrace, past the blue tree and up to the bar, where an iced latte builds itself in the glass. Menu and table booking follow.',
    stack: 'Next.js, GSAP',
    url: 'https://mas-covy-hazel.vercel.app/',
  }),
  aroma: site('aroma', {
    name: 'Aroma Lounge',
    what: 'Lakeside lounge, two branches',
    summary:
      'Breakfast lands on an empty table, plate by plate, until the sun goes down over the lake. Full menu with prices, and booking for either branch.',
    stack: 'Next.js, GSAP',
    url: 'https://aroma-black-one.vercel.app/',
  }),
  stash: site('stash', {
    name: 'STASH',
    what: 'Food packaging maker, Egypt and the Gulf',
    summary:
      'The whole product range lifts off the table and lands as the company’s name. In the 3D design studio, a customer picks a cup or a box, puts their own logo on it, turns it round and asks for a quote.',
    stack: 'Next.js, Three.js, React Three Fiber, GSAP',
    url: 'https://www.stash-pack.com/',
  }),
  energy: site('energy', {
    name: 'Energy Arrow',
    what: 'General contractor, Riyadh',
    summary:
      'One road from hot asphalt to the last street light, built as you scroll. Arabic and English.',
    stack: 'Next.js, GSAP',
    url: 'https://energy-arrow.com/',
  }),
  vision: site('vision', {
    name: 'Vision Plus',
    what: 'Security and smart building systems, Qatar',
    summary:
      'Eight solution lines and the industries they serve, in English, Arabic and Chinese.',
    stack: 'Next.js, static export',
    url: 'https://visiion-plus.vercel.app/en',
  }),
};
