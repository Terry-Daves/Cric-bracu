import admin from "firebase-admin";
import { env } from "./env.js";

// Firebase admin init placeholder.
if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert({
      projectId: env.firebase.projectId,
      clientEmail: env.firebase.clientEmail,
      privateKey: env.firebase.privateKey?.replace(/\\n/g, "\n")
    })
  });
}

export const firebaseAdmin = admin;
