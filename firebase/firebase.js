import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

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
export const auth = getAuth(app);
export const db = getFirestore(app);