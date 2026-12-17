// src/components/Navbar.jsx
import React, { useContext, useState, useRef, useEffect } from 'react';
import { NavLink, useNavigate, Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronDown } from '@fortawesome/free-solid-svg-icons';
import { useCartDrawer } from './CartDrawer';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';
import useKrewNav from '../hooks/useKrewNav';
import { toast } from 'react-toastify';
import Logo from '../assets/logo2.webp';

// Top bar buttons in the editorial style: square, ink and the brand green.
const NAV_CSS = `
  .kkn{--ink:#0A0B0A;--line:#D9DFD7;--green:#1A7A1A;--tint:#E9F4E7;--display:"Anton","Arial Narrow",Impact,sans-serif;
    --spring:cubic-bezier(.2,1.25,.3,1);--swift:cubic-bezier(.77,0,.18,1);font-family:"League Spartan",system-ui,sans-serif}
  /* Each control is one plain box with only its text inside: no inner wrappers,
     no positioned layers, so every pixel of it is the link or button itself. */
  .kkn-link{display:block;height:44px;line-height:44px;padding:0 12px;font-size:15px;font-weight:600;color:var(--ink);white-space:nowrap;text-decoration:none;
    background:linear-gradient(var(--green),var(--green)) no-repeat 12px calc(100% - 6px)/0 2px;transition:color .2s,background-size .35s var(--swift)}
  .kkn-link:hover,.kkn-link.on{color:var(--green);background-size:calc(100% - 24px) 2px}
  .kkn-cta{display:block;height:44px;margin:0;padding:0 20px;border:2px solid var(--green);background:var(--green);color:#fff;
    font:inherit;font-size:15px;font-weight:700;line-height:40px;white-space:nowrap;cursor:pointer;transition:background .2s,border-color .2s}
  .kkn-cta::after{content:"→";display:inline-block;margin-left:10px;transition:transform .3s var(--spring)}
  .kkn-cta:hover{background:var(--ink);border-color:var(--ink)}
  .kkn-cta:hover::after{transform:translateX(4px)}
  .kkn-ghost{display:block;height:44px;line-height:40px;padding:0 18px;border:2px solid var(--ink);background:transparent;color:var(--ink);
    font-size:15px;font-weight:700;white-space:nowrap;text-decoration:none;transition:background .2s,color .2s}
  .kkn-ghost:hover{background:var(--ink);color:#fff}
  .kkn-icon{position:relative;flex:none;display:grid;place-items:center;width:44px;height:44px;padding:0;border:2px solid transparent;background:none;
    color:var(--ink);cursor:pointer;transition:border-color .2s,background .2s,color .2s}
  .kkn-icon:hover{border-color:var(--ink)}
  .kkn-icon.boxed{border-color:var(--ink)}
  .kkn-icon.boxed:hover{background:var(--ink);color:#fff}
  .kkn-icon svg{display:block;transition:transform .3s var(--spring)}
  .kkn-cart:hover svg{transform:translateX(2px)}
  .kkn-badge{position:absolute;top:-6px;right:-6px;min-width:20px;height:20px;padding:0 4px;display:grid;place-items:center;background:var(--green);
    color:#fff;border:2px solid #fff;font-size:11px;font-weight:800;line-height:1;font-variant-numeric:tabular-nums;animation:kknPop .4s var(--spring)}
  .kkn-badge.busy{background:var(--ink)}
  .kkn-badge.busy i{width:8px;height:8px;border:2px solid rgba(255,255,255,.35);border-top-color:#fff;border-radius:50%;animation:kknSpin .7s linear infinite}
  @keyframes kknPop{from{transform:scale(.4)}to{transform:none}}
  @keyframes kknSpin{to{transform:rotate(360deg)}}
  .kkn-me{display:flex;align-items:center;gap:10px;height:44px;padding:0 10px 0 0;border:2px solid transparent;background:none;color:var(--ink);
    font:inherit;font-size:15px;font-weight:600;cursor:pointer;transition:border-color .2s}
  .kkn-me:hover,.kkn-me[aria-expanded="true"]{border-color:var(--ink)}
  .kkn-av{flex:none;width:40px;height:40px;display:grid;place-items:center;background:var(--ink);color:#fff;font-size:17px;font-weight:800;
    text-transform:uppercase;line-height:1;padding-top:2px}
  .kkn-me .chev{transition:transform .3s var(--swift)}
  .kkn-me[aria-expanded="true"] .chev{transform:rotate(180deg)}
  /* Icons and badges inside a button never take the pointer: the button does */
  .kkn-icon *,.kkn-me *{pointer-events:none}
  .kkn :focus-visible{outline:2px solid var(--green);outline-offset:2px}
  @media (prefers-reduced-motion:reduce){.kkn-badge{animation:none}.kkn-link,.kkn-cta::after{transition:none}}
`;

const CartIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter" aria-hidden="true">
    <path d="M1.5 3h3l2.6 12h11.4l2.2-8.5H5.6" />
    <circle cx="9" cy="19.5" r="1.6" fill="currentColor" stroke="none" />
    <circle cx="17" cy="19.5" r="1.6" fill="currentColor" stroke="none" />
  </svg>
);

// Clicking "Book a Klean" while already on the homepage: scroll there every time.
const goToServices = () => {
  if (window.location.pathname === '/') {
    document.getElementById('services')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
};

const CartButton = ({ count, loading, onClick }) => (
  <button
    type="button"
    onClick={onClick}
    className="kkn-icon kkn-cart"
    aria-label={loading ? 'Cart, loading' : `Cart${count ? `, ${count} ${count === 1 ? 'item' : 'items'}` : ', empty'}`}
  >
    <CartIcon />
    {loading ? (
      <span className="kkn-badge busy" aria-hidden="true"><i /></span>
    ) : count > 0 && (
      <span key={count} className="kkn-badge" aria-hidden="true">{count > 99 ? '99+' : count}</span>
    )}
  </button>
);

const Navbar = () => {
  // Get cart data from context
  const { getCartItemCount, cartMeta, loading: cartLoading } = useContext(CartContext);
  const { openCart } = useCartDrawer();
  const { isAuthenticated, user, logout } = useContext(AuthContext);
  const krew = useKrewNav(isAuthenticated);

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Desktop-only: controls the hover/click dropdowns in the top nav bar.
  const [activeDropdown, setActiveDropdown] = useState(null);

  // Mobile-only: controls the accordion sections inside the slide-out drawer.
  // IMPORTANT: this is intentionally a SEPARATE state from `activeDropdown`.
  // The desktop dropdown JSX is only CSS-hidden on mobile (`hidden lg:flex`),
  // not unmounted, so if it shared state with the mobile accordion, opening
  // an accordion on mobile would also mount the (invisible) desktop dropdown
  // and hijack `dropdownRef`, causing the outside-click handler below to
  // treat taps inside the mobile drawer as "outside clicks" and collapse the
  // accordion before the click could ever navigate. Keeping these separate
  // fixes that race condition entirely.
  const [mobileAccordion, setMobileAccordion] = useState(null);

  const dropdownRef = useRef(null);
  const hoverTimer = useRef(null);
  const mobileMenuRef = useRef(null);
  const navigate = useNavigate();

  // Get cart item count - this will update as soon as cart loads
  const cartItemCount = getCartItemCount();

  // Close desktop dropdown when clicking outside
  useEffect(() => {
    const handleClick = (e) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target)
      ) {
        setIsDropdownOpen(false);
        setActiveDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        isMobileMenuOpen &&
        mobileMenuRef.current &&
        !mobileMenuRef.current.contains(e.target) &&
        !e.target.closest('.mobile-menu-trigger')
      ) {
        setIsMobileMenuOpen(false);
        setMobileAccordion(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isMobileMenuOpen]);

  const truncateWithEllipsis = (text, maxLength) => {
    if (!text) return '';
    return text.length > maxLength ? text.slice(0, maxLength) + '...' : text;
  };

  useEffect(() => {
    document.body.classList.toggle('overflow-hidden', isMobileMenuOpen);
  }, [isMobileMenuOpen]);

  const userDisplayName =
    user && (user.first_name?.trim() ? user.first_name : truncateWithEllipsis(user.email, 8));

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    setMobileAccordion(null);
  };

  const handleLogout = async (e) => {
    e.stopPropagation();
    try {
      await logout();
      toast.success('Logged out successfully!');
      closeMobileMenu();
      setIsDropdownOpen(false);
      navigate('/auth/login');
    } catch (err) {
      toast.error('Logout failed. Please try again.');
      console.error('Logout error:', err);
    }
  };

  // Main navigation: four links and one call to action. Hash links point at
  // sections on the homepage; ScrollToTop scrolls to them from any page.
  const navGroups = [
    { label: 'Services', to: '/#services', simple: true, hash: true },
    { label: 'Trade-In', to: '/#trade-in', simple: true, hash: true },
    { label: 'Gift vouchers', to: '/vouchers', simple: true },
    { label: 'Impact', to: '/impact', simple: true },
    { label: 'Blog', to: '/blog', simple: true },
  ];

  // Account menu: account things only (Baymard: primary paths first, minor ones
  // set apart). Shared by the desktop menu and the mobile drawer.
  const accountLinks = [
    { to: '/orders', label: 'Orders', hint: 'Track Kleans in progress and past orders' },
    { to: '/account/kicks', label: 'My Kicks', hint: 'Every pair you sent us, and when one is due' },
    { to: '/account/hero', label: 'Climate hero', hint: 'Your level, shields and CO2e' },
    { to: '/account/vouchers', label: 'Vouchers', hint: 'Vouchers you bought or were given' },
    { to: '/referral-dashboard', label: 'Referrals', hint: 'Invite friends, earn rewards' },
    ...(krew.isCreator ? [
      { to: '/krew/dashboard', label: 'Creator dashboard', hint: 'Your link, earnings and payouts' },
      { to: '/krew/leaderboard', label: 'Leaderboard', hint: 'See where you rank in the KleanKrew' },
    ] : []),
    { to: '/account', label: 'Account', hint: 'Overview, your details and password' },
  ];
  const accountExtras = [
    { to: '/account#details', label: 'Account details' },
    { to: '/redeem', label: 'Redeem a voucher' },
    ...(krew.enabled && !krew.isCreator ? [{ to: '/krew', label: 'Join the KleanKrew' }] : []),
  ];

  // Desktop dropdown toggle (top nav bar)
  const toggleDropdown = (groupLabel) => {
    setActiveDropdown(activeDropdown === groupLabel ? null : groupLabel);
  };

  // Mobile accordion toggle (slide-out drawer) - fully independent of the
  // desktop dropdown state, see comment near `mobileAccordion` above.
  const toggleMobileAccordion = (groupLabel) => {
    setMobileAccordion(mobileAccordion === groupLabel ? null : groupLabel);
  };

  return (
    <div className="sticky inset-x-0 top-0 z-40">
      <nav className="kkn bg-white text-gray-900 py-3 shadow-sm border-b border-gray-200">
        <style>{NAV_CSS}</style>
        {/* Desktop: three columns with equal outer tracks, so the links sit in
            the true centre of the page and not just between the logo and the
            (much wider) right-hand actions. Mobile stays a simple flex row. */}
        <div className="flex justify-between items-center px-4 lg:px-8 xl:px-12 gap-6 lg:grid lg:grid-cols-[1fr_auto_1fr]">
          {/* Logo */}
          <NavLink to="/" className="flex items-center gap-2 flex-shrink-0 lg:justify-self-start">
            <img src={Logo} alt="KleanKickx" className="h-12 w-auto object-contain" />
          </NavLink>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center justify-center gap-0 xl:gap-1">
            {navGroups.map((group) => {
              if (group.authOnly && !isAuthenticated) return null;

              if (group.simple) {
                return (
                  <div key={group.label} className="relative">
                    <NavLink
                      to={group.to}
                      className={({ isActive }) => `kkn-link${isActive && !group.hash ? ' on' : ''}`}
                    >
                      {group.label}
                    </NavLink>
                  </div>
                );
              }

              return (
                <div key={group.label} className="relative">
                  <button
                    onClick={() => toggleDropdown(group.label)}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-lg transition-all duration-200 font-medium ${
                      activeDropdown === group.label
                        ? 'bg-green-50 text-green-700'
                        : 'hover:bg-gray-100 hover:text-green-700'
                    }`}
                  >
                    <span>{group.label}</span>
                    <FontAwesomeIcon
                      icon={faChevronDown}
                      className={`w-3 h-3 transition-transform duration-200 ${
                        activeDropdown === group.label ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {/* Dropdown Menu */}
                  {activeDropdown === group.label && (
                    <div
                      className="absolute left-0 mt-2 w-56 bg-white border border-gray-200 rounded-lg shadow-xl z-50 py-2"
                      ref={dropdownRef}
                    >
                      {group.items.map((item) => (
                        <NavLink
                          key={item.to}
                          to={item.to}
                          onClick={() => setActiveDropdown(null)}
                          className={({ isActive }) =>
                            `flex items-center gap-3 px-4 py-3 transition-all ${
                              item.highlight
                                ? 'bg-gradient-to-r from-green-600 to-primary text-white mx-2 rounded-md hover:opacity-90'
                                : isActive
                                ? 'bg-green-50 text-green-700'
                                : 'hover:bg-gray-100 text-gray-700'
                            }`
                          }
                        >
                          {item.icon && (
                            <FontAwesomeIcon icon={item.icon} className="w-4 h-4" />
                          )}
                          <span className="font-medium">{item.label}</span>
                        </NavLink>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right Side Actions */}
          <div className="hidden lg:flex items-center gap-2 xl:gap-3 lg:justify-self-end">
            <button type="button" className="kkn-cta" onClick={() => { navigate('/#services'); goToServices(); }}>
              Book a Klean
            </button>

            {/* Orders: one click from anywhere once signed in (like Amazon's "Returns & Orders") */}
            {isAuthenticated && (
              <NavLink to="/orders" className={({ isActive }) => `kkn-link${isActive ? ' on' : ''}`}>
                Orders
              </NavLink>
            )}

            <CartButton count={cartItemCount} loading={cartLoading} onClick={openCart} />

            {/* Account menu: account things only. Opens on hover or click. */}
            {isAuthenticated ? (
              <div
                className="relative"
                ref={dropdownRef}
                onMouseEnter={() => { clearTimeout(hoverTimer.current); setIsDropdownOpen(true); }}
                onMouseLeave={() => { hoverTimer.current = setTimeout(() => setIsDropdownOpen(false), 180); }}
                onKeyDown={(e) => { if (e.key === 'Escape') setIsDropdownOpen(false); }}
              >
                <button
                  type="button"
                  onClick={() => setIsDropdownOpen((p) => !p)}
                  aria-haspopup="menu"
                  aria-label="Account menu"
                  aria-expanded={isDropdownOpen}
                  className="kkn-me"
                >
                  <span className="kkn-av" aria-hidden="true">
                    {(user?.first_name?.trim() || user?.email || '?').charAt(0)}
                  </span>
                  <span className="hidden xl:block truncate max-w-[120px]">Hi, {userDisplayName}</span>
                  <svg className="chev" width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" aria-hidden="true">
                    <path d="M2.5 4.5L6 8l3.5-3.5" />
                  </svg>
                </button>

                {isDropdownOpen && (
                  <div className="kkam" role="menu" aria-label="Your account">
                    <style>{`
                      .kkam{position:absolute;right:0;top:100%;padding-top:10px;z-index:50;font-family:"League Spartan",system-ui,sans-serif;
                        animation:kkamIn .28s cubic-bezier(.77,0,.18,1)}
                      @keyframes kkamIn{from{opacity:0;transform:translateY(-6px)}to{opacity:1;transform:none}}
                      .kkam-panel{width:300px;background:#F7F9F6;color:#0A0B0A;border:2px solid #0A0B0A;box-shadow:0 30px 60px -34px rgba(10,11,10,.55);
                        display:flex;flex-direction:column;max-height:calc(100vh - 100px);max-height:calc(100dvh - 100px)}
                      /* Short windows: name stays at the top, Log out at the bottom, the links scroll between */
                      .kkam-panel > .kkam-head,.kkam-panel > .kkam-more,.kkam-panel > .kkam-out{flex:none}
                      .kkam-main{flex:1 1 auto;min-height:0;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:thin}
                      .kkam-head{display:block;width:100%;padding:18px 20px 14px;border:0;border-bottom:2px solid #0A0B0A;background:none;font:inherit;color:inherit;text-align:left;cursor:pointer;transition:background .2s}
                      .kkam-head:hover{background:#fff}
                      .kkam-head:hover .kkam-name{color:#1A7A1A}
                      .kkam-view{display:inline-flex;align-items:center;gap:6px;margin-top:10px;font-size:12px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#0A0B0A}
                      .kkam-view span{transition:transform .3s cubic-bezier(.2,1.25,.3,1)}
                      .kkam-head:hover .kkam-view span{transform:translateX(4px)}
                      .kkam-eyebrow{display:block;margin:0;font-size:11px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:#1A7A1A}
                      .kkam-name{display:block;margin:6px 0 0;font-family:"Anton","Arial Narrow",Impact,sans-serif;font-size:28px;line-height:.95;text-transform:uppercase;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
                      .kkam-mail{display:block;margin:4px 0 0;font-size:13px;color:#4D564C;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
                      .kkam-main{list-style:none;margin:0;padding:0 20px}
                      .kkam-main button{display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;padding:13px 0;border:0;border-bottom:1px solid #D9DFD7;
                        background:none;font:inherit;color:inherit;text-align:left;cursor:pointer}
                      .kkam-main li:last-child button{border-bottom:0}
                      .kkam-main b{display:block;font-size:16px;font-weight:700}
                      .kkam-main small{display:block;margin-top:2px;font-size:13px;color:#4D564C}
                      .kkam-ar{font-size:17px;transition:transform .3s cubic-bezier(.2,1.25,.3,1),color .2s}
                      .kkam-main button:hover b,.kkam-main button:focus-visible b{color:#1A7A1A}
                      .kkam-main button:hover .kkam-ar,.kkam-main button:focus-visible .kkam-ar{transform:translateX(5px);color:#1A7A1A}
                      .kkam-more{display:flex;flex-wrap:wrap;gap:6px 18px;padding:12px 20px 14px;border-top:1px solid #D9DFD7;background:#fff}
                      .kkam-more button{border:0;background:none;padding:0;font:inherit;font-size:12px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;
                        color:#4D564C;cursor:pointer;text-decoration:underline;text-underline-offset:3px;text-decoration-color:#D9DFD7}
                      .kkam-more button:hover{color:#0A0B0A;text-decoration-color:currentColor}
                      .kkam-out{display:block;width:100%;padding:13px 20px;border:0;border-top:2px solid #0A0B0A;background:none;font:inherit;font-size:14px;font-weight:700;
                        color:#0A0B0A;text-align:left;cursor:pointer;transition:background .2s,color .2s}
                      .kkam-out:hover{background:#0A0B0A;color:#fff}
                      .kkam button:focus-visible{outline:2px solid #1A7A1A;outline-offset:2px}
                      @media (prefers-reduced-motion:reduce){.kkam{animation:none}}
                    `}</style>
                    <div className="kkam-panel">
                      <button type="button" role="menuitem" className="kkam-head" onClick={() => { navigate('/account'); setIsDropdownOpen(false); }}>
                        <span className="kkam-eyebrow">Your account</span>
                        <span className="kkam-name">{[user?.first_name, user?.last_name].filter(Boolean).join(' ') || userDisplayName}</span>
                        {user?.email && <span className="kkam-mail">{user.email}</span>}
                        <span className="kkam-view">View account <span aria-hidden="true">→</span></span>
                      </button>
                      <ul className="kkam-main">
                        {accountLinks.map((item) => (
                          <li key={item.to}>
                            <button type="button" role="menuitem" onClick={() => { navigate(item.to); setIsDropdownOpen(false); }}>
                              <span><b>{item.label}</b><small>{item.hint}</small></span>
                              <span className="kkam-ar" aria-hidden="true">→</span>
                            </button>
                          </li>
                        ))}
                      </ul>
                      <div className="kkam-more">
                        {accountExtras.map((item) => (
                          <button key={item.to} type="button" role="menuitem" onClick={() => { navigate(item.to); setIsDropdownOpen(false); }}>
                            {item.label}
                          </button>
                        ))}
                      </div>
                      <button type="button" role="menuitem" className="kkam-out" onClick={handleLogout}>Log out</button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-1">
                <NavLink to="/auth/login" className="kkn-link">
                  Log in
                </NavLink>
                <NavLink to="/auth/register" className="kkn-ghost">
                  Sign up
                </NavLink>
              </div>
            )}
          </div>

          {/* Mobile menu toggle - moved to left side */}
          <div className="lg:hidden flex gap-1 sm:gap-2 items-center">
            {/* Orders for mobile, when signed in */}
            {isAuthenticated && (
              <NavLink
                to="/orders"
                onClick={closeMobileMenu}
                className={({ isActive }) => `kkn-link${isActive ? ' on' : ''}`}
              >
                Orders
              </NavLink>
            )}
            <CartButton count={cartItemCount} loading={cartLoading} onClick={openCart} />

            <button
              type="button"
              className="kkn-icon boxed mobile-menu-trigger"
              onClick={() => setIsMobileMenuOpen((p) => !p)}
              aria-label="Menu"
              aria-expanded={isMobileMenuOpen}
            >
              <svg width="18" height="14" viewBox="0 0 18 14" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M0 2h18M0 7h18M6 12h12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile menu: the site's editorial style (Anton, square, ink rules) */}
        <style>{`
          .kkm-scrim{position:fixed;inset:0;z-index:40;background:rgba(10,11,10,.46);transition:opacity .35s ease}
          .kkm{--ink:#0A0B0A;--paper:#F7F9F6;--line:#D9DFD7;--muted:#4D564C;--green:#1A7A1A;--display:"Anton","Arial Narrow",Impact,sans-serif;
            --swift:cubic-bezier(.77,0,.18,1);--spring:cubic-bezier(.2,1.25,.3,1);
            position:fixed;top:0;left:0;bottom:0;z-index:50;width:min(420px,88vw);background:var(--paper);color:var(--ink);
            border-right:2px solid var(--ink);display:flex;flex-direction:column;font-family:"League Spartan",system-ui,sans-serif;
            transform:translateX(-102%);visibility:hidden;transition:transform .55s var(--swift),box-shadow .55s var(--swift),visibility 0s .55s}
          /* The shadow and the panel only exist while it's open: parked off-screen, its shadow used to
             spill a grey strip down the left edge of every page. visibility also keeps its links out of
             the tab order while closed. */
          .kkm.open{transform:translateX(0);visibility:visible;box-shadow:30px 0 80px -30px rgba(10,11,10,.5);
            transition:transform .55s var(--swift),box-shadow .55s var(--swift),visibility 0s}
          .kkm-head{display:flex;align-items:center;justify-content:space-between;padding:16px 20px;border-bottom:2px solid var(--ink)}
          .kkm-logo{display:block;line-height:0}
          .kkm-logo img{height:40px;width:auto;display:block}
          .kkm-x{width:42px;height:42px;display:grid;place-items:center;border:2px solid var(--ink);background:none;color:var(--ink);cursor:pointer;
            transition:background .2s,color .2s,transform .3s var(--spring)}
          .kkm-x:hover{background:var(--ink);color:#fff;transform:rotate(90deg)}
          .kkm-body{flex:1;overflow-y:auto;overscroll-behavior:contain;padding:8px 20px 20px}
          .kkm-nav{list-style:none;margin:0;padding:0}
          .kkm-nav a{display:grid;grid-template-columns:30px 1fr auto;align-items:baseline;gap:6px;padding:14px 0;border-bottom:1px solid var(--line);
            color:var(--ink);text-decoration:none;opacity:0;transform:translateX(-16px);transition:opacity .45s ease,transform .55s var(--swift),color .2s}
          .kkm.open .kkm-nav a{opacity:1;transform:none}
          .kkm-nav a .n{font-size:12px;font-weight:600;letter-spacing:.1em;color:var(--muted)}
          .kkm-nav a .t{font-family:var(--display);font-size:40px;line-height:.95;text-transform:uppercase}
          .kkm-nav a .ar{font-size:20px;transition:transform .3s var(--spring)}
          .kkm-nav a:hover,.kkm-nav a.active{color:var(--green)}
          .kkm-nav a:hover .ar{transform:translateX(5px)}
          .kkm-btn{display:flex;align-items:center;justify-content:center;gap:10px;height:54px;margin-top:20px;border:2px solid var(--green);border-radius:2px;
            background:var(--green);color:#fff !important;font-weight:700;font-size:16px;text-decoration:none;transition:background .2s,border-color .2s}
          .kkm-btn .ar{transition:transform .3s var(--spring)}
          .kkm-btn:hover{background:var(--ink);border-color:var(--ink)}
          .kkm-btn:hover .ar{transform:translateX(5px)}
          .kkm-cart{display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;margin-top:12px;padding:14px 16px;border:2px solid var(--ink);
            background:#fff;font:inherit;font-size:15px;color:var(--ink);cursor:pointer;text-align:left}
          .kkm-cart strong{font-family:var(--display);font-weight:400;font-size:22px}
          .kkm-cart:hover{background:var(--ink);color:#fff}
          .kkm-eyebrow{margin:28px 0 8px;font-size:12px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:var(--green)}
          .kkm-who{display:block;margin:0 0 6px;padding:2px 0 10px;color:var(--ink);text-decoration:none}
          .kkm-who .view{display:inline-flex;gap:6px;margin-top:8px;font-size:12px;font-weight:700;letter-spacing:.12em;text-transform:uppercase}
          .kkm-who:hover .name,.kkm-who:hover .view{color:var(--green)}
          .kkm-who p{margin:0}
          .kkm-who .name{font-family:var(--display);font-size:26px;text-transform:uppercase;line-height:1}
          .kkm-who .mail{font-size:13px;color:var(--muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
          .kkm-acc{list-style:none;margin:0;padding:0;border-top:2px solid var(--ink)}
          .kkm-acc button{display:flex;justify-content:space-between;align-items:center;width:100%;padding:13px 0;border:0;border-bottom:1px solid var(--line);
            background:none;font:inherit;font-size:13px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:var(--ink);cursor:pointer;text-align:left}
          .kkm-acc button:hover{color:var(--green)}
          .kkm-touch a{display:flex;justify-content:space-between;align-items:baseline;gap:12px;padding:13px 0;border-bottom:1px solid var(--line);
            font-size:13px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:var(--ink);text-decoration:none}
          .kkm-touch a span{font-size:14px;font-weight:500;letter-spacing:0;text-transform:none;color:var(--muted)}
          .kkm-touch a:hover{color:var(--green)}
          .kkm-foot{padding:16px 20px calc(16px + env(safe-area-inset-bottom,0px));border-top:2px solid var(--ink);display:flex;gap:10px}
          .kkm-foot a,.kkm-foot button{flex:1;display:flex;align-items:center;justify-content:center;height:50px;border:2px solid var(--ink);border-radius:2px;
            font:inherit;font-size:15px;font-weight:700;text-decoration:none;cursor:pointer;transition:background .2s,color .2s}
          .kkm-foot .ghost{background:transparent;color:var(--ink)}
          .kkm-foot .solid{background:var(--ink);color:#fff}
          .kkm-foot .ghost:hover{background:var(--ink);color:#fff}
          .kkm-foot .out{background:transparent;color:#B42318;border-color:#B42318}
          .kkm-foot .out:hover{background:#B42318;color:#fff}
          .kkm :focus-visible{outline:2px solid var(--green);outline-offset:3px}
          @media (prefers-reduced-motion:reduce){.kkm,.kkm-nav a{transition:none}}
        `}</style>

        <div
          className="kkm-scrim lg:hidden"
          style={{ opacity: isMobileMenuOpen ? 1 : 0, pointerEvents: isMobileMenuOpen ? 'auto' : 'none' }}
          onClick={closeMobileMenu}
        />

        <aside
          ref={mobileMenuRef}
          className={`kkm lg:hidden ${isMobileMenuOpen ? 'open' : ''}`}
          aria-label="Menu"
          aria-hidden={!isMobileMenuOpen}
        >
          <div className="kkm-head">
            <NavLink to="/" onClick={closeMobileMenu} className="kkm-logo" tabIndex={isMobileMenuOpen ? 0 : -1} aria-label="KleanKickx home">
              <img src={Logo} alt="KleanKickx" />
            </NavLink>
            <button className="kkm-x" onClick={closeMobileMenu} aria-label="Close menu" tabIndex={isMobileMenuOpen ? 0 : -1}>
              <svg viewBox="0 0 16 16" width="13" height="13"><path d="M2 2l12 12M14 2L2 14" stroke="currentColor" strokeWidth="2.2" /></svg>
            </button>
          </div>

          <div className="kkm-body">
            <ul className="kkm-nav">
              {navGroups.map((group, i) => (
                <li key={group.label}>
                  <NavLink
                    to={group.to}
                    onClick={closeMobileMenu}
                    tabIndex={isMobileMenuOpen ? 0 : -1}
                    className={({ isActive }) => (isActive && !group.hash ? 'active' : '')}
                    style={{ transitionDelay: isMobileMenuOpen ? `${120 + i * 60}ms` : '0ms' }}
                  >
                    <span className="n">{String(i + 1).padStart(2, '0')}</span>
                    <span className="t">{group.label}</span>
                    <span className="ar" aria-hidden="true">→</span>
                  </NavLink>
                </li>
              ))}
            </ul>

            <Link to="/#services" onClick={() => { closeMobileMenu(); goToServices(); }} className="kkm-btn" tabIndex={isMobileMenuOpen ? 0 : -1}>
              Book a Klean <span className="ar" aria-hidden="true">→</span>
            </Link>

            {!cartLoading && cartItemCount > 0 && (
              <button type="button" className="kkm-cart" onClick={() => { closeMobileMenu(); openCart(); }} tabIndex={isMobileMenuOpen ? 0 : -1}>
                <span>Cart · {String(cartItemCount).padStart(2, '0')} {cartItemCount === 1 ? 'item' : 'items'}</span>
                <span><strong>₵{Number(cartMeta?.total || 0).toFixed(2)}</strong> →</span>
              </button>
            )}

            {isAuthenticated && (
              <>
                <p className="kkm-eyebrow">Your account</p>
                <Link to="/account" className="kkm-who" onClick={closeMobileMenu} tabIndex={isMobileMenuOpen ? 0 : -1}>
                  <p className="name">{userDisplayName}</p>
                  <p className="mail">{user?.email}</p>
                  <span className="view">View account <span aria-hidden="true">→</span></span>
                </Link>
                <ul className="kkm-acc">
                  {[...accountLinks, ...accountExtras].map((item) => (
                    <li key={item.to}>
                      <button
                        type="button"
                        tabIndex={isMobileMenuOpen ? 0 : -1}
                        onClick={(e) => { e.stopPropagation(); navigate(item.to); closeMobileMenu(); }}
                      >
                        {item.label} <span aria-hidden="true">→</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </>
            )}

            <p className="kkm-eyebrow">Get in touch</p>
            <ul className="kkm-acc kkm-touch">
              <li><a href="https://wa.me/233536278834" target="_blank" rel="noopener noreferrer" tabIndex={isMobileMenuOpen ? 0 : -1}>WhatsApp <span>+233 53 627 8834</span></a></li>
              <li><a href="https://instagram.com/kleankickxgh" target="_blank" rel="noopener noreferrer" tabIndex={isMobileMenuOpen ? 0 : -1}>Instagram <span>@kleankickxgh</span></a></li>
              <li><a href="https://maps.google.com/?q=KleanKickx+Sneaker+Care,+29+Golf+Hills+St,+Accra" target="_blank" rel="noopener noreferrer" tabIndex={isMobileMenuOpen ? 0 : -1}>Studio <span>29 Golf Hills St, Accra</span></a></li>
            </ul>
          </div>

          <div className="kkm-foot">
            {isAuthenticated ? (
              <button type="button" className="out" onClick={handleLogout} tabIndex={isMobileMenuOpen ? 0 : -1}>Log out</button>
            ) : (
              <>
                <NavLink to="/auth/login" onClick={closeMobileMenu} className="ghost" tabIndex={isMobileMenuOpen ? 0 : -1}>Log in</NavLink>
                <NavLink to="/auth/register" onClick={closeMobileMenu} className="solid" tabIndex={isMobileMenuOpen ? 0 : -1}>Sign up</NavLink>
              </>
            )}
          </div>
        </aside>
      </nav>
    </div>
  );
};

export default Navbar;