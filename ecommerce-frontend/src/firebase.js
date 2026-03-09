import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyBwAb7KZrmNwU_TbrQBEDsETvNdD93oriY",
  authDomain: "shopnow-80937.firebaseapp.com",
  projectId: "shopnow-80937",
  storageBucket: "shopnow-80937.firebasestorage.app",
  messagingSenderId: "592013579772",
  appId: "1:592013579772:web:775b60510ef91b1049ce79",
  measurementId: "G-MG328JTWXC"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);
