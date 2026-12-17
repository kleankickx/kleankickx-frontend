// src/components/RedirectKeepQuery.jsx
// Sends an old or short address to the real page and keeps the query string, so a shared
// referral link such as /register?ref=AMA2026 still lands on sign-up with the code filled in.
import { Navigate, useLocation } from 'react-router-dom';

const RedirectKeepQuery = ({ to }) => {
  const { search, hash } = useLocation();
  return <Navigate to={`${to}${search}${hash}`} replace />;
};

export default RedirectKeepQuery;
