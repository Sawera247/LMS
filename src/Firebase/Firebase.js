import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAHLWOj96m8HMJNiJIpW9v9wBT0ZY8Elnc",
  authDomain: "school-lms-fdaca.firebaseapp.com",
  projectId: "school-lms-fdaca",
  storageBucket: "school-lms-fdaca.firebasestorage.app",
  messagingSenderId: "353589241594",
  appId: "1:353589241594:web:07085ebb122e93560f0b43",
  measurementId: "G-B24PYH4RRK"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

