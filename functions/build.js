const fs = require("node:fs");
const path = require("node:path");
const { cpSync, mkdirSync, rmSync } = fs;
const root = path.resolve(__dirname, "..");
const standalone = path.join(root, ".next", "standalone");
const destination = path.join(__dirname, "next");

if (!fs.existsSync(standalone)) {
  throw new Error("Build standalone tidak ditemukan. Jalankan `make build-standalone` terlebih dahulu.");
}

rmSync(destination, { recursive: true, force: true });
mkdirSync(destination, { recursive: true });
cpSync(standalone, destination, { recursive: true });
cpSync(path.join(root, ".next", "static"), path.join(destination, ".next", "static"), { recursive: true });
if (fs.existsSync(path.join(root, "public"))) {
  cpSync(path.join(root, "public"), path.join(destination, "public"), { recursive: true });
}
