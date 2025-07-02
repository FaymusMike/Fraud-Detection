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

    // Enhanced error handler in error-handler.js
    function handleFirebaseError(error) {
    let message = 'An error occurred';
    
    switch(error.code) {
        case 'PERMISSION_DENIED':
        message = 'You dont have permission to perform this action';
        break;
        case 'UNAUTHENTICATED':
        window.location.href = 'login.html';
        return;
        // Add other cases as needed
        default:
        message = error.message || message;
    }
    
    showToast('danger', message);
    console.error('Firebase Error:', error);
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


auth.onAuthStateChanged((user) => {
  try {
    // ... existing auth logic ...
  } catch (error) {
    console.error("Authentication error:", error);
    if (authRequiredPages.includes(window.location.pathname.split('/').pop())) {
      window.location.href = 'login.html';
    }
  }
});
// Example usage in other files:
// try {
//   // Some operation
// } catch (error) {
//   handleError(error, 'fetching alerts');
// }