// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import { getAuth } from "firebase/auth";
// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBvXbtzssEpvyZFLyhGCEpq16PC7pOIhSw",
  authDomain: "discount-coupon-app.firebaseapp.com",
  projectId: "discount-coupon-app",
  storageBucket: "discount-coupon-app.firebasestorage.app",
  messagingSenderId: "630828439292",
  appId: "1:630828439292:web:840e4d21132ae6a16e2979",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
