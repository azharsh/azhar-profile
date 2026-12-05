import "server-only";
import midtransClient from "midtrans-client";
import crypto from "node:crypto";

function credentials() {
  const serverKey = process.env.MIDTRANS_SERVER_KEY;
  if (!serverKey) throw new Error("Kredensial Midtrans belum dikonfigurasi.");
  const production = process.env.MIDTRANS_IS_PRODUCTION === "true" && !serverKey.startsWith("SB-");
  return { serverKey, production };
}
function snapClient() {
  const { serverKey, production } = credentials();
  return { client: new midtransClient.Snap({ serverKey, isProduction: production }), production };
}
export async function createSnapTransaction(params) {
  const { client, production } = snapClient();
  const data = await client.createTransaction(params);
  if (!data?.token) throw new Error("Transaksi Midtrans belum dapat dibuat.");
  return { ...data, production };
}
export async function getMidtransStatus(orderId) {
  const { client } = snapClient();
  return client.transaction.status(orderId);
}
export function verifyNotificationSignature(notification) {
  const secrets = [process.env.MIDTRANS_SIGNATURE_KEY, process.env.MIDTRANS_SERVER_KEY].filter(Boolean);
  if (!secrets.length) return false;
  return secrets.some((secret) => {
    const expected = crypto.createHash("sha512").update(`${notification.order_id}${notification.status_code}${notification.gross_amount}${secret}`).digest("hex");
    const received = String(notification.signature_key || "");
    return expected.length === received.length && crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(received));
  });
}
