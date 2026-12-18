// src/pages/ResetPassword.jsx
// Where the emailed link lands: choose a new password (or a first one, for an account
// made with an order). Same shell and parts as Log in and Sign up.
import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../api';
import AuthLayout, { Field, SubmitButton, apiError } from '../components/AuthLayout';

const MIN_PW = 8;
// The server's answer when a link is out of date or has been used: offer a fresh one.
const DEAD_LINK = /(invalid|expired|already been used)/i;

const ResetPassword = () => {
  const { uid, token } = useParams();
  const navigate = useNavigate();

  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [touched, setTouched] = useState(false);
  const [loading, setLoading] = useState(false);
  // An expired link can ask for a new one; it goes to the account's own inbox.
  const [resend, setResend] = useState({ busy: false, done: '' });

  const pwOk = newPassword.length >= MIN_PW;
  const matches = confirmPassword.length > 0 && confirmPassword === newPassword;

  const resendLink = async () => {
    setResend({ busy: true, done: '' });
    try {
      const { data } = await api.post('/api/users/password/reset/resend/', { uid });
      setResend({ busy: false, done: data.message || "We've emailed you a new link. Open the newest email and use that link." });
    } catch (err) {
      setResend({ busy: false, done: '' });
      toast.error(apiError(err, "We couldn't send a new link. Use \"Forgot password\" instead."));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setTouched(true);
    setError('');
    if (!pwOk) return setError(`Your password needs at least ${MIN_PW} characters.`);
    if (!matches) return setError('The two passwords don’t match.');

    setLoading(true);
    try {
      await api.post('/api/users/password/reset/confirm/', {
        uid,
        token,
        new_password: newPassword,
        confirm_password: confirmPassword,
      });
      toast.success('Password saved. You can log in now.');
      navigate('/auth/login');
    } catch (err) {
      setError(apiError(err, "We couldn't save your password. Please try again."));
      setLoading(false);
    }
  };

  const deadLink = DEAD_LINK.test(error);

  return (
    <AuthLayout
      title="Set a password"
      subtitle="Choose a password for your KleanKickx account. You'll use it with your email to log in."
    >
      {!uid || !token ? (
        <p className="kka-note err" role="alert">
          <span>This link is incomplete. <Link to="/forgot-password">Ask for a new one</Link>.</span>
        </p>
      ) : (
        <>
          {error && (
            <p className="kka-note err" role="alert">
              <span>
                {error}
                {deadLink && !resend.done && (
                  <>
                    {' '}
                    <button type="button" onClick={resendLink} disabled={resend.busy}>
                      {resend.busy ? 'Sending…' : 'Email me a new link'}
                    </button>
                  </>
                )}
              </span>
            </p>
          )}
          {resend.done && <p className="kka-note" role="status">{resend.done}</p>}

          <form onSubmit={handleSubmit} noValidate>
            <Field id="newPassword" label="New password" type="password" autoComplete="new-password"
              placeholder={`At least ${MIN_PW} characters`}
              value={newPassword} onChange={(e) => setNewPassword(e.target.value)} disabled={loading}
              invalid={touched && !pwOk}
              hint={(
                <p className={`kka-hint ${pwOk ? 'ok' : ''}`}>
                  <span className="dot" aria-hidden="true">{pwOk ? '✓' : ''}</span>
                  At least {MIN_PW} characters{newPassword && !pwOk ? ` (${MIN_PW - newPassword.length} to go)` : ''}
                </p>
              )} />
            <Field id="confirmPassword" label="Confirm password" type="password" autoComplete="new-password"
              placeholder="Type it again"
              value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} disabled={loading}
              invalid={touched && !matches}
              hint={confirmPassword && (
                <p className={`kka-hint ${matches ? 'ok' : ''}`}>
                  <span className="dot" aria-hidden="true">{matches ? '✓' : ''}</span>
                  {matches ? 'Passwords match' : 'Passwords don’t match yet'}
                </p>
              )} />
            <SubmitButton busy={loading} busyLabel="Saving your password…">Save password</SubmitButton>
          </form>
        </>
      )}

      <p className="kka-switch">
        <span>Remembered it?</span>
        <Link to="/auth/login">Back to log in <span aria-hidden="true">→</span></Link>
      </p>
    </AuthLayout>
  );
};

export default ResetPassword;
