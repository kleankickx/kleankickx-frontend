// src/components/JobApplicationForm.jsx
import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';

const MAX_CV = 5 * 1024 * 1024;
const EMPTY = { full_name: '', email: '', phone: '', location: '', portfolio_url: '', cover_note: '' };

export const FORM_CSS = `
  .kkja{background:#fff;border:1px solid var(--line);border-top:2px solid var(--ink);padding:clamp(20px,4vw,40px);scroll-margin-top:88px}
  .kkja h2:focus{outline:none}
  .kkja-for{margin:10px 0 28px;font-size:18px;color:var(--muted)}
  .kkja-for b{color:var(--ink)}
  .kkja-grid{display:grid;grid-template-columns:1fr 1fr;gap:20px}
  .kkja-f{display:flex;flex-direction:column;gap:7px;min-width:0}
  .kkja-f.wide{grid-column:1 / -1}
  .kkja-f label{font-size:16px;font-weight:700}
  .kkja-f label i{font-style:normal;font-weight:400;color:var(--muted)}
  .kkja-f input:not([type=file]),.kkja-f textarea{width:100%;min-height:52px;padding:12px 14px;border:1.5px solid #8B948A;border-radius:2px;background:#fff;font:inherit;font-size:17px;color:var(--ink)}
  .kkja-f textarea{min-height:140px;line-height:1.45;resize:vertical}
  .kkja-f input[type=file]{width:100%;padding:14px;border:1.5px dashed #8B948A;border-radius:2px;background:var(--paper);font:inherit;font-size:15px}
  .kkja-f input[type=file]::file-selector-button{margin-right:14px;padding:9px 14px;border:0;border-radius:2px;background:var(--ink);color:#fff;font:inherit;font-weight:700;cursor:pointer}
  .kkja [aria-invalid=true]{border-color:var(--red) !important}
  .kkja-hint{margin:0;font-size:15px;color:var(--muted);line-height:1.4}
  .kkja-err{margin:0;font-size:15px;font-weight:600;color:var(--red);line-height:1.4}
  .kkja-privacy{grid-column:1 / -1;padding:18px;background:var(--tint);font-size:16px;line-height:1.5}
  .kkja-privacy p{margin:0 0 14px}
  .kkja-privacy a{font-weight:700;text-decoration:underline;text-underline-offset:3px}
  .kkja-privacy label{display:flex;gap:12px;align-items:flex-start;font-weight:700;cursor:pointer}
  .kkja-privacy input{flex:none;width:22px;height:22px;margin:0;accent-color:var(--green)}
  .kkja-privacy .kkja-err{margin-top:10px}
  .kkja-end{grid-column:1 / -1;display:flex;flex-direction:column;align-items:flex-start;gap:14px}
  .kkja-ref{display:inline-block;margin:24px 0;padding:14px 18px;background:var(--tint);font-size:17px}
  .kkja-ref b{display:block;margin-top:2px;font-size:26px;letter-spacing:.03em}
  .kkja-done p{margin:14px 0 0;max-width:56ch;font-size:18px;line-height:1.5}
  @media (max-width:640px){.kkja-grid{grid-template-columns:1fr}.kkja-end .kkcr-btn{width:100%}}
`;

const cvProblem = (file) => {
  if (!file) return 'Attach your CV.';
  if (!/\.(pdf|docx?)$/i.test(file.name)) return 'Your CV needs to be a PDF, DOC or DOCX file.';
  if (file.size > MAX_CV) return 'This file is larger than 5 MB. Please attach a smaller one.';
  return null;
};

const check = (form, cv, consent) => {
  const e = {};
  if (!form.full_name.trim()) e.full_name = 'Enter your full name.';
  if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) e.email = 'Enter a valid email address.';
  const digits = form.phone.replace(/\D/g, '').length;
  if (!/^\+?[\d\s().-]+$/.test(form.phone.trim()) || digits < 7 || digits > 15) e.phone = 'Enter a valid phone number, e.g. 024 123 4567.';
  const file = cvProblem(cv);
  if (file) e.cv = file;
  if (!consent) e.consent = 'Please accept the privacy notice to apply.';
  return e;
};

const failure = (err) => {
  const status = err.response?.status;
  if (status === 410) return 'This role has just closed, so we can no longer take applications for it.';
  if (status === 413) return 'Your CV is too large to send. Please attach a file under 5 MB.';
  if (status === 429) return err.response.data?.message || 'Too many tries. Please wait a while and try again.';
  return "Your application wasn't sent. Check your connection and try again. Everything you typed is still here.";
};

const Field = ({ name, label, optional, hint, error, wide, children }) => (
  <div className={`kkja-f${wide ? ' wide' : ''}`}>
    <label htmlFor={`ja-${name}`}>{label}{optional && <i> (optional)</i>}</label>
    {React.cloneElement(children, {
      id: `ja-${name}`, name, 'aria-invalid': !!error,
      'aria-describedby': [hint && `ja-${name}-hint`, error && `ja-${name}-err`].filter(Boolean).join(' ') || undefined,
    })}
    {hint && <p className="kkja-hint" id={`ja-${name}-hint`}>{hint}</p>}
    {error && <p className="kkja-err" id={`ja-${name}-err`}>{error}</p>}
  </div>
);

export default function JobApplicationForm({ job }) {
  const [form, setForm] = useState(EMPTY);
  const [cv, setCv] = useState(null);
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const [problem, setProblem] = useState('');
  const [done, setDone] = useState(null);
  // One id per form: sending it again (double click, lost connection) can't make a second application.
  const submissionId = useRef(crypto.randomUUID());
  const busy = useRef(false);
  const formRef = useRef(null);
  const doneRef = useRef(null);

  useEffect(() => {
    if (!done) return;
    doneRef.current?.focus({ preventScroll: true });
    doneRef.current?.closest('.kkja')?.scrollIntoView({ block: 'start' });
  }, [done]);

  const clear = (key) => setErrors((e) => ({ ...e, [key]: null }));
  const bind = (key) => ({
    value: form[key],
    onChange: (e) => { const { value } = e.target; setForm((f) => ({ ...f, [key]: value })); clear(key); },
  });

  const showErrors = (found) => {
    setErrors(found);
    const first = [...formRef.current.elements].find((el) => found[el.name]);
    first?.focus();
  };

  const submit = async (e) => {
    e.preventDefault();
    if (busy.current) return;
    setProblem('');
    const found = check(form, cv, consent);
    if (Object.keys(found).length) { showErrors(found); return; }
    setErrors({});
    busy.current = true;
    setSending(true);
    const body = new FormData();
    Object.entries(form).forEach(([k, v]) => body.append(k, v.trim()));
    body.append('submission_id', submissionId.current);
    body.append('consent', 'true');
    body.append('cv', cv);
    try {
      const { data } = await api.post(`/api/careers/jobs/${job.slug}/apply/`, body, { headers: { 'Content-Type': 'multipart/form-data' } });
      setDone(data);
    } catch (err) {
      const d = err.response?.status === 400 && err.response.data;
      const known = {};
      [...Object.keys(EMPTY), 'cv', 'consent'].forEach((k) => { if (d?.[k]) known[k] = [].concat(d[k])[0]; });
      if (Object.keys(known).length) showErrors(known);
      else setProblem(failure(err));
    } finally {
      busy.current = false;
      setSending(false);
    }
  };

  if (done) {
    return (
      <section className="kkja kkja-done" id="apply">
        <h2 ref={doneRef} tabIndex={-1}>Application Received!</h2>
        <p>Thanks for your interest in joining KleanKickx. We've received your application for <b>{done.job_title}</b> and our team will review it.</p>
        <p>If your profile matches what we're looking for, we'll be in touch.</p>
        <div className="kkja-ref">Your application reference<b>{done.reference}</b></div>
        <p style={{ marginTop: 0 }}><b>Fresh Kicks. Zero Stress.</b></p>
      </section>
    );
  }

  return (
    <section className="kkja" id="apply">
      <h2>Apply for this role</h2>
      <p className="kkja-for">Position: <b>{job.title}</b>. No account needed.</p>
      <form ref={formRef} className="kkja-grid" onSubmit={submit} noValidate>
        <Field name="full_name" label="Full name" error={errors.full_name}><input type="text" autoComplete="name" maxLength={120} required {...bind('full_name')} /></Field>
        <Field name="email" label="Email address" error={errors.email}><input type="email" autoComplete="email" maxLength={254} required {...bind('email')} /></Field>
        <Field name="phone" label="Phone number" error={errors.phone}><input type="tel" autoComplete="tel" maxLength={30} required {...bind('phone')} /></Field>
        <Field name="location" label="Current location" optional error={errors.location}><input type="text" maxLength={120} {...bind('location')} /></Field>
        <Field name="cv" label="CV / resume" wide hint="PDF, DOC or DOCX, up to 5 MB." error={errors.cv}>
          <input type="file" accept=".pdf,.doc,.docx" required onChange={(e) => {
            const file = e.target.files[0] || null;
            setCv(file);
            setErrors((er) => ({ ...er, cv: file ? cvProblem(file) : null }));
          }} />
        </Field>
        <Field name="portfolio_url" label="LinkedIn or portfolio link" optional wide error={errors.portfolio_url}><input type="text" inputMode="url" autoCapitalize="none" maxLength={290} {...bind('portfolio_url')} /></Field>
        <Field name="cover_note" label="Short introduction" optional wide hint="Tell us why this role is for you." error={errors.cover_note}><textarea maxLength={3000} {...bind('cover_note')} /></Field>

        <div className="kkja-privacy">
          <p>We use your details and CV only to consider you for a job at KleanKickx. Only our recruitment team can see them, and we delete them after 12 months. To see, correct or remove them sooner, email <a href="mailto:info@kleankickx.com">info@kleankickx.com</a>. Read our <Link to="/legal#privacy" target="_blank">privacy policy</Link>.</p>
          <label>
            <input type="checkbox" name="consent" checked={consent} aria-invalid={!!errors.consent} aria-describedby={errors.consent ? 'ja-consent-err' : undefined}
              onChange={(e) => { setConsent(e.target.checked); clear('consent'); }} />
            <span>I have read this notice and agree to KleanKickx using my details for recruitment.</span>
          </label>
          {errors.consent && <p className="kkja-err" id="ja-consent-err">{errors.consent}</p>}
        </div>

        <div className="kkja-end">
          {problem && <p className="kkja-err" role="alert">{problem}</p>}
          <button type="submit" className="kkcr-btn go" disabled={sending}>{sending ? 'Sending your application…' : 'Send application'}</button>
        </div>
      </form>
    </section>
  );
}
