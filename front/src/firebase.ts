// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyDmB0ERzhb4Mod30zCMDV9VHesXllpftp4",
    authDomain: "db-firebase-aec9a.firebaseapp.com",
    projectId: "db-firebase-aec9a",
    storageBucket: "db-firebase-aec9a.firebasestorage.app",
    messagingSenderId: "213378657622",
    appId: "1:213378657622:web:689bd1ef2138ebdb107af7",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const authFirebase = getAuth(app);
