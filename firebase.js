import { initializeApp } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-app.js";
import { initializeFirestore } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "re_JU4HPue4_Ahy65xTDcrEP1o3HH44phggL",
  authDomain: "audry-f788c.firebaseapp.com",
  projectId: "audry-f788c",
  storageBucket: "audry-f788c.firebasestorage.app",
  messagingSenderId: "297746189126",
  appId: "1:297746189126:web:450e53de4e7acc3867f347"
};

const app = initializeApp(firebaseConfig);

// Connect to your named Firestore database
const db = initializeFirestore(app, {}, "audryinfra123");

export { db };