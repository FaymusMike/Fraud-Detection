// Centralized error handling
function handleError(error, context = '') {
    console.error(`[${context}] Error:`, error);
    
    // Firebase error codes mapping
    const firebaseErrors = {
        'auth/invalid-email': 'The email address is invalid.',
        'auth/user-disabled': 'This account has been disabled.',
        'auth/user-not-found': 'No account found with this email.',
        'auth/wrong-password': 'Incorrect password.',
        'auth/too-many-requests': 'Too many attempts. Try again later.',
        'auth/operation-not-allowed': 'This operation is not allowed.',
        'permission-denied': 'You don\'t have permission to access this data.',
        'unavailable': 'The service is currently unavailable.'
    };
    
    // Format error message
    let errorMessage = 'An error occurred';
    if (error.code && firebaseErrors[error.code]) {
        errorMessage = firebaseErrors[error.code];
    } else if (error.message) {
        errorMessage = error.message;
    }
    
    // Show error to user
    showToast('danger', errorMessage);
    
    // Return formatted error for further processing
    return {
        code: error.code || 'unknown',
        message: errorMessage,
        context: context,
        timestamp: new Date().toISOString()
    };
}

// Example usage in other files:
// try {
//   // Some operation
// } catch (error) {
//   handleError(error, 'fetching alerts');
// }