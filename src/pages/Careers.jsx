// src/pages/Careers.jsx
// Careers page. The wording, values and jobs all come from the admin (Careers).
import React, { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';
import Footer from '../components/Footer';
import { CAREERS_CSS, JobTags, Paragraphs } from '../components/CareersShell';

// Shown while the page loads, or if it can't. Same wording the admin starts with.
const FALLBACK = {
  hero_title: 'Build Your Future With KleanKickx.',
  hero_text: "We're building more than a sneaker care brand. We're building a team of people who care about quality, creativity, customer experience, and doing great work.\n\nThink you've got what it takes? Come build with us.",
};

const css = `
  .kkcp-hero{background:var(--ink);color:#fff;padding:clamp(64px,10vw,128px) 0 clamp(56px,8vw,96px)}
  .kkcp-hero h1{font-size:clamp(54px,10.5vw,148px);line-height:.9;max-width:9.5em}
  .kkcp-hero .row{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:32px;align-items:end;margin-top:36px;padding-top:28px;border-top:2px solid rgba(255,255,255,.25)}
  .kkcp-hero p{margin:0 0 14px;max-width:56ch;font-size:19px;line-height:1.5;color:rgba(255,255,255,.86)}
  .kkcp-hero p:last-child{margin:0;color:#fff;font-weight:600}
  .kkcp-hero .kkcr-btn.go:hover{background:#fff;border-color:#fff;color:var(--ink)}
  .kkcp-life{display:grid;grid-template-columns:1fr 1.2fr;gap:28px 56px}
  .kkcp-life p{margin:0 0 16px;font-size:20px;line-height:1.5;max-width:56ch}
  .kkcp-why{background:var(--tint)}
  .kkcp-why dl{margin:36px 0 0;border-top:2px solid var(--ink)}
  .kkcp-why dl div{display:grid;grid-template-columns:1fr 1.6fr;gap:6px 40px;padding:20px 0;border-bottom:1px solid rgba(10,11,10,.18)}
  .kkcp-why dt{font-family:var(--display);text-transform:uppercase;font-size:30px;line-height:1}
  .kkcp-why dd{margin:0;font-size:18px;line-height:1.5;max-width:56ch}
  .kkcp-why .kkcr-btn{margin-top:32px}
  .kkcp-values ul{list-style:none;margin:36px 0 0;padding:0;display:grid;grid-template-columns:repeat(6,1fr);gap:14px}
  .kkcp-values li{grid-column:span 2;display:flex;flex-direction:column;justify-content:space-between;gap:36px;min-height:220px;padding:22px;background:#fff;border:1px solid var(--line)}
  /* Five cards: three on top, two wide ones below */
  .kkcp-values li:nth-child(4):nth-last-child(2),.kkcp-values li:nth-child(5):last-child{grid-column:span 3}
  .kkcp-values li:first-child{background:var(--green);border-color:var(--green);color:#fff}
  .kkcp-values li:nth-child(4){background:var(--ink);border-color:var(--ink);color:#fff}
  .kkcp-values h3{font-family:var(--display);text-transform:uppercase;font-size:30px;line-height:1.05;text-wrap:balance}
  .kkcp-values p{margin:0;font-size:17px;line-height:1.45}
  .kkcp-roles{background:#fff;border-top:2px solid var(--ink)}
  .kkcp-list{list-style:none;margin:36px 0 0;padding:0;border-top:2px solid var(--ink)}
  .kkcp-list a{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px 32px;align-items:center;padding:26px 0;border-bottom:1px solid var(--line);color:inherit;text-decoration:none}
  .kkcp-list h3{font-size:28px;font-weight:700;line-height:1.1;transition:color .2s}
  .kkcp-list a:hover h3{color:var(--green)}
  .kkcp-list p{margin:8px 0 12px;font-size:17px;line-height:1.45;color:var(--muted);max-width:64ch}
  .kkcp-list a:hover .kkcr-btn{background:var(--ink);color:#fff}
  .kkcp-list a:hover .ar{transform:translateX(5px)}
  .kkcp-roles .kkcr-note{margin-top:36px;background:var(--paper)}
  .kkcp-wait{margin-top:36px;height:120px;background:var(--paper)}
  @media (max-width:860px){
    .kkcp-values ul{grid-template-columns:1fr 1fr}
    .kkcp-values li,.kkcp-values li:nth-child(4):nth-last-child(2){grid-column:span 1;min-height:190px}
    .kkcp-values li:nth-child(5):last-child{grid-column:1 / -1;min-height:0}
  }
  @media (max-width:700px){
    .kkcr-sec{padding:52px 0}
    .kkcp-hero .row,.kkcp-life,.kkcp-why dl div,.kkcp-list a{grid-template-columns:1fr}
    .kkcp-hero .kkcr-btn,.kkcp-list .kkcr-btn{width:100%}
    .kkcp-life p{font-size:18px}
  }
  @media (max-width:520px){
    .kkcp-values ul{grid-template-columns:1fr}
    .kkcp-values li{min-height:0;gap:18px}
  }
`;

export default function Careers() {
  const [data, setData] = useState(null);
  const [failed, setFailed] = useState(false);

  const load = useCallback(() => {
    setFailed(false);
    api.get('/api/careers/').then((r) => setData(r.data)).catch(() => setFailed(true));
  }, []);
  useEffect(load, [load]);

  const c = data?.content || FALLBACK;

  return (
    <><div className="kkcr">
      <style>{CAREERS_CSS + css}</style>

      <section className="kkcp-hero">
        <div className="kkcr-wrap">
          <h1>{c.hero_title}</h1>
          <div className="row">
            <div><Paragraphs text={c.hero_text} /></div>
            <Link to="/careers#roles" className="kkcr-btn go">Explore Open Roles <span className="ar" aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>

      {c.life_text && (
        <section className="kkcr-sec">
          <div className="kkcr-wrap kkcp-life">
            <h2>{c.life_title}</h2>
            <div><Paragraphs text={c.life_text} /></div>
          </div>
        </section>
      )}

      {c.why?.length > 0 && (
        <section className="kkcr-sec kkcp-why">
          <div className="kkcr-wrap">
            <h2>{c.why_title}</h2>
            <dl>{c.why.map((w) => <div key={w.title}><dt>{w.title}</dt><dd>{w.text}</dd></div>)}</dl>
            <Link to="/careers#roles" className="kkcr-btn">See available roles <span className="ar" aria-hidden="true">→</span></Link>
          </div>
        </section>
      )}

      {c.values?.length > 0 && (
        <section className="kkcr-sec kkcp-values">
          <div className="kkcr-wrap">
            <h2>{c.values_title}</h2>
            <ul>{c.values.map((v) => <li key={v.title}><h3>{v.title}</h3><p>{v.text}</p></li>)}</ul>
          </div>
        </section>
      )}

      <section className="kkcr-sec kkcp-roles" id="roles">
        <div className="kkcr-wrap">
          <h2>Open Opportunities</h2>
          {failed && (
            <div className="kkcr-note" role="alert">
              <h3>We couldn't load the roles</h3>
              <p>Check your connection and try again.</p>
              <button type="button" className="kkcr-btn" onClick={load}>Try again</button>
            </div>
          )}
          {!failed && !data && <div className="kkcp-wait" role="status" aria-label="Loading roles" />}
          {data && data.jobs.length === 0 && (
            <div className="kkcr-note">
              <h3>No Open Roles at the Moment.</h3>
              <p>We're always building something exciting. Check back for future opportunities to join the KleanKickx team.</p>
            </div>
          )}
          {data && data.jobs.length > 0 && (
            <ul className="kkcp-list">
              {data.jobs.map((job) => (
                <li key={job.slug}>
                  <Link to={`/careers/${job.slug}`}>
                    <div>
                      <h3>{job.title}</h3>
                      <p>{job.short_description}</p>
                      <JobTags job={job} />
                    </div>
                    <span className="kkcr-btn">View Role <span className="ar" aria-hidden="true">→</span></span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </div>
    <Footer /></>
  );
}
