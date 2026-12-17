// src/pages/NotFound.jsx
// Shown for any address the site doesn't have. Same look as the newer pages: paper background,
// ink type, KleanKickx green. Points people to where they most likely meant to go, and keeps
// a referral code (?ref=) if one came with the link.
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Footer from '../components/Footer';

const PLACES = [
  { to: '/services', label: 'Book a Klean', note: 'Pick a service and schedule a pickup' },
  { to: '/rate-and-services', label: 'Prices', note: 'What each service costs' },
  { to: '/orders', label: 'My orders', note: 'Track an order or pay for one' },
  { to: '/vouchers', label: 'Vouchers', note: 'Gift a Klean or buy in bulk' },
  { to: '/blog', label: 'Blog', note: 'Sneaker care tips and news' },
  { to: '/careers', label: 'Careers', note: 'Join the team' },
];

const css = `
  .kk404{--ink:#0A0B0A;--paper:#F7F9F6;--line:#D9DFD7;--muted:#4D564C;--green:#1A7A1A;
    --display:"Anton","Arial Narrow",Impact,sans-serif;--spring:cubic-bezier(.2,1.25,.3,1);
    background:var(--paper);color:var(--ink);font-family:"League Spartan",system-ui,sans-serif}
  .kk404-wrap{max-width:1200px;margin:0 auto;padding:48px 20px 72px}
  .kk404-eyebrow{margin:0;font-size:12px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:var(--green)}
  .kk404-hero{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:end;gap:24px;padding-bottom:28px;border-bottom:2px solid var(--ink)}
  .kk404-hero h1{margin:10px 0 0;font-family:var(--display);font-weight:400;text-transform:uppercase;font-size:clamp(48px,7.5vw,96px);line-height:.9}
  .kk404-hero h1 em{font-style:normal;color:var(--green)}
  .kk404-code{margin:0;font-family:var(--display);font-weight:400;font-size:clamp(88px,15vw,200px);line-height:.8;color:transparent;
    -webkit-text-stroke:2px var(--ink);font-variant-numeric:tabular-nums;user-select:none}
  .kk404-sub{margin:16px 0 0;max-width:52ch;color:var(--muted);font-size:17px;line-height:1.5}
  .kk404-path{display:inline-block;max-width:100%;margin-top:10px;padding:4px 8px;background:#fff;border:1px solid var(--line);border-radius:2px;
    font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:13px;color:var(--ink);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;vertical-align:bottom}
  .kk404-actions{display:flex;flex-wrap:wrap;gap:10px;margin-top:28px}
  .kk404-btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;height:52px;padding:0 22px;border:2px solid var(--green);border-radius:2px;
    background:var(--green);color:#fff;font:inherit;font-size:15px;font-weight:700;text-decoration:none;cursor:pointer;transition:background .2s,border-color .2s,color .2s}
  .kk404-btn .ar{transition:transform .3s var(--spring)}
  .kk404-btn:hover{background:var(--ink);border-color:var(--ink);color:#fff}
  .kk404-btn:hover .ar{transform:translateX(5px)}
  .kk404-btn.ghost{background:transparent;color:var(--ink);border-color:var(--ink)}
  .kk404-btn.ghost:hover{background:var(--ink);color:#fff}
  .kk404-ref{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px;margin-top:28px;padding:20px 22px;
    background:var(--ink);color:#fff;border-radius:2px}
  .kk404-ref p{margin:0;font-size:16px;line-height:1.4}
  .kk404-ref b{color:#7FD67F;letter-spacing:.04em}
  .kk404-ref .kk404-btn:hover{background:#fff;border-color:#fff;color:var(--ink)}
  .kk404-list-h{margin:48px 0 0;font-size:12px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:var(--muted)}
  .kk404-list{list-style:none;margin:12px 0 0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));border-top:1px solid var(--line)}
  .kk404-list a{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:18px 4px;border-bottom:1px solid var(--line);
    color:var(--ink);text-decoration:none;transition:color .2s,padding .3s var(--spring)}
  .kk404-list a:hover{color:var(--green);padding-left:10px}
  .kk404-list strong{display:block;font-size:18px;font-weight:700}
  .kk404-list span.note{display:block;margin-top:2px;font-size:14px;color:var(--muted)}
  .kk404-list .ar{font-size:20px;transition:transform .3s var(--spring)}
  .kk404-list a:hover .ar{transform:translateX(5px)}
  @media (max-width:640px){
    .kk404-wrap{padding-top:32px}
    .kk404-hero{grid-template-columns:1fr}
    .kk404-code{order:-1}
    .kk404-actions .kk404-btn{flex:1 1 100%}
  }
  @media (prefers-reduced-motion:reduce){.kk404 *{transition:none!important}}
`;

const NotFound = () => {
  const { pathname, search } = useLocation();
  const navigate = useNavigate();
  const referralCode = new URLSearchParams(search).get('ref');
  const canGoBack = typeof window !== 'undefined' && window.history.length > 1;

  return (
    <>
      <div className="kk404">
        <style>{css}</style>
        <div className="kk404-wrap">
          <div className="kk404-hero">
            <div>
              <p className="kk404-eyebrow">Page not found</p>
              <h1>This page <em>walked off.</em></h1>
              <p className="kk404-sub">
                The link may be old or mistyped. We couldn't find{' '}
                <span className="kk404-path" title={pathname}>kleankickx.com{pathname}</span>
              </p>
            </div>
            <p className="kk404-code" aria-hidden="true">404</p>
          </div>

          {referralCode && (
            <div className="kk404-ref">
              <p>You were invited with the referral code <b>{referralCode}</b>. Sign up and the code goes with you.</p>
              <Link className="kk404-btn" to={`/auth/register?ref=${encodeURIComponent(referralCode)}`}>
                Sign up with this code <span className="ar" aria-hidden="true">→</span>
              </Link>
            </div>
          )}

          <div className="kk404-actions">
            <Link className="kk404-btn" to="/services">Book a Klean <span className="ar" aria-hidden="true">→</span></Link>
            <Link className="kk404-btn ghost" to="/">Go to the home page</Link>
            {canGoBack && (
              <button type="button" className="kk404-btn ghost" onClick={() => navigate(-1)}>Go back</button>
            )}
          </div>

          <h2 className="kk404-list-h">Or try one of these</h2>
          <ul className="kk404-list">
            {PLACES.map((p) => (
              <li key={p.to}>
                <Link to={p.to}>
                  <span><strong>{p.label}</strong><span className="note">{p.note}</span></span>
                  <span className="ar" aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default NotFound;
