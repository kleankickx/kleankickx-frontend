// The KleanKrew Creator Agreement, as creators read it before ticking the box.
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';
import { ACCOUNT_CSS } from '../components/AccountShell';
import { KREW_CSS } from './Krew';
import { AGREEMENT, AGREEMENT_DATE, AGREEMENT_VERSION } from '../content/krewAgreement';

export const DOC_CSS = `
  .kkkt{max-width:760px;padding-bottom:56px}
  .kkkt h2{margin:34px 0 8px;font-size:20px}
  .kkkt p{margin:10px 0 0;font-size:16px;line-height:1.65}
  .kkkt ul{list-style:disc;margin:10px 0 0;padding-left:22px;font-size:16px;line-height:1.65}
  .kkkt li+li{margin-top:6px}
  .kkkt .toc{margin-top:18px;background:#fff;border:1px solid var(--line);padding:16px 18px;columns:2;column-gap:24px;font-size:14.5px;line-height:1.8}
  .kkkt .toc a{color:inherit}
  .kkkt-tldr{border:2px solid var(--green);background:var(--tint);padding:18px;margin-top:20px}
  .kkkt-tldr ul{margin-top:6px}
  @media (max-width:620px){.kkkt .toc{columns:1}}
`;

const anchor = (h) => `s${h.split('.')[0]}`;

export default function KrewTerms() {
  return (
    <div className="kkac">
      <style>{ACCOUNT_CSS + KREW_CSS + DOC_CSS}</style>
      <section className="kkk-hero">
        <div className="kkac-wrap">
          <p className="kkac-eyebrow">KleanKrew</p>
          <h1>Creator <span>Agreement</span></h1>
          <p>Version {AGREEMENT_VERSION} · {AGREEMENT_DATE}. You accept it by ticking the box when you apply. Plain words, no small print.</p>
        </div>
      </section>
      <div className="kkac-wrap kkkt">
        <div className="kkkt-tldr">
          <b>The short version</b>
          <ul>
            <li>Put your link in your bio. Your followers get 20% off their first order. You earn 15% of a new customer&apos;s first order and 10% of their orders for 90 days.</li>
            <li>Withdraw from ₵50 to Mobile Money every month, or spend your earnings on Kleans.</li>
            <li>Free Kleans every month to create content with. No scripts, no campaigns: create your way, and say #ad.</li>
            <li>Content made with your free Kleans is co-owned. Both of us can use it freely.</li>
            <li>We review every partnership every 30 days. What you&apos;ve earned is always yours.</li>
          </ul>
        </div>
        <nav className="toc" aria-label="Sections">
          {AGREEMENT.map(([h]) => <div key={h}><a href={`#${anchor(h)}`}>{h}</a></div>)}
        </nav>
        {AGREEMENT.map(([h, body]) => (
          <section key={h} id={anchor(h)}>
            <h2>{h}</h2>
            {body.map((b, i) => (Array.isArray(b)
              ? <ul key={i}>{b.map((li) => <li key={li}>{li}</li>)}</ul>
              : <p key={i}>{b}</p>))}
          </section>
        ))}
        <p style={{ marginTop: 34 }}>Questions? Email <a href="mailto:info@kleankickx.com">info@kleankickx.com</a>. See also the <Link to="/krew/guide">creator guide</Link>.</p>
        <div className="kkac-actions" style={{ marginTop: 18 }}><Link className="kkac-btn go" to="/krew#apply">Apply to the KleanKrew <span className="ar" aria-hidden="true">→</span></Link></div>
      </div>
      <Footer />
    </div>
  );
}
