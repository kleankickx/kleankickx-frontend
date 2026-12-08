// src/pages/CareerJob.jsx
// One job: the full description, then the application form.
import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import api from '../api';
import Footer from '../components/Footer';
import JobApplicationForm, { FORM_CSS } from '../components/JobApplicationForm';
import { CAREERS_CSS, FormattedText, JobTags } from '../components/CareersShell';
import { SITE_URL, canonicalFor } from '../seo/site';

const css = `
  .kkcj-wrap{max-width:860px;margin:0 auto;padding:0 20px 80px}
  .kkcj-back{display:inline-flex;gap:8px;margin-top:32px;font-size:16px;font-weight:700;color:var(--muted);text-decoration:none}
  .kkcj-back:hover{color:var(--ink)}
  .kkcj-head{padding:20px 0 28px;border-bottom:2px solid var(--ink)}
  .kkcj-head h1{font-size:clamp(46px,7.5vw,88px);line-height:.95;overflow-wrap:break-word}
  .kkcj-head .kkcr-tags{margin-top:18px;font-size:17px}
  .kkcj-cta{display:flex;flex-wrap:wrap;gap:12px;margin-top:26px}
  .kkcj-body{padding:12px 0 48px}
  .kkcj-sec{margin-top:36px;font-size:18px;line-height:1.6;max-width:66ch;overflow-wrap:break-word}
  .kkcj-sec h2{margin-bottom:14px;font-size:34px;line-height:1}
  .kkcj-sec h3{margin:20px 0 6px;font-size:20px;font-weight:700}
  .kkcj-sec p{margin:0 0 12px}
  .kkcj-sec ul{list-style:none;margin:0 0 12px;padding:0;display:grid;gap:8px}
  .kkcj-sec li{position:relative;padding-left:20px}
  .kkcj-sec li::before{content:"";position:absolute;left:0;top:.6em;width:8px;height:8px;background:var(--green)}
  .kkcj .kkcr-note{margin-top:32px}
  .kkcj-wait{margin-top:32px;height:280px;background:#EDF1EB}
  @media (max-width:560px){.kkcj-cta .kkcr-btn{width:100%}}
`;

const SCHEMA_TYPE = { full_time: 'FULL_TIME', part_time: 'PART_TIME', contract: 'CONTRACTOR', internship: 'INTERN', national_service: 'OTHER', temporary: 'TEMPORARY' };

// Google Jobs listing
const jobSchema = (job) => ({
  '@context': 'https://schema.org',
  '@type': 'JobPosting',
  title: job.title,
  description: [job.description, job.responsibilities, job.qualifications, job.experience].filter(Boolean).join('\n\n'),
  identifier: { '@type': 'PropertyValue', name: 'KleanKickx', value: job.job_id },
  datePosted: job.published_at,
  ...(job.deadline && { validThrough: `${job.deadline}T23:59:59Z` }),
  employmentType: SCHEMA_TYPE[job.employment_type],
  hiringOrganization: { '@type': 'Organization', name: 'KleanKickx', sameAs: SITE_URL },
  jobLocation: { '@type': 'Place', address: { '@type': 'PostalAddress', addressLocality: job.location, addressCountry: 'GH' } },
  directApply: true,
});

const SECTIONS = [['description', 'The role'], ['responsibilities', "What you'll do"], ['qualifications', 'Qualifications'], ['experience', 'Experience']];

function JobPage({ slug }) {
  const [job, setJob] = useState(null);
  const [state, setState] = useState('loading'); // loading | ready | gone | failed
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let live = true;
    setState('loading');
    api.get(`/api/careers/jobs/${slug}/`)
      .then((r) => { if (live) { setJob(r.data); setState('ready'); } })
      .catch((e) => { if (live) setState(e.response?.status === 404 ? 'gone' : 'failed'); });
    return () => { live = false; };
  }, [slug, attempt]);

  // Seo.jsx marks unknown addresses "noindex"; an open job should be found in search.
  useEffect(() => {
    if (!job) return undefined;
    document.title = `${job.title}, ${job.location} | Careers at KleanKickx`;
    document.head.querySelector('meta[name="description"]')?.setAttribute('content', job.short_description);
    document.head.querySelector('meta[name="robots"]')?.setAttribute('content', 'index,follow');
    const link = document.createElement('link');
    link.rel = 'canonical';
    link.href = canonicalFor(`/careers/${slug}`).replace(/\/$/, '');
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(jobSchema(job));
    document.head.append(link, script);
    return () => { link.remove(); script.remove(); };
  }, [job, slug]);

  const backendUrl = import.meta.env.VITE_BACKEND_URL || '';

  return (
    <><div className="kkcr kkcj">
      <style>{CAREERS_CSS + FORM_CSS + css}</style>
      <div className="kkcj-wrap">
        <Link to="/careers#roles" className="kkcj-back"><span aria-hidden="true">←</span> All roles</Link>

        {state === 'loading' && <div className="kkcj-wait" role="status" aria-label="Loading role" />}
        {state === 'gone' && (
          <div className="kkcr-note">
            <h3>This role is closed</h3>
            <p>It's no longer taking applications. See what else is open.</p>
            <Link to="/careers#roles" className="kkcr-btn">See open roles</Link>
          </div>
        )}
        {state === 'failed' && (
          <div className="kkcr-note" role="alert">
            <h3>We couldn't load this role</h3>
            <p>Check your connection and try again.</p>
            <button type="button" className="kkcr-btn" onClick={() => setAttempt((n) => n + 1)}>Try again</button>
          </div>
        )}
        {state === 'ready' && (
          <>
            <header className="kkcj-head">
              <h1>{job.title}</h1>
              <JobTags job={job} />
              <div className="kkcj-cta">
                <a href="#apply" className="kkcr-btn go" onClick={(e) => { e.preventDefault(); document.getElementById('apply')?.scrollIntoView({ block: 'start' }); document.getElementById('ja-full_name')?.focus({ preventScroll: true }); }}>Apply for This Role <span className="ar" aria-hidden="true">→</span></a>
                {job.has_document && (
                  <a href={`${backendUrl}/api/careers/jobs/${slug}/document/`} target="_blank" rel="noopener noreferrer" className="kkcr-btn">View job advert</a>
                )}
              </div>
            </header>
            <div className="kkcj-body">
              {SECTIONS.filter(([key]) => job[key]?.trim()).map(([key, title]) => (
                <section className="kkcj-sec" key={key}><h2>{title}</h2><FormattedText text={job[key]} /></section>
              ))}
            </div>
            <JobApplicationForm job={job} />
          </>
        )}
      </div>
    </div>
    <Footer /></>
  );
}

// A fresh page (and form) for each job.
export default function CareerJob() {
  const { slug } = useParams();
  return <JobPage key={slug} slug={slug} />;
}
