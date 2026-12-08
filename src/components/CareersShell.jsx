// src/components/CareersShell.jsx
// Shared look for the careers page and the job pages.
import React from 'react';

export const CAREERS_CSS = `
  .kkcr{--ink:#0A0B0A;--paper:#F7F9F6;--line:#D9DFD7;--muted:#4D564C;--green:#1A7A1A;--green-hi:#4CB84C;--tint:#E9F4E7;--red:#B42318;
    --display:"Anton","Arial Narrow",Impact,sans-serif;--spring:cubic-bezier(.2,1.25,.3,1);
    background:var(--paper);color:var(--ink);font-family:"League Spartan",system-ui,sans-serif;min-height:100vh}
  .kkcr-wrap{max-width:1160px;margin:0 auto;padding:0 20px}
  .kkcr h1,.kkcr h2,.kkcr h3{margin:0;font-weight:400}
  .kkcr h1,.kkcr h2{font-family:var(--display);text-transform:uppercase;text-wrap:balance}
  .kkcr h2{font-size:clamp(38px,5vw,64px);line-height:.95}
  .kkcr-sec{padding:72px 0;scroll-margin-top:72px}
  .kkcr-btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:54px;padding:8px 24px;border:2px solid var(--ink);border-radius:2px;background:transparent;
    color:var(--ink);font:inherit;font-size:16px;font-weight:700;text-decoration:none;cursor:pointer;transition:background .2s,color .2s,border-color .2s}
  .kkcr-btn .ar{transition:transform .3s var(--spring)}
  .kkcr-btn:hover:not(:disabled){background:var(--ink);color:#fff}
  .kkcr-btn:hover:not(:disabled) .ar{transform:translateX(5px)}
  .kkcr-btn.go{background:var(--green);border-color:var(--green);color:#fff}
  .kkcr-btn.go:hover:not(:disabled){background:var(--ink);border-color:var(--ink)}
  .kkcr-btn:disabled{opacity:.55;cursor:default}
  .kkcr :focus-visible{outline:2px solid var(--green);outline-offset:3px}
  .kkcr-tags{display:flex;flex-wrap:wrap;gap:6px 18px;margin:0;padding:0;list-style:none;font-size:15px;color:var(--muted)}
  .kkcr-tags b{color:var(--ink);font-weight:700}
  .kkcr-note{padding:40px 28px;background:#fff;border:1px solid var(--line);text-align:center}
  .kkcr-note h3{font-family:var(--display);text-transform:uppercase;font-size:34px;line-height:1.05}
  .kkcr-note p{margin:12px auto 0;max-width:46ch;color:var(--muted);font-size:17px;line-height:1.5}
  .kkcr-note .kkcr-btn{margin-top:20px}
`;

const formatDay = (iso) => new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

// Text typed in the admin, blank lines between paragraphs.
export const Paragraphs = ({ text, className }) => (text || '').split(/\r?\n\s*\r?\n/).filter((p) => p.trim())
  .map((p, i) => <p key={i} className={className}>{p.trim()}</p>);

const bold = (text) => text.split(/\*\*(.+?)\*\*/g).map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part));

// Job text typed in the admin: "- " is a bullet, "## " a heading, **bold**. Built from
// React elements, so nothing typed there can ever run as HTML.
export const FormattedText = ({ text }) => {
  const blocks = [];
  (text || '').split(/\r?\n/).forEach((raw) => {
    const line = raw.trim();
    const last = blocks[blocks.length - 1];
    if (!line) blocks.push({ type: 'gap' });
    else if (/^#{1,3}\s/.test(line)) blocks.push({ type: 'h', text: line.replace(/^#+\s*/, '') });
    else if (/^[-*•]\s+/.test(line)) {
      const item = line.replace(/^[-*•]\s+/, '');
      if (last?.type === 'ul') last.items.push(item);
      else blocks.push({ type: 'ul', items: [item] });
    } else if (last?.type === 'p') last.lines.push(line);
    else blocks.push({ type: 'p', lines: [line] });
  });
  return blocks.map((b, i) => {
    if (b.type === 'h') return <h3 key={i}>{bold(b.text)}</h3>;
    if (b.type === 'ul') return <ul key={i}>{b.items.map((t, j) => <li key={j}>{bold(t)}</li>)}</ul>;
    if (b.type === 'p') return <p key={i}>{b.lines.map((t, j) => <React.Fragment key={j}>{j > 0 && <br />}{bold(t)}</React.Fragment>)}</p>;
    return null;
  });
};

export const JobTags = ({ job }) => (
  <ul className="kkcr-tags">
    <li><b>{job.location}</b></li>
    <li>{job.employment_type_label}</li>
    {job.department && <li>{job.department}</li>}
    {job.deadline && <li>Apply by <b>{formatDay(job.deadline)}</b></li>}
  </ul>
);
