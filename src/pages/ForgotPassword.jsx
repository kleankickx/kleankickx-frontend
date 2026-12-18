// src/pages/ForgotPassword.jsx
// Ask for a link to choose a new password. Same shell and parts as Log in and Sign up.
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../api';
import AuthLayout, { Field, SubmitButton, apiError } from '../components/AuthLayout';

const validEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [touched, setTouched] = useState(false);
  const [loading, setLoading] = useState(false);
  const [sentTo, setSentTo] = useState('');

  const send = async () => {
    setLoading(true);
    setError('');
    try {
      await api.post('/api/users/password/reset/', { email: email.trim() });
      setSentTo(email.trim());
      return true;
    } catch (err) {
      setError(err?.response?.status === 429
        ? "You've asked for a link several times already. Use the newest email we sent, or try again in an hour."
        : apiError(err, "We couldn't send the link. Please try again."));
      return false;
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setTouched(true);
    if (!validEmail(email)) return setError('Please enter a valid email address.');
    await send();
  };

  const sendAgain = async () => {
    if (await send()) toast.success('We sent another link. Use the newest email.');
  };

  const startOver = () => { setSentTo(''); setEmail(''); setError(''); setTouched(false); };

  return (
    <AuthLayout
      title="Forgot password"
      subtitle="Enter the email you signed up with and we'll send you a link to choose a new password."
    >
      {error && <p className="kka-note err" role="alert">{error}</p>}

      {sentTo ? (
        <>
          <p className="kka-note" role="status">
            <span>We've sent a link to <strong>{sentTo}</strong>. Open it to choose a new password. It can take a minute to arrive, so check your spam folder too.</span>
          </p>
          <SubmitButtonLike onClick={sendAgain} busy={loading}>Send the link again</SubmitButtonLike>
          <p style={{ margin: '16px 0 0' }}>
            <button type="button" className="kka-link" onClick={startOver} disabled={loading}>Use a different email</button>
          </p>
        </>
      ) : (
        <form onSubmit={handleSubmit} noValidate>
          <Field id="email" label="Email" type="email" inputMode="email" autoComplete="email" placeholder="you@example.com"
            value={email} onChange={(e) => { setEmail(e.target.value); setError(''); }} disabled={loading}
            invalid={touched && !validEmail(email)} />
          <SubmitButton busy={loading} busyLabel="Sending the link…">Send the link</SubmitButton>
        </form>
      )}

      <p className="kka-switch">
        <span>Remembered it?</span>
        <Link to="/auth/login">Back to log in <span aria-hidden="true">→</span></Link>
      </p>
    </AuthLayout>
  );
};

// The submit button's look, for an action outside a form.
const SubmitButtonLike = ({ onClick, busy, children }) => (
  <button type="button" className="kka-btn" onClick={onClick} disabled={busy}>
    {busy ? <><span className="kka-spin" aria-hidden="true" /> Sending…</> : <>{children} <span className="ar" aria-hidden="true">→</span></>}
  </button>
);

export default ForgotPassword;
