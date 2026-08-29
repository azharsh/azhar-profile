// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAlBQGeXaA836g6m_NLcBNSrDmBQa5y11w",
  authDomain: "orang-gabut-5d88e.firebaseapp.com",
  projectId: "orang-gabut-5d88e",
  storageBucket: "orang-gabut-5d88e.firebasestorage.app",
  messagingSenderId: "856616573105",
  appId: "1:856616573105:web:738a38610bdddb59abea90",
  measurementId: "G-HKDYJE9WFC"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);
const db = getFirestore(app);


export { app , db };