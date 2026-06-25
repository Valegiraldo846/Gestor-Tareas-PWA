import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyCW7yJiB3wW3paen0G0fhVsU7Z88AC5qww",
  authDomain: "gestor-tareas-pwa-aeda4.firebaseapp.com",
  projectId: "gestor-tareas-pwa-aeda4",
  storageBucket: "gestor-tareas-pwa-aeda4.firebasestorage.app",
  messagingSenderId: "35567574516",
  appId: "1:35567574516:web:273f2adf16d5d33c2aada1",
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);

export default app;