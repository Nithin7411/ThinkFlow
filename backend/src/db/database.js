const admin = require("firebase-admin");
const fs = require("fs");
const path = require("path");

const serviceAccountPath = path.join(
  __dirname,
  "../../firebaseServiceKey.json"
);

const serviceAccount = JSON.parse(
  fs.readFileSync(serviceAccountPath, "utf8")
);

/* 🔥 SAFE INITIALIZATION (ONLY ONCE) */
if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
  });
}

const db = admin.firestore();

console.log("🔥 Firestore initialized");

module.exports = { db, admin };
