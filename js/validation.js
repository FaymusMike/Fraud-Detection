// Form validation utility
class FormValidator {
    constructor(formId) {
        this.form = document.getElementById(formId);
        if (!this.form) {
            throw new Error(`Form with ID ${formId} not found`);
        }
        
        this.fields = {};
        this.init();
    }
    
    init() {
        // Find all validated fields
        this.form.querySelectorAll('[required]').forEach(field => {
            this.fields[field.id] = field;
            
            // Add event listeners for real-time validation
            field.addEventListener('input', () => this.validateField(field));
            field.addEventListener('blur', () => this.validateField(field));
        });
        
        // Add submit handler
        this.form.addEventListener('submit', (e) => {
            if (!this.validateAll()) {
                e.preventDefault();
                e.stopPropagation();
                
                // Scroll to first invalid field
                const firstInvalid = this.form.querySelector('.is-invalid');
                if (firstInvalid) {
                    firstInvalid.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            }
        });
    }
    
    validateField(field) {
        const isValid = this.checkValidity(field);
        
        if (isValid) {
            field.classList.remove('is-invalid');
            field.classList.add('is-valid');
        } else {
            field.classList.remove('is-valid');
            field.classList.add('is-invalid');
        }
        
        return isValid;
    }
    
    validateAll() {
        let allValid = true;
        
        Object.values(this.fields).forEach(field => {
            const isValid = this.validateField(field);
            if (!isValid) allValid = false;
        });
        
        return allValid;
    }
    
    checkValidity(field) {
        if (!field.required && !field.value) return true;
        
        switch (field.type) {
            case 'email':
                return this.validateEmail(field.value);
            case 'number':
                return this.validateNumber(field);
            case 'date':
            case 'datetime-local':
                return this.validateDate(field.value);
            case 'checkbox':
                return field.checked;
            case 'select-one':
                return field.value !== '';
            default:
                return field.value.trim() !== '';
        }
    }
    
    validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
    
    validateNumber(field) {
        if (field.value === '') return false;
        if (field.min && parseFloat(field.value) < parseFloat(field.min)) return false;
        if (field.max && parseFloat(field.value) > parseFloat(field.max)) return false;
        return true;
    }
    
    validateDate(dateString) {
        if (!dateString) return false;
        const date = new Date(dateString);
        return !isNaN(date.getTime());
    }
}

// Example usage:
// const alertFormValidator = new FormValidator('newAlertForm');
// const ruleFormValidator = new FormValidator('newRuleForm');