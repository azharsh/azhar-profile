import "server-only";
import crypto from "node:crypto";

const projectId = process.env.FIREBASE_PROJECT_ID || "orang-gabut-5d88e";
const b64 = (value) => Buffer.from(value).toString("base64url");
function serviceAccount() {
  const raw = process.env.APP_SERVICE_ACCOUNT_JSON || process.env.FIREBASE_SERVICE_ACCOUNT_JSON;
  if (!raw) return null;
  return JSON.parse(raw);
}
async function googleAccessToken() {
  const account = serviceAccount();
  if (!account) throw new Error("APP_SERVICE_ACCOUNT_JSON belum dikonfigurasi.");
  const now = Math.floor(Date.now() / 1000);
  const header = b64(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claim = b64(JSON.stringify({ iss: account.client_email, scope: "https://www.googleapis.com/auth/datastore", aud: "https://oauth2.googleapis.com/token", iat: now, exp: now + 3600 }));
  const unsigned = `${header}.${claim}`;
  const signer = crypto.createSign("RSA-SHA256"); signer.update(unsigned);
  const jwt = `${unsigned}.${signer.sign(account.private_key).toString("base64url")}`;
  const result = await fetch("https://oauth2.googleapis.com/token", { method: "POST", headers: { "content-type": "application/x-www-form-urlencoded" }, body: new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion: jwt }) });
  if (!result.ok) throw new Error("Tidak dapat mengautentikasi Firebase server.");
  return (await result.json()).access_token;
}
const dbUrl = (path = "") => `https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents${path}`;
const fields = (data) => Object.fromEntries(Object.entries(data).map(([key, value]) => [key, value instanceof Date ? { timestampValue: value.toISOString() } : Array.isArray(value) ? { arrayValue: { values: value.map((item) => typeof item === "string" ? { stringValue: item } : { nullValue: null }) } } : value === null || value === undefined ? { nullValue: null } : typeof value === "string" ? { stringValue: value } : typeof value === "number" ? { integerValue: String(value) } : typeof value === "boolean" ? { booleanValue: value } : { nullValue: null }]));
const decode = (doc) => Object.fromEntries(Object.entries(doc?.fields || {}).map(([key, value]) => [key, value.stringValue ?? value.integerValue ?? value.booleanValue ?? value.timestampValue ?? value.arrayValue?.values?.map((item) => item.stringValue ?? null) ?? null]));
export async function firestore(method, path, body) {
  const token = await googleAccessToken();
  let target = dbUrl(path);
  let actualMethod = method;
  if (method === "PATCH") {
    const existing = await fetch(target, { headers: { authorization: `Bearer ${token}` } });
    if (!existing.ok && existing.status === 404) {
      const parts = path.split("/").filter(Boolean);
      const collection = parts.slice(0, -1).join("/");
      const documentId = parts.at(-1);
      target = `${dbUrl(`/${collection}`)}?documentId=${encodeURIComponent(documentId)}`;
      actualMethod = "POST";
    } else if (existing.ok && body) {
      const masks = Object.keys(body).map((key) => `updateMask.fieldPaths=${encodeURIComponent(key)}`).join("&");
      target = `${target}?${masks}`;
    }
  }
  const res = await fetch(target, { method: actualMethod, headers: { authorization: `Bearer ${token}`, "content-type": "application/json" }, ...(body ? { body: JSON.stringify({ fields: fields(body) }) } : {}) });
  const data = await res.json().catch(() => ({}));
  if (!res.ok && res.status !== 404) throw new Error(data.error?.message || "Kesalahan database.");
  return { ok: res.ok, data, values: decode(data) };
}
export async function verifyFirebaseToken(idToken) {
  const result = await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${process.env.NEXT_PUBLIC_FIREBASE_API_KEY || "AIzaSyAlBQGeXaA836g6m_NLcBNSrDmBQa5y11w"}`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ idToken }) });
  if (!result.ok) return null;
  const user = (await result.json()).users?.[0];
  if (!user || Number(user.validSince || 0) > Number(user.lastLoginAt || 0)) return null;
  return { uid: user.localId, email: user.email, name: user.displayName || user.email, createdAt: user.createdAt || new Date().toISOString() };
}
export async function requestUser(request) {
  const token = request.headers.get("authorization")?.replace(/^Bearer\s+/i, "") || request.cookies.get("firebaseToken")?.value;
  return token ? verifyFirebaseToken(token) : null;
}
export async function grantAccess(user, orderId) {
  const id = `${user.uid}_nextjs-firebase-ai`;
  await firestore("PATCH", `/courseAccess/${id}`, { userId: user.uid, courseId: process.env.COURSE_ID || "nextjs-firebase-ai", orderId, accessGranted: true, grantedAt: new Date(), paymentStatus: "settlement" });
  await firestore("PATCH", `/users/${user.uid}`, { uid: user.uid, name: user.name, email: user.email, hasPremiumAccess: true, purchasedCourses: [process.env.COURSE_ID || "nextjs-firebase-ai"] });
}
export async function listUserOrders(uid) {
  const token = await googleAccessToken();
  const res = await fetch(`${dbUrl()}:runQuery`, { method: "POST", headers: { authorization: `Bearer ${token}`, "content-type": "application/json" }, body: JSON.stringify({ structuredQuery: { from: [{ collectionId: "orders" }], where: { fieldFilter: { field: { fieldPath: "userId" }, op: "EQUAL", value: { stringValue: uid } } } } }) });
  if (!res.ok) throw new Error("Riwayat pembayaran tidak dapat dimuat.");
  const rows = await res.json();
  return rows.map((row) => row.document).filter(Boolean).map((doc) => ({ id: doc.name.split("/").at(-1), ...decode(doc) }));
}

export async function revokeAccess(userId) {
  const id = `${userId}_nextjs-firebase-ai`;
  await firestore("PATCH", `/courseAccess/${id}`, { userId, courseId: process.env.COURSE_ID || "nextjs-firebase-ai", accessGranted: false, grantedAt: new Date(), paymentStatus: "refund" });
  await firestore("PATCH", `/users/${userId}`, { uid: userId, hasPremiumAccess: false, purchasedCourses: [] });
}

export async function firestoreBatchSet(documents) {
  const token = await googleAccessToken();
  const writes = [];
  for (const { path, data } of documents) {
    const name = dbUrl(path);
    const current = await fetch(name, { headers: { authorization: `Bearer ${token}` } });
    if (!current.ok && current.status !== 404) throw new Error("Dokumen Firestore tidak dapat diperiksa.");
    const existing = current.ok ? await current.json() : null;
    if (existing?.updateTime) {
      writes.push({
        update: { name, fields: fields(data) },
        updateMask: { fieldPaths: Object.keys(data) },
        currentDocument: { updateTime: existing.updateTime },
      });
    } else {
      writes.push({ create: { name, fields: fields(data) } });
    }
  }
  const response = await fetch(`${dbUrl()}:commit`, {
    method: "POST",
    headers: { authorization: `Bearer ${token}`, "content-type": "application/json" },
    body: JSON.stringify({ writes }),
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.error?.message || "Perubahan pembayaran tidak dapat disimpan.");
  return result;
}

export async function grantCourseAccess(user, courseId, orderId, paymentPath, paymentData) {
  const userPath = `/users/${user.uid}`;
  const currentUser = await firestore("GET", userPath);
  const purchasedCourses = [...new Set([...(Array.isArray(currentUser.values.purchasedCourses) ? currentUser.values.purchasedCourses : []), courseId])];
  await firestoreBatchSet([
    { path: paymentPath, data: paymentData },
    { path: `/courseAccess/${user.uid}_${courseId}`, data: { userId: user.uid, courseId, isPremium: true, accessGranted: true, paymentOrderId: orderId, orderId, grantedAt: new Date(), updatedAt: new Date(), paymentStatus: "settlement" } },
    { path: userPath, data: { uid: user.uid, name: user.name || currentUser.values.name || "", email: user.email || currentUser.values.email || "", hasPremiumAccess: true, purchasedCourses } },
  ]);
}

export async function writeCoursePayment(paymentPath, paymentData) {
  await firestoreBatchSet([{ path: paymentPath, data: paymentData }]);
}

export async function listUserPayments(uid) {
  const token = await googleAccessToken();
  const response = await fetch(`${dbUrl()}:runQuery`, {
    method: "POST",
    headers: { authorization: `Bearer ${token}`, "content-type": "application/json" },
    body: JSON.stringify({ structuredQuery: { from: [{ collectionId: "payments" }], where: { fieldFilter: { field: { fieldPath: "userId" }, op: "EQUAL", value: { stringValue: uid } } } } }),
  });
  if (!response.ok) throw new Error("Riwayat pembayaran tidak dapat dimuat.");
  const rows = await response.json();
  return rows.map((row) => row.document).filter(Boolean).map((doc) => ({ id: doc.name.split("/").at(-1), ...decode(doc) }));
}

export async function revokeCourseAccess(userId, courseId, paymentPath, paymentData) {
  const userPath = `/users/${userId}`;
  const currentUser = await firestore("GET", userPath);
  const purchasedCourses = (Array.isArray(currentUser.values.purchasedCourses) ? currentUser.values.purchasedCourses : []).filter((id) => id !== courseId);
  await firestoreBatchSet([
    { path: paymentPath, data: paymentData },
    { path: `/courseAccess/${userId}_${courseId}`, data: { userId, courseId, isPremium: false, accessGranted: false, paymentOrderId: paymentData.orderId, orderId: paymentData.orderId, updatedAt: new Date(), paymentStatus: paymentData.paymentStatus } },
    { path: userPath, data: { uid: userId, name: currentUser.values.name || "", email: currentUser.values.email || "", hasPremiumAccess: purchasedCourses.length > 0, purchasedCourses } },
  ]);
}
