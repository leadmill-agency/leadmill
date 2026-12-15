// The Stripe payment link behind every "Start now" button: $1,000 a month with 21 days free
// (Rameel, 2026-11-15). The 21 days start at checkout, not when the ads go live.
// One place to change it. Check what the link itself says (trial length, first charge date)
// against the copy in components/start-button.tsx before changing either.
export const START_CHECKOUT_URL = "https://buy.stripe.com/aFa8wP3O3702ebc4IH2sM0b";

// Tint referral clients (introduced by Danial, DK Tint): $500 a month with 30 days free. Checked
// 2026-12-08: the link shows "30 days free, then $500.00 per month". Used on /proposal/tint-onboarding.
export const TINT_CHECKOUT_URL = "https://buy.stripe.com/5kQ3cvckzbgi6IK6QP2sM0h";

// Sign-shop plans, 14 days free (Rameel sent both links 2026-12-15). Used on the proposal pages.
// Checked 2026-12-15: the $800 link shows "14 days free, then $800.00 per month".
export const GROWTH_800_CHECKOUT_URL = "https://buy.stripe.com/dRm8wP3O3fwy5EG0sr2sM0g";
// Checked 2026-12-15 (after Rameel added the trial): "14 days free, then $499.00 per month".
export const CORE_499_CHECKOUT_URL = "https://buy.stripe.com/8x24gz98n846ebc7UT2sM0i";

export const PHONE_DISPLAY = "(936) 261-8323";
export const PHONE_HREF = "tel:+19362618323";
