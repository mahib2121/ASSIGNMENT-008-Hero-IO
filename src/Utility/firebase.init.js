// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyBjP_WPIfeKnuu-7TIvyWCEgAamdiA9G-g",
    authDomain: "email-pass-auth-86f52.firebaseapp.com",
    projectId: "email-pass-auth-86f52",
    storageBucket: "email-pass-auth-86f52.firebasestorage.app",
    messagingSenderId: "456681063347",
    appId: "1:456681063347:web:f5d42d0f31d23d33d181c6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);