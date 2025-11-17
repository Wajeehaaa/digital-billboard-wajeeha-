// paymentService.js (stub)
// Integrate Stripe/PayPal server-side for production.
// For now we return a mock payment intent.

export async function createPayment(amount, currency = "PKR") {
  return { clientSecret: "mock_secret", amount };
}
