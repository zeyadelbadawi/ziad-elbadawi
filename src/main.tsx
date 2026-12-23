import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Prerendered blog pages are pure static HTML, so React never mounts on them.
const isStaticBlogPage =
  document.querySelector('meta[name="prerender-static-page"]')?.getAttribute('content') === 'blog';

if (!isStaticBlogPage) {
  const root = document.getElementById('root')!;
  // The build prerenders the home page; the dev server starts from an empty root.
  if (root.firstElementChild) {
    hydrateRoot(root, <App />);
  } else {
    createRoot(root).render(<App />);
  }
}
