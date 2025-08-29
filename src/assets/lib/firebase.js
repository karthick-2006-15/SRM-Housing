import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// keep secrets in .env.local (see bottom)
const firebaseConfig = {
  apiKey: "AIzaSyCtifB3ScgFDpdidZZTFMWQAGI6OnCS668",
  authDomain: "srm-housing.firebaseapp.com",
  projectId: "srm-housing",
  storageBucket: "srm-housing.firebasestorage.app",
  messagingSenderId: "22716103384",
  appId: "1:22716103384:web:3de687ee72ba8a8fc075ad",
  measurementId: "G-TVK0D9QYZ1"
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export const provider = new GoogleAuthProvider();
export default app;

export async function signInGoogle() {
  await signInWithPopup(auth, provider);
}

export async function signOutGoogle() {
  await signOut(auth);
}
