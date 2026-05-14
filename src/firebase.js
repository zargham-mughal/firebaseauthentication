// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBAVEyhZ4vqyvR7o3jvhee_WMaVMrwwVXU",
  authDomain: "fir-1st-efeaf.firebaseapp.com",
  projectId: "fir-1st-efeaf",
  storageBucket: "fir-1st-efeaf.firebasestorage.app",
  messagingSenderId: "217031161613",
  appId: "1:217031161613:web:80122bc1af6c80be7c2244",
  measurementId: "G-VFNEN6CCPR"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app);