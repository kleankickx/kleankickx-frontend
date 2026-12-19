// The sign-up offer, in one place for the copy on every page.
// The backend decides what is actually given (SIGNUP_CREDIT_AMOUNT / SIGNUP_CREDIT_DAYS).
export const SIGNUP_CREDIT = 50;
export const SIGNUP_CREDIT_DAYS = 7;
export const SIGNUP_CREDIT_LABEL = `₵${SIGNUP_CREDIT}`;
// The sign-up credit is retired (KleanKrew launch): off unless the build sets
// VITE_SIGNUP_CREDIT_ENABLED=true, together with SIGNUP_CREDIT_ENABLED=true on the backend.
export const SIGNUP_CREDIT_ENABLED = import.meta.env.VITE_SIGNUP_CREDIT_ENABLED === 'true';
