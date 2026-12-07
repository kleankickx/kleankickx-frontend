// src/pages/BlogPost.jsx — one guide. Same content as the pre-rendered page in src/seo/site.js.
import { Link, useParams } from 'react-router-dom';
import Footer from '../components/Footer';
import NotFound from './NotFound';
import { postBySlug, splitSteps } from '../content/blogPosts';
import { trackEvent } from '../utils/analytics';

const LABEL = { Commercial: 'Our services', Local: 'Around Accra' };

const BlogPost = () => {
  const { slug } = useParams();
  const post = postBySlug(slug);
  if (!post) return <NotFound />;
  const related = post.related.map(postBySlug).filter(Boolean);
  const date = new Date(post.datePublished).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  const ctaClick = (where) => trackEvent('blog_cta_click', { post_slug: post.slug, cta: post.cta.label, placement: where });

  return (
    <div className="bg-white">
      <article className="px-4 md:px-8 pt-28 md:pt-36 pb-12 max-w-3xl mx-auto">
        <nav aria-label="Breadcrumb" className="text-sm text-gray-500">
          <Link to="/blog" className="hover:text-gray-900 underline underline-offset-4">Blog</Link>
          <span className="mx-2">/</span>
          <span>{LABEL[post.category] || post.category}</span>
        </nav>
        <h1 className="header text-4xl md:text-6xl mt-4 leading-[1.05]">{post.title}</h1>
        <p className="text-sm text-gray-500 mt-4">By KleanKickx Sneaker Care · <time dateTime={post.datePublished}>{date}</time></p>

        {post.image && (
          <figure className="mt-8">
            <img src={post.image.src} alt={post.image.alt} className="w-full rounded-2xl bg-gray-100" loading="eager" fetchPriority="high" />
            <figcaption className="text-sm text-gray-500 mt-2">{post.image.caption}</figcaption>
          </figure>
        )}

        <p className="text-lg md:text-xl text-gray-700 mt-8 leading-relaxed">{post.intro}</p>

        {post.sections.map((s) => (
          <section key={s.heading} className="mt-10">
            <h2 className="text-2xl md:text-3xl font-bold">{s.heading}</h2>
            {splitSteps(s.body) ? (
              <ol className="mt-4 space-y-3">
                {splitSteps(s.body).map((step, i) => (
                  <li key={i} className="flex gap-4 text-gray-700 text-lg leading-relaxed">
                    <span className="font-bold text-primary tabular-nums shrink-0">{String(i + 1).padStart(2, '0')}</span><span>{step}</span>
                  </li>
                ))}
              </ol>
            ) : (
              <p className="text-gray-700 mt-3 text-lg leading-relaxed">{s.body}</p>
            )}
          </section>
        ))}

        <aside className="mt-12 bg-[#E9F4E7] rounded-2xl p-6 md:p-8">
          <p className="text-lg font-semibold">{post.cta.text}</p>
          <Link to={post.cta.to} onClick={() => ctaClick('inline')}
            className="inline-block mt-4 bg-primary text-white font-semibold px-6 py-3 rounded-lg hover:opacity-90">
            {post.cta.label}
          </Link>
        </aside>

        {post.faqs.length > 0 && (
          <section className="mt-12">
            <h2 className="text-2xl md:text-3xl font-bold">Frequently asked questions</h2>
            <div className="mt-4 border-t-2 border-gray-900">
              {post.faqs.map((f) => (
                <details key={f.question} className="border-b border-gray-200 py-4 group">
                  <summary className="font-semibold text-lg cursor-pointer list-none flex justify-between gap-4">
                    {f.question}<span className="text-primary group-open:rotate-45 transition-transform" aria-hidden>+</span>
                  </summary>
                  <p className="text-gray-700 mt-3">{f.answer}</p>
                </details>
              ))}
            </div>
          </section>
        )}

        {post.sources.length > 0 && (
          <section className="mt-12">
            <h2 className="text-lg font-bold">References</h2>
            <ul className="mt-2 space-y-1 text-sm">
              {post.sources.map((s) => (
                <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="text-gray-600 underline underline-offset-4 hover:text-gray-900">{s.label}</a></li>
              ))}
            </ul>
          </section>
        )}
      </article>

      {related.length > 0 && (
        <section className="bg-[#F7F9F6] border-t border-gray-200 px-4 md:px-8 lg:px-24 py-14">
          <h2 className="header text-3xl md:text-4xl">Related guides.</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mt-8">
            {related.map((r) => (
              <Link key={r.slug} to={`/blog/${r.slug}`} className="group border-t-2 border-gray-900 pt-4">
                <p className="font-semibold leading-snug group-hover:text-primary transition-colors">{r.title}</p>
              </Link>
            ))}
          </div>
          <Link to="/blog" className="inline-block mt-10 font-semibold underline underline-offset-4 decoration-2">All guides</Link>
        </section>
      )}
      <Footer />
    </div>
  );
};

export default BlogPost;
