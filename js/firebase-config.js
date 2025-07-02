// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDnqdtFHAutJgIWm_99xg0donEF4avlY4I",
  authDomain: "gods-eye-68c7a.firebaseapp.com",
  databaseURL: "https://gods-eye-68c7a-default-rtdb.firebaseio.com",
  projectId: "gods-eye-68c7a",
  storageBucket: "gods-eye-68c7a.firebasestorage.app",
  messagingSenderId: "182309364788",
  appId: "1:182309364788:web:a169356e746018c0091661"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Realtime Database and get a reference to the service
const db = getDatabase(app);

// Initialize Firebase Authentication and get a reference to the service
const auth = getAuth(app);

// Authentication state observer
const authRequiredPages = ['index.html', 'alerts.html', 'transactions.html', 'reports.html', 'rules.html'];

auth.onAuthStateChanged((user) => {
  const currentPage = window.location.pathname.split('/').pop();
  
  if (authRequiredPages.includes(currentPage)) {
    if (!user) {
      // Store the attempted URL for redirect after login
      sessionStorage.setItem('redirectUrl', window.location.pathname);
      window.location.href = 'login.html';
    } else {
      // User is logged in
      console.log('User is logged in:', user.email);
    }
  } else if (currentPage === 'login.html' && user) {
    // Redirect to originally requested page or dashboard
    const redirectUrl = sessionStorage.getItem('redirectUrl') || 'index.html';
    window.location.href = redirectUrl;
    sessionStorage.removeItem('redirectUrl');
  }
});

// Enable debug logging in development
if (window.location.hostname === "localhost") {
  console.log("Firebase running in development mode");
  // Enable debug features if needed
}

export { db, auth };