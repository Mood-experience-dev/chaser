
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-app.js";

import { 
  getAuth 
} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-auth.js";

import { 
  getFirestore 
} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBXY4D4xPNDrvhk3Ugy1XqHTgYuTu8LYbEo",
  authDomain: "chaser-app-ab40f.firebaseapp.com",
  projectId: "chaser-app-ab40f",
  storageBucket: "chaser-app-ab40f.firebasestorage.app",
  messagingSenderId: "961656623669",
  appId: "1:961656623669:web:54d4a2586a81590280577c"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
