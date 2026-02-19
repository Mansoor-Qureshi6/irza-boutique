import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
   apiKey: "AIzaSyDQ1GC-6lww34Y2aA_Rr3Kld38uqw-A1rs",
  authDomain: "irza-boutique-7467e.firebaseapp.com",
  databaseURL: "https://irza-boutique-7467e-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "irza-boutique-7467e",
  storageBucket: "irza-boutique-7467e.firebasestorage.app",
  messagingSenderId: "897626734012",
  appId: "1:897626734012:web:b52e1be56189de9bbbbfb9"
  
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getDatabase(app);
