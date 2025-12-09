// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAsD92q8qcUt5EQmVfUuImnafzm2hGQZwk",
  authDomain: "auth-flow-starter.firebaseapp.com",
  projectId: "auth-flow-starter",
  storageBucket: "auth-flow-starter.firebasestorage.app",
  messagingSenderId: "522424034562",
  appId: "1:522424034562:web:7b8bba20d3efee1f458e1b"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);