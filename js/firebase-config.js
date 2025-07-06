import { initializeApp } from "https://www.gstatic.com/firebasejs/9.6.0/firebase-app.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/9.6.0/firebase-database.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/9.6.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyDnqdtFHAutJgIWm_99xg0donEF4avlY4I",
  authDomain: "gods-eye-68c7a.firebaseapp.com",
  databaseURL: "https://gods-eye-68c7a-default-rtdb.firebaseio.com",
  projectId: "gods-eye-68c7a",
  storageBucket: "gods-eye-68c7a.firebasestorage.app",
  messagingSenderId: "182309364788",
  appId: "1:182309364788:web:a169356e746018c0091661"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);
const auth = getAuth(app);

// Make available globally
window.firebaseApp = app;
window.db = db;
window.auth = auth;

// Authentication state management
const authRequiredPages = ['index.html', 'alerts.html', 'transactions.html', 'reports.html', 'rules.html'];

auth.onAuthStateChanged((user) => {
  const currentPage = window.location.pathname.split('/').pop();
  
  if (authRequiredPages.includes(currentPage)) {
    if (!user) {
      sessionStorage.setItem('redirectUrl', window.location.pathname);
      window.location.href = 'login.html';
    }
  } else if (currentPage === 'login.html' && user) {
    const redirectUrl = sessionStorage.getItem('redirectUrl') || 'index.html';
    window.location.href = redirectUrl;
    sessionStorage.removeItem('redirectUrl');
  }
});