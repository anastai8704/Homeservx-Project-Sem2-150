import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';

// Synthetic test-only values. No network calls or real payment credentials.
process.env.RAZORPAY_KEY_ID = 'rzp_test_ci_placeholder';
process.env.RAZORPAY_KEY_SECRET = 'ci-only-not-a-real-secret';
const { default: razorpay } = await import('../config/razorpay.js');
const { default: Payment } = await import('../models/Payment.js');
const { createOrder, verifyPayment } = await import('../controllers/paymentController.js');

function response() {
  return { statusCode: 200, body: null, status(code) { this.statusCode = code; return this; }, json(body) { this.body = body; return this; } };
}

test('creates an INR order using minor currency units', async (t) => {
  t.mock.method(razorpay.orders, 'create', async options => {
    assert.equal(options.amount, 12500);
    assert.equal(options.currency, 'INR');
    return { id: 'order_ci', amount: options.amount };
  });
  const res = response();
  await createOrder({ body: { amount: 125 } }, res);
  assert.equal(res.statusCode, 200);
  assert.equal(res.body.id, 'order_ci');
});

test('rejects invalid signatures without saving a payment', async (t) => {
  const save = t.mock.method(Payment.prototype, 'save', async () => { throw new Error('Unexpected payment save'); });
  const res = response();
  await verifyPayment({ body: { razorpay_order_id: 'order_ci', razorpay_payment_id: 'pay_ci', razorpay_signature: 'invalid' } }, res);
  assert.equal(res.statusCode, 400);
  assert.equal(save.mock.callCount(), 0);
});

test('accepts a correctly signed payment with mocked persistence', async (t) => {
  const save = t.mock.method(Payment.prototype, 'save', async function () { assert.equal(this.transactionId, 'pay_ci'); assert.equal(this.status, 'success'); });
  const signature = crypto.createHmac('sha256', process.env.RAZORPAY_KEY_SECRET).update('order_ci|pay_ci').digest('hex');
  const res = response();
  await verifyPayment({ body: { razorpay_order_id: 'order_ci', razorpay_payment_id: 'pay_ci', razorpay_signature: signature } }, res);
  assert.equal(res.statusCode, 200);
  assert.equal(save.mock.callCount(), 1);
  assert.equal(res.body.message, 'Payment Verified');
});
