import md5 from "md5";
import dotenv from "dotenv";
dotenv.config();

export const createPayment = (req, res) => {
  const { order_id, items, amount, currency, first_name, last_name, email, phone } = req.body;

  const merchantId = process.env.MERCHANT_ID;
  const merchantSecret = process.env.MERCHANT_SECRET;
  const returnUrl = process.env.RETURN_URL;
  const cancelUrl = process.env.CANCEL_URL;
  const notifyUrl = process.env.NOTIFY_URL;

  // Generate hash using correct variable names
  const hash = md5(merchantId + order_id + amount + currency + md5(merchantSecret));

  // PayHere payment object
  const paymentData = {
    merchant_id: merchantId,
    return_url: returnUrl,
    cancel_url: cancelUrl,
    notify_url: notifyUrl,
    order_id,
    items,
    amount,
    currency,
    first_name,
    last_name,
    email,
    phone,
    hash
  };

  console.log("Payment Data Sent to Frontend:", paymentData);
  res.json(paymentData); // Frontend will redirect to PayHere
};

export const verifyPayment = (req, res) => {
  const data = req.body;
  const merchantSecret = process.env.MERCHANT_SECRET;

  const receivedHash = data.hash;

  const localHash = md5(
    data.merchant_id + data.order_id + data.amount + data.currency + md5(merchantSecret)
  );

  if (receivedHash === localHash && data.status_code === "2") {
    console.log("Payment verified successfully:", data);
    res.sendStatus(200);
  } else {
    console.log("Payment verification failed:", data);
    res.sendStatus(400);
  }
};
