
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDk1BgXrpqMQKKF2iN75WV_CIpxPs2_2fc",
  authDomain: "system-3e502.firebaseapp.com",
  projectId: "system-3e502",
  storageBucket: "system-3e502.appspot.com",
  messagingSenderId: "240126818949",
  appId: "1:240126818949:web:d7f189d5542facec0d07ec",
  measurementId: "G-52ZYT11GFV" 
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app); // optional

// Export auth and database 
export const auth = getAuth(app);
export const db = getFirestore(app);
