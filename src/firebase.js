import { initializeApp } from "firebase/app";
import { browserLocalPersistence, getAuth, setPersistence } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDROJyMpTvUJLqd3toHOeM98TeD7CDQqEk",
  authDomain: "studyquest15.firebaseapp.com",
  projectId: "studyquest15",
  storageBucket: "studyquest15.firebasestorage.app",
  messagingSenderId: "578011467428",
  appId: "1:578011467428:web:7c70ed0065d70450aae031"
};


const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

setPersistence(auth, browserLocalPersistence).catch((error) => {
  console.error("Firebase persistence setup failed:", error);
});
