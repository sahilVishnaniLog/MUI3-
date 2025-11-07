// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";

import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and laternp, measurementId is optional
export const firebaseConfig = {
  apiKey: "AIzaSyDf4cSgKXgimJ-o-ucBkL5okzCFovri5rA",
  authDomain: "teamtags-434fd.firebaseapp.com",
  projectId: "teamtags-434fd",
  storageBucket: "teamtags-434fd.firebasestorage.app",
  messagingSenderId: "399458148063",
  appId: "1:399458148063:web:4eea177ac359bc6710936a",
  measurementId: "G-2T4S71PK6Z",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig); // this is the only pont of contention since this is the only snippet that connects the locally run app to the firebase database
// app is the single point of contentaion

export const db = getFirestore(app);
