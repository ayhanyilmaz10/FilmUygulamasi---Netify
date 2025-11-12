import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyDuOWL6VgH_B-M6BzeEWP2OoP7BXQWsUIY",
  authDomain: "filmuygulamasiodev.firebaseapp.com",
  projectId: "filmuygulamasiodev",
  storageBucket: "filmuygulamasiodev.firebasestorage.app",
  messagingSenderId: "601942836813",
  appId: "1:601942836813:web:bc10560c8d3e6d4e127e04",
  measurementId: "G-31WCB7CQH4"
};

// Firebase başlatma ve Firestore ile Storage'ı export et
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const storage = getStorage(app);