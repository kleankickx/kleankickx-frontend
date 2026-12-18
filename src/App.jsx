import { BrowserRouter as Router, Route, Routes, useLocation, Navigate } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import AppToasts from './components/AppToasts';
import 'react-toastify/dist/ReactToastify.css';
import Navbar from './components/Navbar';
import PartnerNavbar from './components/PartnerNavbar';
import Home from './pages/Home';
import AuthProvider, { AuthContext } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import { lazy, Suspense, useContext, useEffect } from 'react';
import Seo from './components/Seo';
import CartNoticeProvider from './components/CartNotice';
import CartDrawerProvider from './components/CartDrawer';
import ScrollToTop from './components/ScrollToTop';
import NotFound from './pages/NotFound';
import RedirectKeepQuery from './components/RedirectKeepQuery';
import PartnerRoute from './components/PartnerRoute';
import FloatingNav from './components/FloatingNav';
import MaintenanceGate from './components/MaintenanceGate';


import AppLoader from './components/AppLoader';
import { toast } from 'react-toastify';
import { capturePromoCodeFromUrl } from './utils/promoCode';
import { captureVisit, sendFirstTouch } from './utils/tracking';

// Every page except the homepage loads on first visit, so the homepage doesn't download
// the whole site's code. Home stays in the main bundle because it's the landing page.
const Register = lazy(() => import('./pages/Register'));
const VerifyEmail = lazy(() => import('./pages/VerifyEmail'));
const Services = lazy(() => import('./pages/Services'));
const Cart = lazy(() => import('./pages/Cart'));
const Login = lazy(() => import('./pages/Login'));
const Checkout = lazy(() => import('./pages/Checkout'));
const RateAndServices = lazy(() => import('./pages/RateAndServices'));
const Impact = lazy(() => import('./pages/Impact'));
const Careers = lazy(() => import('./pages/Careers'));
const CareerJob = lazy(() => import('./pages/CareerJob'));
const Blog = lazy(() => import('./pages/Blog'));
const BlogPost = lazy(() => import('./pages/BlogPost'));
const ChangePassword = lazy(() => import('./pages/ChangePassword'));
const AccountProfile = lazy(() => import('./pages/AccountProfile'));
const OrderReport = lazy(() => import('./pages/OrderReport'));
const HeroPage = lazy(() => import('./pages/HeroPage'));
const MyKicks = lazy(() => import('./pages/MyKicks'));
const KickDetail = lazy(() => import('./pages/KickDetail'));
const Kits = lazy(() => import('./pages/Kits'));
const Krew = lazy(() => import('./pages/Krew'));
const KrewDashboard = lazy(() => import('./pages/KrewDashboard'));
const KrewTerms = lazy(() => import('./pages/KrewTerms'));
const KrewGuide = lazy(() => import('./pages/KrewGuide'));
const KrewLeaderboard = lazy(() => import('./pages/KrewLeaderboard'));
const ForgotPassword = lazy(() => import('./pages/ForgotPassword'));
const ResetPassword = lazy(() => import('./pages/ResetPassword'));
const Promotions = lazy(() => import('./pages/Promotions'));
const ReferralDashboard = lazy(() => import('./pages/ReferralDashboard'));
const GetOrder = lazy(() => import('./pages/GetOrder'));
const MyOrders = lazy(() => import('./pages/MyOrders'));
const VoucherStore = lazy(() => import('./pages/VoucherStore'));
const PaymentStatus = lazy(() => import('./pages/PaymentStatus'));
const PaymentRetry = lazy(() => import('./pages/PaymentRetry'));
const FailedOrders = lazy(() => import('./pages/FailedOrders'));
const AccountVouchers = lazy(() => import('./pages/AccountVouchers'));
const RedeemVoucher = lazy(() => import('./pages/RedeemVoucher'));
const VoucherPurchaseSuccess = lazy(() => import('./pages/VoucherPurchaseSuccess'));
const UserVerifyEmail = lazy(() => import('./pages/UserVerifyEmail'));
const PartnerRegister = lazy(() => import('./pages/PartnerRegister'));
const PartnerDashboard = lazy(() => import('./pages/PartnerDashboard'));
const PartnerServices = lazy(() => import('./pages/PartnerServices'));
const PartnerOrderSuccess = lazy(() => import('./pages/PartnerOrderSuccess'));
const PartnerOrderDetail = lazy(() => import('./pages/PartnerOrderDetail'));
const PartnerCheckout = lazy(() => import('./pages/PartnerCheckout'));
const PartnerOrders = lazy(() => import('./pages/PartnerOrders'));
const PartnerInvoices = lazy(() => import('./pages/PartnerInvoices'));
const PartnerInvoiceDetail = lazy(() => import('./pages/PartnerInvoiceDetails'));
const KleanKickxLegal = lazy(() => import('./pages/KleanKickxLegal'));

// Component to conditionally render the appropriate navbar
const ConditionalNavbar = () => {
  const location = useLocation();
  const { isPartner, authLoading, isAuthenticated } = useContext(AuthContext);
  
  // Don't render navbar while loading
  if (authLoading) return null;
  
  // Routes where no navbar should be shown (auth pages)
  const hideNavbarOn = [
    '/auth/login',
    '/auth/register', 
    '/auth/confirm-email/', 
    '/auth/verify-email', 
    '/forgot-password', 
    '/auth/reset-password/:uid/:token',
    '/partner/register'
  ];
  
  // Check if current path matches any hide pattern
  const shouldHideNavbar = hideNavbarOn.some(route => {
    if (route.includes(':uid/:token')) {
      return location.pathname.startsWith('/auth/reset-password/');
    }
    return location.pathname === route;
  });
  
  if (shouldHideNavbar) {
    return null;
  }
  
  // If user is a partner, show PartnerNavbar everywhere (not just partner routes)
  if (isPartner && isAuthenticated) {
    return <PartnerNavbar />;
  }
  
  // For customers or non-authenticated users, show regular Navbar
  return <Navbar />;
};

const AppContent = () => {
  const { authLoading, isAuthenticated } = useContext(AuthContext);
  const location = useLocation();

  // Creator links (?ref=CODE) and UTM tags, for KleanKrew and channel reporting.
  useEffect(() => { captureVisit(location); }, [location.key]);  // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (isAuthenticated) sendFirstTouch(); }, [isAuthenticated]);

  // Promo links (e.g. an influencer's kleankickx.com/?code=KOFI15): remember the code
  // for checkout, where it's checked and applied.
  useEffect(() => {
    const code = capturePromoCodeFromUrl();
    if (code) toast.success(`Code ${code} saved. It'll be applied at checkout.`, { toastId: 'promo-saved' });
  }, [location.key]);
  const isAuthPage = location.pathname === '/auth/login' || 
                     location.pathname === '/auth/register' ||
                     location.pathname === '/partner/register' ||
                     location.pathname === '/forgot-password' ||
                     location.pathname.startsWith('/auth/reset-password/');
  
  // Show loading spinner while auth is initializing (only on non-auth pages)
  if (authLoading && !isAuthPage) {
    return <AppLoader />;
  }
  
  return (
    <div className="flex flex-col min-h-screen">
      <ConditionalNavbar />
      <FloatingNav />
      <main className="flex-grow">
        <Suspense fallback={<div style={{ minHeight: '100vh' }} aria-busy="true" />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/auth/login" element={<Login />} />
          <Route path="/auth/register" element={<Register />} />
          {/* Referral links are shared as /register?ref=CODE: keep the code on the way to sign-up. */}
          <Route path="/register" element={<RedirectKeepQuery to="/auth/register" />} />
          <Route path="/signup" element={<RedirectKeepQuery to="/auth/register" />} />
          <Route path="/sign-up" element={<RedirectKeepQuery to="/auth/register" />} />
          <Route path="/login" element={<RedirectKeepQuery to="/auth/login" />} />
          <Route path="/partner/register" element={<PartnerRegister />} />
          <Route path="/services" element={<Services />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/auth/verify-email" element={<VerifyEmail />} />
          <Route path="/auth/confirm-email" element={<UserVerifyEmail />} />
          <Route path="/rate-and-services" element={<RateAndServices />} />
          <Route path="/studio" element={<Navigate to="/" replace />} />
          <Route path="/impact" element={<Impact />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/careers/:slug" element={<CareerJob />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/about-us" element={<Navigate to="/" replace />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/auth/forgot-password" element={<Navigate to="/forgot-password" replace />} />
          <Route path="/auth/reset-password/:uid/:token" element={<ResetPassword />} />
          <Route path="/legal" element={<KleanKickxLegal />} />
          <Route path="/kits" element={<Kits />} />
          <Route path="/krew" element={<Krew />} />
          <Route path="/krew/terms" element={<KrewTerms />} />
          <Route path="/krew/guide" element={<KrewGuide />} />
          <Route
            path="/krew/leaderboard"
            element={
              <ProtectedRoute>
                <KrewLeaderboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/krew/dashboard"
            element={
              <ProtectedRoute>
                <KrewDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/checkout"
            element={
              <ProtectedRoute requireVerification={true}>
                <Checkout />
              </ProtectedRoute>
            }
          />
          
          {/* Partner Routes */}
         <Route 
            path="/partner/dashboard" 
            element={
              <ProtectedRoute requireVerification={true}>
                  <PartnerDashboard />
              </ProtectedRoute>
            } 
          />

          <Route 
            path="/partner/invoices" 
            element={
              <ProtectedRoute requireVerification={true}>
                <PartnerRoute>
                  <PartnerInvoices />
                </PartnerRoute>
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/partner/invoices/:id" 
            element={
              <ProtectedRoute requireVerification={true}>
                <PartnerRoute>
                  <PartnerInvoiceDetail />
                </PartnerRoute>
              </ProtectedRoute>
            } 
          />

          <Route 
            path="/partner/order-success/:orderReference?" 
            element={
              <ProtectedRoute requireVerification={true}>
                <PartnerRoute>
                  <PartnerOrderSuccess />
                </PartnerRoute>
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/partner/services" 
            element={
              <ProtectedRoute requireVerification={true}>
                <PartnerRoute>
                  <PartnerServices />
                </PartnerRoute>
              </ProtectedRoute>
            } 
          />
          <Route
            path="/partner/checkout"
            element={
              <ProtectedRoute requireVerification={true}>
                <PartnerRoute>
                  <PartnerCheckout />
                </PartnerRoute>
              </ProtectedRoute>
            }
          />
          <Route
            path="/partner/orders/:referenceCode"
            element={
              <ProtectedRoute>
                <PartnerOrderDetail />
              </ProtectedRoute>
            }
          />
          <Route
            path="/partner/orders"
            element={
              <ProtectedRoute>
                <PartnerOrders />
              </ProtectedRoute>
            }
          />
          
          
          {/* Customer Routes */}
          <Route path="/vouchers" element={<VoucherStore />} />
          <Route
            path="/account/vouchers"
            element={
              <ProtectedRoute requireVerification={true}>
                <AccountVouchers />
              </ProtectedRoute>
            }
          />
          <Route
            path="/vouchers/purchase/success"
            element={
              <ProtectedRoute requireVerification={true}>
                <VoucherPurchaseSuccess />
              </ProtectedRoute>
            }
          />
          <Route
            path="/redeem"
            element={
              <ProtectedRoute requireVerification={true}>
                <RedeemVoucher />
              </ProtectedRoute>
            }
          />
          <Route
            path="/referral-dashboard"
            element={<ReferralDashboard />}
          />
          <Route
            path="/change-password"
            element={
              <ProtectedRoute>
                <ChangePassword />
              </ProtectedRoute>
            }
          />
          <Route
            path="/account"
            element={
              <ProtectedRoute>
                <AccountProfile />
              </ProtectedRoute>
            }
          />
          <Route
            path="/orders/:orderReferenceCode"
            element={
              <ProtectedRoute>
                <GetOrder />
              </ProtectedRoute>
            }
          />
          <Route
            path="/orders/:orderReferenceCode/report"
            element={
              <ProtectedRoute>
                <OrderReport />
              </ProtectedRoute>
            }
          />
          <Route
            path="/account/kicks"
            element={
              <ProtectedRoute>
                <MyKicks />
              </ProtectedRoute>
            }
          />
          <Route
            path="/account/kicks/:id"
            element={
              <ProtectedRoute>
                <KickDetail />
              </ProtectedRoute>
            }
          />
          <Route
            path="/account/hero"
            element={
              <ProtectedRoute>
                <HeroPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/orders"
            element={
              <ProtectedRoute>
                <MyOrders />
              </ProtectedRoute>
            }
          />
          <Route
            path="/orders/failed"
            element={
              <ProtectedRoute>
                <FailedOrders />
              </ProtectedRoute>
            }
          />
          <Route
            path="/promotions"
            element={
              <ProtectedRoute>
                <Promotions />
              </ProtectedRoute>
            }
          />
          <Route
            path="/payment/:status/:reference"
            element={
              <ProtectedRoute>
                <PaymentStatus />
              </ProtectedRoute>
            }
          />
          <Route
            path="/checkout/retry/:orderReferenceCode"
            element={
              <ProtectedRoute>
                <PaymentRetry />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<NotFound />} />
        </Routes>
        </Suspense>
      </main>
      <AppToasts />
    </div>
  );
};

function App() {
  // Google's sign-in script is loaded by GoogleButton (components/AuthLayout.jsx) on the
  // login and register pages only, not on every page.
  return (
      <Router basename="/">
        <MaintenanceGate>
          <AuthProvider>
            <CartProvider>
              <CartDrawerProvider>
                <CartNoticeProvider>
                  <ScrollToTop />
                  <Seo />
                  <AppContent />
                </CartNoticeProvider>
              </CartDrawerProvider>
            </CartProvider>
          </AuthProvider>
        </MaintenanceGate>
      </Router>
  );
}

export default App;