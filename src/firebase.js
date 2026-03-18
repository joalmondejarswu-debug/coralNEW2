// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { collection, getDocs, addDoc, writeBatch, doc, serverTimestamp, deleteDoc } from 'firebase/firestore';

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyA3KPfD4fvgqeVaPmdE1sLXe9vHKK4JXUM",
  authDomain: "coralpoint-reservo.firebaseapp.com",
  projectId: "coralpoint-reservo",
  storageBucket: "coralpoint-reservo.firebasestorage.app",
  messagingSenderId: "968095656343",
  appId: "1:968095656343:web:4db2e9ddb62f39f538fcd2",
  measurementId: "G-LPLRW42EEQ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const db = getFirestore(app);