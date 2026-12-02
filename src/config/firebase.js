import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAHGx26M0U86xlW7vJiDv4KxSTHaBa5vh8",
  authDomain: "proyecto-final-f-la-familia.firebaseapp.com",
  projectId: "proyecto-final-f-la-familia",
  storageBucket: "proyecto-final-f-la-familia.firebasestorage.app",
  messagingSenderId: "868535727717",
  appId: "1:868535727717:web:d36f2d99a337335b48b88c"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);