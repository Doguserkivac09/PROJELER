import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyARtAu7XDKbzVsB72SfS097p3YsR3rXwcA",
  authDomain: "projeler-a55bd.firebaseapp.com",
  projectId: "projeler-a55bd",
  storageBucket: "projeler-a55bd.firebasestorage.app",
  messagingSenderId: "374784669385",
  appId: "1:374784669385:web:a9a6b36cc1d2eac89a3f18",
  measurementId: "G-BCFSRX3HS9"
};
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const db = getFirestore(app);