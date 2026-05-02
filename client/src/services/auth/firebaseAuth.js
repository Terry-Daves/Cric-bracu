import {
  getAuth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "firebase/auth";
import { firebaseApp } from "../../config/firebase.js";

// Firebase auth helpers used by the UI.
const auth = getAuth(firebaseApp);

export const authListener = (callback) => onAuthStateChanged(auth, callback);

export const loginWithEmail = (email, password) =>
  signInWithEmailAndPassword(auth, email, password);

export const registerWithEmail = (email, password) =>
  createUserWithEmailAndPassword(auth, email, password);

export const logout = () => signOut(auth);
