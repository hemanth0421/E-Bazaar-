import { initializeApp } from "https://www.gstatic.com/firebasejs/10.0.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.0.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.0.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDNR5-FIRDISvRnyzlEohYFu778K_X996Y",
  authDomain: "e-commerce-db1d1.firebaseapp.com",
  projectId: "e-commerce-db1d1",
  storageBucket: "e-commerce-db1d1.firebasestorage.app",
  messagingSenderId: "663167561596",
  appId: "1:663167561596:web:699df8817d930253557ef9"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
