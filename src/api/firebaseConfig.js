// src/api/firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";

// Konfigurasi Firebase Cavallery App
const firebaseConfig = {
  apiKey: "AIzaSyAL_hMqawpyw9dEQnXvTj2U1G01gm04ZW8",
  authDomain: "cavallery-app.firebaseapp.com",
  projectId: "cavallery-app",
  storageBucket: "cavallery-app.firebasestorage.app",
  messagingSenderId: "660661422996",
  appId: "1:660661422996:web:357b301bdfe05d4557dd81",
  measurementId: "G-CWXHE2MX5M",
  databaseURL: "https://cavallery-app-default-rtdb.firebaseio.com/"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getDatabase(app); // Sekarang menggunakan Realtime Database

export default app;
