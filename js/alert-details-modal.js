// Initialize alert details modal
document.addEventListener('DOMContentLoaded', function() {
    
    
    // Event delegation for view buttons
    document.addEventListener('click', function(e) {
        const viewBtn = e.target.closest('.view-alert-btn');
        if (viewBtn && viewBtn.dataset.alertId) {
            const alertId = viewBtn.dataset.alertId;
            showAlertDetails(alertId);
        }
    });
});

async function showAlertDetails(alertId) {
    try {
        // Show loading state
        const modal = new bootstrap.Modal(document.getElementById('alertDetailsModal'));
        const modalBody = document.getElementById('alertDetailsContent');
        modalBody.innerHTML = `
            <div class="text-center my-4">
                <div class="spinner-border text-primary" role="status">
                    <span class="visually-hidden">Loading...</span>
                </div>
                <p class="mt-2">Loading alert details...</p>
            </div>
        `;
        modal.show();
        
        // Fetch alert details from Firebase
        const snapshot = await db.ref(`alerts/${alertId}`).once('value');
        const alertData = snapshot.val();
        
        if (!alertData) {
            throw new Error('Alert not found');
        }
        
        // Format and display alert details
        modalBody.innerHTML = `
            <div class="alert-details">
                <div class="row mb-3">
                    <div class="col-md-6">
                        <h6>Alert ID</h6>
                        <p>${alertId}</p>
                    </div>
                    <div class="col-md-6">
                        <h6>Status</h6>
                        <p><span class="badge bg-${getStatusBadgeClass(alertData.status)}">${alertData.status}</span></p>
                    </div>
                </div>
                
                <div class="row mb-3">
                    <div class="col-md-6">
                        <h6>Type</h6>
                        <p>${alertData.type}</p>
                    </div>
                    <div class="col-md-6">
                        <h6>Priority</h6>
                        <p>${alertData.priority}</p>
                    </div>
                </div>
                
                <div class="row mb-3">
                    <div class="col-md-6">
                        <h6>Customer</h6>
                        <p>${alertData.customer}</p>
                    </div>
                    <div class="col-md-6">
                        <h6>Transaction</h6>
                        <p>${alertData.transaction || 'N/A'}</p>
                    </div>
                </div>
                
                <div class="row mb-3">
                    <div class="col-md-6">
                        <h6>Amount</h6>
                        <p>${alertData.amount}</p>
                    </div>
                    <div class="col-md-6">
                        <h6>Date</h6>
                        <p>${formatDate(alertData.date)}</p>
                    </div>
                </div>
                
                <div class="mb-3">
                    <h6>Description</h6>
                    <p>${alertData.description}</p>
                </div>
                
                <div class="actions mt-4">
                    <button class="btn btn-primary me-2" onclick="updateAlertStatus('${alertId}', 'investigating')">
                        <i class="fas fa-search me-1"></i> Investigate
                    </button>
                    <button class="btn btn-success me-2" onclick="updateAlertStatus('${alertId}', 'resolved')">
                        <i class="fas fa-check me-1"></i> Resolve
                    </button>
                    <button class="btn btn-secondary" onclick="updateAlertStatus('${alertId}', 'false_positive')">
                        <i class="fas fa-times me-1"></i> Mark as False Positive
                    </button>
                </div>
            </div>
        `;
        
    } catch (error) {
        handleError(error, 'showing alert details');
        modalBody.innerHTML = `
            <div class="alert alert-danger">
                Failed to load alert details. Please try again.
            </div>
        `;
    }
}

function getStatusBadgeClass(status) {
    switch (status.toLowerCase()) {
        case 'open': return 'warning';
        case 'investigating': return 'info';
        case 'resolved': return 'success';
        case 'false_positive': return 'secondary';
        case 'critical': return 'danger';
        default: return 'primary';
    }
}

function formatDate(dateString) {
    // Implement date formatting
    return new Date(dateString).toLocaleString();
}