import { BrowserRouter as Router, Route, Routes, useLocation, Navigate } from 'react-router-dom';
import { GoogleOAuthProvider } from '@react-oauth/google';
import { CartProvider } from './context/CartContext';
import AppToasts from './components/AppToasts';
import 'react-toastify/dist/ReactToastify.css';
import Navbar from './components/Navbar';
import PartnerNavbar from './components/PartnerNavbar';
import Register from './pages/Register';
import VerifyEmail from './pages/VerifyEmail';
import Services from './pages/Services';
import Cart from './pages/Cart';
import Login from './pages/Login';
import Checkout from './pages/Checkout';
import RateAndServices from './pages/RateAndServices';
import Home from './pages/Home';
import Impact from './pages/Impact';
import Careers from './pages/Careers';
import CareerJob from './pages/CareerJob';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import ChangePassword from './pages/ChangePassword';
import AccountProfile from './pages/AccountProfile';
import OrderReport from './pages/OrderReport';
import HeroPage from './pages/HeroPage';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import Promotions from './pages/Promotions';
import ReferralDashboard from './pages/ReferralDashboard';
import AuthProvider, { AuthContext } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import GetOrder from './pages/GetOrder';
import MyOrders from './pages/MyOrders';
import VoucherStore from './pages/VoucherStore';
import PaymentStatus from './pages/PaymentStatus';
import PaymentRetry from './pages/PaymentRetry';
import FailedOrders from './pages/FailedOrders';
import AccountVouchers from './pages/AccountVouchers';
import RedeemVoucher from './pages/RedeemVoucher';
import VoucherPurchaseSuccess from './pages/VoucherPurchaseSuccess';
import { useContext, useEffect } from 'react';
import Seo from './components/Seo';
import CartNoticeProvider from './components/CartNotice';
import CartDrawerProvider from './components/CartDrawer';
import ScrollToTop from './components/ScrollToTop';
import UserVerifyEmail from './pages/UserVerifyEmail';
import NotFound from './pages/NotFound';
import PartnerRegister from './pages/PartnerRegister';
import PartnerDashboard from './pages/PartnerDashboard';
import PartnerServices from './pages/PartnerServices';
import PartnerOrderSuccess from './pages/PartnerOrderSuccess';
import PartnerOrderDetail from './pages/PartnerOrderDetail';
import PartnerCheckout from './pages/PartnerCheckout';
import PartnerOrders from './pages/PartnerOrders';
import PartnerRoute from './components/PartnerRoute';
import FloatingNav from './components/FloatingNav';
import PartnerInvoices from './pages/PartnerInvoices';
import PartnerInvoiceDetail from './pages/PartnerInvoiceDetails';
import KleanKickxLegal from './pages/KleanKickxLegal';
import MaintenanceGate from './components/MaintenanceGate';


import AppLoader from './components/AppLoader';
import { toast } from 'react-toastify';
import { capturePromoCodeFromUrl } from './utils/promoCode';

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
  const { authLoading } = useContext(AuthContext);
  const location = useLocation();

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
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/auth/login" element={<Login />} />
          <Route path="/auth/register" element={<Register />} />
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
          <Route path="/auth/reset-password/:uid/:token" element={<ResetPassword />} />
          <Route path="/legal" element={<KleanKickxLegal />} />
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
      </main>
      <AppToasts />
    </div>
  );
};

function App() {
  const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID;

  return (
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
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
    </GoogleOAuthProvider>
  );
}

export default App;