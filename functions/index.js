const path = require("node:path");
const next = require("next");
const admin = require("firebase-admin");
const { onRequest } = require("firebase-functions/v2/https");

if (!admin.apps.length) admin.initializeApp();

const app = next({ dev: false, dir: path.join(__dirname, "next") });
const handle = app.getRequestHandler();
const ready = app.prepare();

exports.nextServer = onRequest(
  {
    region: process.env.FUNCTION_REGION || "asia-southeast2",
    memory: "1GiB",
    timeoutSeconds: 60,
    concurrency: 80,
    secrets: ["APP_SERVICE_ACCOUNT_JSON"],
  },
  async (request, response) => {
    await ready;
    return handle(request, response);
  },
);
