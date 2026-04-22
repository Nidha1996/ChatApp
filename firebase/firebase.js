// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBjxKnijXabugP7LKhRGsyGOXjM6fmThEo",
  authDomain: "chat-app-55612.firebaseapp.com",
  projectId: "chat-app-55612",
  storageBucket: "chat-app-55612.firebasestorage.app",
  messagingSenderId: "993585619330",
  appId: "1:993585619330:web:6415aad86772ac4b8c6f9b",
  measurementId: "G-HHGDY3PVBM"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);