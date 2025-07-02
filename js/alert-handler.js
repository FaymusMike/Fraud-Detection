// Initialize Firebase
const db = firebase.database();

// DOM Elements
const alertsTableBody = document.getElementById('alertsTableBody');
const newAlertForm = document.getElementById('newAlertForm');

// Load all alerts
function loadAlerts() {
    db.ref('alerts').orderByChild('createdAt').on('value', (snapshot) => {
        alertsTableBody.innerHTML = ''; // Clear existing rows
        
        snapshot.forEach((childSnapshot) => {
            const alert = childSnapshot.val();
            const alertId = childSnapshot.key;
            
            // Create table row
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${alertId.substring(0, 8)}</td>
                <td>${alert.type || 'N/A'}</td>
                <td>${alert.customer || 'N/A'}</td>
                <td>${alert.amount || '0'}</td>
                <td>${formatDate(alert.date)}</td>
                <td><span class="badge bg-${getStatusClass(alert.status)}">${alert.status}</span></td>
                <td>
                    <button class="btn btn-sm btn-outline-primary view-alert-btn" data-alert-id="${alertId}">
                        View
                    </button>
                </td>
            `;
            
            alertsTableBody.appendChild(row);
        });
    });
}

// Handle new alert form submission
if (newAlertForm) {
    newAlertForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const submitBtn = newAlertForm.querySelector('button[type="submit"]');
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> Processing...';
        
        try {
            const formData = {
                type: document.getElementById('alertType').value,
                priority: document.getElementById('priority').value,
                customer: document.getElementById('customer').value,
                transaction: document.getElementById('transaction').value || null,
                description: document.getElementById('description').value,
                amount: document.getElementById('amount').value,
                date: document.getElementById('date').value,
                status: 'Open',
                createdAt: firebase.database.ServerValue.TIMESTAMP
            };
            
            // Push to Firebase
            const newAlertRef = db.ref('alerts').push();
            await newAlertRef.set(formData);
            
            // Show success message
            showToast('success', 'Alert created successfully!');
            newAlertForm.reset();
            
            // Redirect to alerts page after 1 second
            setTimeout(() => {
                window.location.href = 'alerts.html';
            }, 1000);
            
        } catch (error) {
            console.error('Error creating alert:', error);
            showToast('danger', 'Failed to create alert: ' + error.message);
        } finally {
            submitBtn.disabled = false;
            submitBtn.innerHTML = 'Create Alert';
        }
    });
}

// Helper functions
function formatDate(dateString) {
    if (!dateString) return 'N/A';
    const options = { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

function getStatusClass(status) {
    switch (status?.toLowerCase()) {
        case 'open': return 'warning';
        case 'investigating': return 'info';
        case 'resolved': return 'success';
        case 'false_positive': return 'secondary';
        case 'critical': return 'danger';
        default: return 'primary';
    }
}

// Initialize on page load
if (alertsTableBody || newAlertForm) {
    document.addEventListener('DOMContentLoaded', loadAlerts);
}