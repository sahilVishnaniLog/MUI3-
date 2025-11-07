import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDf4cSgKXgimJ-o-ucBkL5okzCFovri5rA",
  authDomain: "teamtags-434fd.firebaseapp.com",
  projectId: "teamtags-434fd",
  storageBucket: "teamtags-434fd.firebasestorage.app",
  messagingSenderId: "399458148063",
  appId: "1:399458148063:web:5813a9e76d5a50f610936a",
  measurementId: "G-F6JNV860QH",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
