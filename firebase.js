import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

 // Paste your exact Firebase configuration here
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDNazuVqz6zMLsGP4dKD09TeTGeSCycHR4",
  authDomain: "legalease-8b543.firebaseapp.com",
  projectId: "legalease-8b543",
  storageBucket: "legalease-8b543.firebasestorage.app",
  messagingSenderId: "458943530338",
  appId: "1:458943530338:web:bc3cf99ce44d1a055a583b",
  measurementId: "G-188ML20S7N"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);