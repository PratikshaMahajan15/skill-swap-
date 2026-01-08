import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDlH-aRtX6kxeW12PgJBKZkDR4bJdREFW8",
  authDomain: "skill-swap-d8da1.firebaseapp.com",
  projectId: "skill-swap-d8da1",
  appId: "1:95095541440:web:03c6c1c1084ff44b2e6725"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
