// src/config/checkoutConfig.js

// Pickup & delivery (the map and address search). Off while the map isn't working:
// checkout offers drop-off only and explains how to send sneakers with Yango / Uber.
// Set back to true to bring pickup & delivery back.
export const PICKUP_DELIVERY_ENABLED = false;

export const STUDIO = {
  phone: '+233 53 627 8834',
  tel: 'tel:+233536278834',
  whatsapp: 'https://wa.me/233536278834?text=' + encodeURIComponent('Hi KleanKickx, I would like to arrange a Yango/Uber pickup for my sneakers.'),
  address: '29 Golf Hills St, Achimota, Accra',
  maps: 'https://maps.google.com/?q=KleanKickx+Sneaker+Care,+29+Golf+Hills+St,+Accra',
};
export const CHECKOUT_CONFIG = {
  retryAttempts: 3,
  retryDelay: 1000,
  paymentTimeout: 30000,
  maps: {
    defaultZoom: 12,
    selectedZoom: 16,
    gestureHandling: 'greedy'
  }
};

export const DISCOUNT_TYPES = {
  SIGNUP: 'signup',
  REFERRAL: 'referral',
  REDEEMED_POINTS: 'redeemed_points',
  PROMOTION: 'promotion'
};

export const STORAGE_KEYS = {
  DELIVERY_LOCATION: 'deliveryLocation',
  PICKUP_LOCATION: 'pickupLocation',
  DELIVERY_INPUT: 'deliveryInputValue',
  PICKUP_INPUT: 'pickupInputValue',
  DELIVERY_REGION: 'deliveryRegion',
  PICKUP_REGION: 'pickupRegion',
  CHECKOUT_ALERT: 'hasSeenCheckoutAlert'
};