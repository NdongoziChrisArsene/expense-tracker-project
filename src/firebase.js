// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDINaSiH6EtwW1scixAVvH9MWFJdTSRN1A",
  authDomain: "expense-tracker-project-3a43f.firebaseapp.com",
  projectId: "expense-tracker-project-3a43f",
  storageBucket: "expense-tracker-project-3a43f.firebasestorage.app",
  messagingSenderId: "332834626192",
  appId: "1:332834626192:web:c1790b5ca873a569afd615",
  measurementId: "G-X1XYN48LVL"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);