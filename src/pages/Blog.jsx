// src/pages/Blog.jsx — sneaker care guides. Content lives in src/content/blogPosts.js;
// each post is also pre-rendered at build time (see src/seo/site.js) for search engines.
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';
import { BLOG_POSTS, BLOG_CATEGORIES } from '../content/blogPosts';

const ORDER = ['Care guides', 'Commercial', 'Local', 'Sneaker culture', 'Circular footwear'];
const LABEL = { Commercial: 'Our services', Local: 'Around Accra' };
const label = (c) => LABEL[c] || c;

const Blog = () => {
  const [cat, setCat] = useState('All');
  const cats = useMemo(() => [...BLOG_CATEGORIES].sort((a, b) => ORDER.indexOf(a) - ORDER.indexOf(b)), []);
  const sorted = useMemo(() => [...BLOG_POSTS].sort((a, b) => Number(!!b.featured) - Number(!!a.featured)), []);
  const posts = cat === 'All' ? sorted : sorted.filter((p) => p.category === cat);

  return (
    <div className="bg-white">
      <section className="px-4 md:px-8 lg:px-24 pt-28 md:pt-36 pb-10 border-b border-gray-200">
        <p className="text-primary font-semibold uppercase tracking-wider text-sm">The KleanKickx blog</p>
        <h1 className="header text-5xl md:text-7xl mt-3 max-w-4xl">Sneaker care, from our Accra studio.</h1>
        <p className="text-gray-600 lg:text-lg mt-5 max-w-2xl">
          How to clean white sneakers, suede and leather, what a clean costs, where we pick up, and what to do with the
          pairs you no longer wear.
        </p>
        <div className="flex flex-wrap gap-2 mt-8" role="tablist" aria-label="Filter by topic">
          {['All', ...cats].map((c) => (
            <button key={c} type="button" role="tab" aria-selected={cat === c} onClick={() => setCat(c)}
              className={`px-4 py-2 rounded-full border text-sm font-semibold transition-colors ${cat === c
                ? 'bg-gray-900 text-white border-gray-900' : 'border-gray-300 hover:border-gray-900'}`}>
              {c === 'All' ? `All guides (${BLOG_POSTS.length})` : label(c)}
            </button>
          ))}
        </div>
      </section>

      <section className="px-4 md:px-8 lg:px-24 py-12 grid gap-x-10 gap-y-2 md:grid-cols-2">
        {posts.map((p) => (
          <Link key={p.slug} to={`/blog/${p.slug}`} className="group block border-b border-gray-200 py-6">
            {p.image && <img src={p.image.src} alt="" loading="lazy" className="w-full aspect-[16/9] object-cover rounded-xl mb-4 bg-gray-100" />}
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">{label(p.category)}</p>
            <h2 className="text-xl md:text-2xl font-semibold mt-2 leading-snug group-hover:text-primary transition-colors">{p.title}</h2>
            <p className="text-gray-600 mt-2">{p.description}</p>
            <span className="inline-block mt-3 font-semibold underline underline-offset-4 decoration-2">Read the guide</span>
          </Link>
        ))}
      </section>

      <section className="px-4 md:px-8 lg:px-24 pb-20">
        <div className="bg-deep-gray text-white rounded-2xl p-8 md:p-12 flex flex-col md:flex-row md:items-center gap-6 justify-between">
          <p className="header text-3xl md:text-4xl max-w-xl">Rather we did it? Standard Klean from ₵50.</p>
          <Link to="/services" className="bg-primary text-white font-semibold px-6 py-3 rounded-lg hover:opacity-90 self-start">Book a Klean</Link>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default Blog;
