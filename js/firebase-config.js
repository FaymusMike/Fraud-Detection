// Firebase config (see below)
// Initialize services
const db = firebase.database();
const auth = firebase.auth();

document.getElementById('newAlertForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = {
        type: document.getElementById('alertType').value,
        priority: document.getElementById('priority').value,
        customer: document.getElementById('customer').value,
        transaction: document.getElementById('transaction').value,
        description: document.getElementById('description').value,
        amount: document.getElementById('amount').value,
        date: document.getElementById('date').value,
        status: 'Open'
    };
    
    try {
        // Push to Firebase
        const newAlertRef = db.ref('alerts').push();
        await newAlertRef.set(formData);
        
        showToast('success', 'Alert created successfully!');
        document.getElementById('newAlertForm').reset();
        
        // Refresh alerts list
        refreshAlerts();
    } catch (error) {
        console.error('Error creating alert:', error);
        showToast('danger', 'Failed to create alert');
    }
});

function refreshAlerts() {
    // Implement refresh logic
    location.reload(); // Simple refresh for now
}



// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDnqdtFHAutJgIWm_99xg0donEF4avlY4I",
  authDomain: "gods-eye-68c7a.firebaseapp.com",
  projectId: "gods-eye-68c7a",
  storageBucket: "gods-eye-68c7a.firebasestorage.app",
  messagingSenderId: "182309364788",
  appId: "1:182309364788:web:a169356e746018c0091661"
};



// Initialize Firebase
firebase.initializeApp(firebaseConfig);



// Authentication state observer
auth.onAuthStateChanged((user) => {
    if (!user) {
        // User is not logged in, redirect to login page
        window.location.href = 'login.html';
    }
});

// Login function
function login(email, password) {
    return auth.signInWithEmailAndPassword(email, password)
        .catch((error) => {
            throw error;
        });
}

// Logout function
function logout() {
    return auth.signOut();
}

// Get current user
function getCurrentUser() {
    return auth.currentUser;
}

// Modify the auth state observer to redirect unauthorized users
auth.onAuthStateChanged((user) => {
  const authRequiredPages = ['index.html', 'alerts.html', 'transactions.html', 'reports.html', 'rules.html'];
  const currentPage = window.location.pathname.split('/').pop();
  
  // Check if current page requires authentication
  if (authRequiredPages.includes(currentPage)) {
    if (!user) {
      // Store the attempted URL for redirect after login
      sessionStorage.setItem('redirectUrl', window.location.pathname);
      window.location.href = 'login.html';
    }
  } 
  // Redirect if logged-in user tries to access login page
  else if (currentPage === 'login.html' && user) {
    const redirectUrl = sessionStorage.getItem('redirectUrl') || 'index.html';
    window.location.href = redirectUrl;
    sessionStorage.removeItem('redirectUrl');
  }
});