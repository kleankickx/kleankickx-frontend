// KleanKrew creator guide: how it works, what you earn, tiers, the 90 days, the leaderboard and the review.
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';
import { ACCOUNT_CSS } from '../components/AccountShell';
import { KREW_CSS } from './Krew';
import { DOC_CSS } from './KrewTerms';

const STEPS = [
  ['Get your link', 'Once you’re approved, your dashboard shows your personal link and code. Copy the link and put it in your bio on every platform you use.'],
  ['Create with your free Kleans', 'Every month you get free Kleans. Bring your pairs, film the before and after, the unboxing, the fit: whatever feels like you. No scripts, no campaigns.'],
  ['Post it your way', 'Share it when and how you like. Say clearly that you’re a KleanKrew partner (#ad). Point people to the link in your bio or your code, and tell them it gets them 20% off their first order.'],
  ['Earn on every Klean', 'When someone new books through your link or code, you earn on their first order and on every order for the next 90 days.'],
];

const FAQ = [
  ['Is this the same as Refer a Friend?', 'No. Refer a Friend is for customers: they share a code and collect points. KleanKrew is for creators: you earn cash commission. They are separate programmes and a customer can only count for one of them.'],
  ['What if someone taps my link but books a week later?', 'It still counts. Your link counts for 30 days after they tap it, as long as they book on the same phone or sign in to the same account. If they type another creator’s code at checkout, the code wins.'],
  ['What do my followers get?', '20% off the Kleans on their first order, when they use your link or type your code at checkout. It doesn’t add to other first-order offers: they get whichever saves more.'],
  ['What if a customer already used KleanKickx before?', 'They don’t count, and they don’t get the 20% off. KleanKrew is for bringing new customers.'],
  ['Why is my commission pending?', 'Commission is approved 7 days after the customer’s pairs are delivered, in case of a refund. Then it’s in your wallet.'],
  ['Can I use my own code?', 'No. Your own orders, accounts linked to you and fake accounts never earn commission, and they can end the partnership.'],
  ['Do I need lots of followers?', 'No. What matters is people who trust you and actually book. A small, real audience often does better than a big one.'],
];

export default function KrewGuide() {
  return (
    <div className="kkac">
      <style>{ACCOUNT_CSS + KREW_CSS + DOC_CSS}</style>
      <section className="kkk-hero">
        <div className="kkac-wrap">
          <p className="kkac-eyebrow">KleanKrew</p>
          <h1>Creator <span>guide</span></h1>
          <p>Everything about how the KleanKrew works: how you earn, how long you earn from each customer, the tiers, the leaderboard and the 30-day review.</p>
        </div>
      </section>
      <div className="kkac-wrap kkkt">
        <h2>How it works</h2>
        <div className="kkk-three" style={{ gridTemplateColumns: 'repeat(2,minmax(0,1fr))' }}>
          {STEPS.map(([h, p], i) => <div className="kkk-box" key={h}><b>{i + 1}</b><h3>{h}</h3><p>{p}</p></div>)}
        </div>

        <h2>What you earn per person</h2>
        <p>Every new customer you bring gets <b>20% off their first order</b>. Then you earn:</p>
        <ul>
          <li><b>15% of their first order.</b> A ₵100 Klean costs them ₵80 with your discount, and earns you ₵12.</li>
          <li><b>10% of every order for 90 days</b> after that first order. If they come back twice more for ₵100 each, that&apos;s another ₵20.</li>
          <li>We pay on what they paid for the Kleans after discounts and credit. Pickup and delivery don&apos;t count.</li>
        </ul>

        <h2>How long you benefit from one customer: 90 days</h2>
        <p>The 90 days start on the day of their first paid order. Say Ama books through your link on 1 March. Every order she pays for until 30 May earns you 10%. From 31 May she&apos;s still a happy customer, but you stop earning on her orders. She stays yours the whole time: no other creator can take her over.</p>
        <p>Your dashboard shows each customer (name shortened, like &ldquo;Ama M.&rdquo;), the date you stop earning on them, and how much you&apos;ve earned from them.</p>

        <h2>Your wallet: withdraw or spend</h2>
        <ul>
          <li><b>Withdraw:</b> once you have ₵50 or more approved, it goes to your Mobile Money by the 10th of each month.</li>
          <li><b>Spend:</b> turn any amount into Klean credit, cedi for cedi, and book Kleans with it.</li>
          <li>It&apos;s your money. You choose, any time, from your dashboard.</li>
        </ul>

        <h2>Tiers and free Kleans</h2>
        <div className="kkk-tiers">
          <div><h3>Krew</h3><p>Everyone starts here</p><strong>2 free pairs a month</strong></div>
          <div><h3>Krew Pro</h3><p>10 or more paying customers in the last 90 days</p><strong>4 free pairs a month</strong></div>
          <div><h3>Elite</h3><p>By invitation, for our top creators</p><strong>6 free pairs a month</strong></div>
        </div>
        <p>Use your free Kleans to create content. Each one is a Standard Klean, added as credit at the start of every month. They don&apos;t roll over, so use them. Your tier is checked every night.</p>

        <h2>The leaderboard</h2>
        <p>Every creator has a username and earns <b>10 points for every pair Kleaned</b> on orders they bring in, once the pairs are delivered. Two customers with three pairs each? That&apos;s 60 points.</p>
        <ul>
          <li>See where you stand this month and all time on the <Link to="/krew/leaderboard">creator leaderboard</Link>.</li>
          <li>The board shows usernames, tiers and points only. Nobody sees your real name or what you earn.</li>
          <li>Points are for recognition and bragging rights, not money. Cancelled or fully refunded orders lose their points.</li>
          <li>The monthly board starts fresh on the 1st, so everyone has a shot every month.</li>
        </ul>

        <h2>The 30-day review</h2>
        <p>Every 30 days we look at your last 30 days: new paying customers, orders, the content you&apos;ve shared, and whether the rules were followed. Then we decide together whether to keep going. Bringing at least one new paying customer in 30 days is the usual bar. Whatever happens, money you&apos;ve earned stays yours.</p>

        <h2>Creating content that works</h2>
        <ul>
          <li>Show the real before and after. Honest results are what make people book.</li>
          <li>Tell people how to book: &ldquo;link in my bio&rdquo; or your code.</li>
          <li>Always label it: #ad or &ldquo;KleanKrew partner&rdquo;.</li>
          <li>Only use music and people you have permission to use.</li>
          <li>Content made with your free Kleans is co-owned, so we may repost it, and you can keep using it too.</li>
        </ul>

        <h2>Questions</h2>
        {FAQ.map(([q, a]) => <div key={q}><p style={{ marginTop: 16 }}><b>{q}</b></p><p style={{ marginTop: 4 }}>{a}</p></div>)}

        <p style={{ marginTop: 34 }}>The full rules are in the <Link to="/krew/terms">Creator Agreement</Link>. Anything else: <a href="mailto:info@kleankickx.com">info@kleankickx.com</a>.</p>
        <div className="kkac-actions" style={{ marginTop: 18 }}><Link className="kkac-btn go" to="/krew#apply">Apply now <span className="ar" aria-hidden="true">→</span></Link></div>
      </div>
      <Footer />
    </div>
  );
}
