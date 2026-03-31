const Stripe = require('stripe');

const stripeSecret = process.env.STRIPE_SECRET_KEY;
const stripe = stripeSecret ? new Stripe(stripeSecret) : null;

const requireStripe = () => {
  if (!stripe) {
    throw new Error('Stripe is not configured. Set STRIPE_SECRET_KEY.');
  }
  return stripe;
};

const getPriceId = (plan, interval) => {
  if (plan === 'pro' && interval === 'monthly') return process.env.STRIPE_PRICE_PRO_MONTHLY;
  if (plan === 'pro' && interval === 'yearly') return process.env.STRIPE_PRICE_PRO_YEARLY;
  if (plan === 'premium' && interval === 'monthly') return process.env.STRIPE_PRICE_PREMIUM_MONTHLY;
  if (plan === 'premium' && interval === 'yearly') return process.env.STRIPE_PRICE_PREMIUM_YEARLY;
  return null;
};

module.exports = {
  stripe,
  requireStripe,
  getPriceId
};
