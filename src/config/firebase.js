// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider } from "firebase/auth"
import { getFirestore } from "firebase/firestore";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAS7kw4IZxM779TjjJVHeS0-Jb8wDqukT4",
  authDomain: "algorank-515f3.firebaseapp.com",
  projectId: "algorank-515f3",
  storageBucket: "algorank-515f3.firebasestorage.app",
  messagingSenderId: "264596558682",
  appId: "1:264596558682:web:0c786120d28dc071921963",
  measurementId: "G-3RC1333Q1Z"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

export const db = getFirestore(app);