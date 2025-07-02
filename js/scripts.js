// Main JavaScript for Fraud Detection System

// Initialize tooltips
document.addEventListener('DOMContentLoaded', function() {
    // Enable Bootstrap tooltips
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
    
    // Enable popovers
    const popoverTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="popover"]'));
    popoverTriggerList.map(function (popoverTriggerEl) {
        return new bootstrap.Popover(popoverTriggerEl);
    });
    
    // Add active class to current page in navbar
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-link').forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
    
    // Initialize toast notifications (example)
    const toastElList = [].slice.call(document.querySelectorAll('.toast'));
    toastElList.map(function (toastEl) {
        return new bootstrap.Toast(toastEl, {autohide: false}).show();
    });
});

// Function to show toast notification
function showToast(type, message) {
    const toastContainer = document.getElementById('toastContainer');
    if (!toastContainer) return;
    
    const toastEl = document.createElement('div');
    toastEl.className = `toast show align-items-center text-white bg-${type} border-0`;
    toastEl.setAttribute('role', 'alert');
    toastEl.setAttribute('aria-live', 'assertive');
    toastEl.setAttribute('aria-atomic', 'true');
    toastEl.innerHTML = `
        <div class="d-flex">
            <div class="toast-body">
                ${message}
            </div>
            <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
        </div>
    `;
    
    toastContainer.appendChild(toastEl);
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        toastEl.classList.remove('show');
        setTimeout(() => toastContainer.removeChild(toastEl), 300);
    }, 5000);
}

// Example API call function (using Fetch API)
async function fetchAlerts() {
    try {
        // This would be replaced with your actual API endpoint
        const response = await fetch('https://api.example.com/alerts');
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        return await response.json();
    } catch (error) {
        console.error('Error fetching alerts:', error);
        showToast('danger', 'Failed to load alerts. Please try again.');
        return [];
    }
}

// Example: Load alerts when page loads
document.addEventListener('DOMContentLoaded', async function() {
    if (document.querySelector('#alertsTable')) {
        const alerts = await fetchAlerts();
        // Process and display alerts in the table
        console.log('Loaded alerts:', alerts);
    }
});

// Function to export table data to CSV
function exportToCSV(tableId, filename) {
    const table = document.getElementById(tableId);
    if (!table) return;
    
    const rows = table.querySelectorAll('tr');
    const csv = [];
    
    for (let i = 0; i < rows.length; i++) {
        const row = [], cols = rows[i].querySelectorAll('td, th');
        
        for (let j = 0; j < cols.length; j++) {
            // Clean innerText to remove multiple spaces and newlines
            const data = cols[j].innerText.replace(/(\r\n|\n|\r)/gm, '').replace(/(\s\s)/gm, ' ');
            row.push(data);
        }
        
        csv.push(row.join(','));
    }
    
    // Download CSV file
    const csvContent = csv.join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    
    if (navigator.msSaveBlob) { // IE 10+
        navigator.msSaveBlob(blob, filename);
    } else {
        link.href = URL.createObjectURL(blob);
        link.setAttribute('download', filename);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }
}

function exportToExcel(tableId, filename = 'export.xlsx') {
    const table = document.getElementById(tableId);
    if (!table) return;
    
    // Using SheetJS (xlsx) library - add this to your HTML:
    // <script src="https://cdn.sheetjs.com/xlsx-0.19.3/package/dist/xlsx.full.min.js"></script>
    const wb = XLSX.utils.table_to_book(table);
    XLSX.writeFile(wb, filename);
}

// Add event listeners
document.querySelectorAll('.export-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const tableId = btn.dataset.tableId || 'mainTable';
        exportToExcel(tableId);
    });
});

// Add event listeners for export buttons
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.export-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const tableId = this.dataset.tableId || 'mainTable';
            const filename = this.dataset.filename || 'export.csv';
            exportToCSV(tableId, filename);
        });
    });
});

// Function to handle form submissions
function handleFormSubmit(formId, successMessage) {
    const form = document.getElementById(formId);
    if (!form) return;
    
    form.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> Processing...';
        submitBtn.disabled = true;
        
        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1500));
            
            showToast('success', successMessage || 'Operation completed successfully!');
            form.reset();
        } catch (error) {
            console.error('Error submitting form:', error);
            showToast('danger', 'An error occurred. Please try again.');
        } finally {
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }
    });
}

// Initialize form handlers
document.addEventListener('DOMContentLoaded', function() {
    handleFormSubmit('newAlertForm', 'Alert created successfully!');
    handleFormSubmit('newRuleForm', 'Rule created successfully!');
    handleFormSubmit('generateReportForm', 'Report generation started!');
});

// Function to simulate real-time updates
function simulateRealTimeUpdates() {
    if (!document.querySelector('.real-time-update')) return;
    
    setInterval(() => {
        const counters = document.querySelectorAll('.real-time-counter');
        counters.forEach(counter => {
            const current = parseInt(counter.innerText);
            const increment = Math.floor(Math.random() * 3);
            counter.innerText = current + increment;
        });
        
        // Randomly show a new alert toast
        if (Math.random() > 0.7) {
            const messages = [
                'New potential fraud detected',
                'Suspicious transaction flagged',
                'Unusual activity detected',
                'High risk transaction identified'
            ];
            showToast('warning', messages[Math.floor(Math.random() * messages.length)]);
        }
    }, 5000);
}

// Initialize real-time updates
document.addEventListener('DOMContentLoaded', simulateRealTimeUpdates);

// In scripts.js
function applyFilters() {
    const severity = document.querySelector('#severityFilter').value;
    const status = document.querySelector('#statusFilter').value;
    const dateRange = document.querySelector('.date-range-picker').value;
    
    // Filter logic here
    console.log('Applying filters:', {severity, status, dateRange});
    // Implement actual filtering of table data
}

// Initialize date picker
$(function() {
    $('.date-range-picker').daterangepicker({
        opens: 'left',
        locale: {
            format: 'MMM D, YYYY'
        }
    });
});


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
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
    databaseURL: "https://YOUR_PROJECT_ID.firebaseio.com",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_PROJECT_ID.appspot.com",
    messagingSenderId: "YOUR_SENDER_ID",
    appId: "YOUR_APP_ID"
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