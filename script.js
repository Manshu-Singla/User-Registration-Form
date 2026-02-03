document.addEventListener('DOMContentLoaded', function() {
    // Form elements
    const form = document.getElementById('registrationForm');
    const fullNameInput = document.getElementById('fullName');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const confirmPasswordInput = document.getElementById('confirmPassword');
    const phoneInput = document.getElementById('phone');
    const genderInputs = document.querySelectorAll('input[name="gender"]');
    const termsCheckbox = document.getElementById('terms');
    const submitBtn = document.getElementById('submitBtn');
    
    // Error message elements
    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const passwordError = document.getElementById('passwordError');
    const confirmPasswordError = document.getElementById('confirmPasswordError');
    const phoneError = document.getElementById('phoneError');
    const genderError = document.getElementById('genderError');
    const termsError = document.getElementById('termsError');
    
    // Password strength elements
    const passwordStrength = document.getElementById('passwordStrength');
    const reqLength = document.getElementById('req-length');
    const reqNumber = document.getElementById('req-number');
    const reqSpecial = document.getElementById('req-special');
    
    // Success modal elements
    const successModal = document.getElementById('successModal');
    const closeModalBtn = document.getElementById('closeModal');
    
    // Validation functions
    function validateFullName() {
        const name = fullNameInput.value.trim();
        if (name === '') {
            showError(fullNameInput, nameError, 'Full name is required');
            return false;
        } else if (name.length < 2) {
            showError(fullNameInput, nameError, 'Name must be at least 2 characters');
            return false;
        } else {
            showSuccess(fullNameInput, nameError);
            return true;
        }
    }
    
    function validateEmail() {
        const email = emailInput.value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (email === '') {
            showError(emailInput, emailError, 'Email is required');
            return false;
        } else if (!emailRegex.test(email)) {
            showError(emailInput, emailError, 'Please enter a valid email address');
            return false;
        } else {
            showSuccess(emailInput, emailError);
            return true;
        }
    }
    
    function validatePassword() {
        const password = passwordInput.value;
        let isValid = true;
        let strength = 0;
        
        // Check length
        if (password.length >= 8) {
            reqLength.classList.add('valid');
            strength += 33;
        } else {
            reqLength.classList.remove('valid');
            isValid = false;
        }
        
        // Check for number
        const hasNumber = /\d/.test(password);
        if (hasNumber) {
            reqNumber.classList.add('valid');
            strength += 33;
        } else {
            reqNumber.classList.remove('valid');
            isValid = false;
        }
        
        // Check for special character
        const hasSpecial = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password);
        if (hasSpecial) {
            reqSpecial.classList.add('valid');
            strength += 34;
        } else {
            reqSpecial.classList.remove('valid');
            isValid = false;
        }
        
        // Update strength meter
        updateStrengthMeter(strength);
        
        if (password === '') {
            showError(passwordInput, passwordError, 'Password is required');
            return false;
        } else if (!isValid) {
            showError(passwordInput, passwordError, 'Password does not meet requirements');
            return false;
        } else {
            showSuccess(passwordInput, passwordError);
            return true;
        }
    }
    
    function updateStrengthMeter(strength) {
        passwordStrength.style.width = `${strength}%`;
        
        if (strength < 33) {
            passwordStrength.style.backgroundColor = '#e74c3c';
        } else if (strength < 66) {
            passwordStrength.style.backgroundColor = '#f39c12';
        } else {
            passwordStrength.style.backgroundColor = '#2ecc71';
        }
    }
    
    function validateConfirmPassword() {
        const password = passwordInput.value;
        const confirmPassword = confirmPasswordInput.value;
        
        if (confirmPassword === '') {
            showError(confirmPasswordInput, confirmPasswordError, 'Please confirm your password');
            return false;
        } else if (password !== confirmPassword) {
            showError(confirmPasswordInput, confirmPasswordError, 'Passwords do not match');
            return false;
        } else {
            showSuccess(confirmPasswordInput, confirmPasswordError);
            return true;
        }
    }
    
    function validatePhone() {
        const phone = phoneInput.value.trim();
        const phoneRegex = /^\d{10}$/;
        
        if (phone === '') {
            showError(phoneInput, phoneError, 'Phone number is required');
            return false;
        } else if (!phoneRegex.test(phone)) {
            showError(phoneInput, phoneError, 'Phone number must be 10 digits');
            return false;
        } else {
            showSuccess(phoneInput, phoneError);
            return true;
        }
    }
    
    function validateGender() {
        let isChecked = false;
        genderInputs.forEach(input => {
            if (input.checked) isChecked = true;
        });
        
        if (!isChecked) {
            genderError.textContent = 'Please select a gender';
            genderError.style.display = 'block';
            return false;
        } else {
            genderError.textContent = '';
            genderError.style.display = 'none';
            return true;
        }
    }
    
    function validateTerms() {
        if (!termsCheckbox.checked) {
            termsError.textContent = 'You must agree to the terms and conditions';
            termsError.style.display = 'block';
            return false;
        } else {
            termsError.textContent = '';
            termsError.style.display = 'none';
            return true;
        }
    }
    
    function showError(input, errorElement, message) {
        input.classList.remove('success');
        input.classList.add('error');
        errorElement.innerHTML = `<i class="fas fa-exclamation-circle"></i> ${message}`;
        errorElement.style.display = 'flex';
    }
    
    function showSuccess(input, errorElement) {
        input.classList.remove('error');
        input.classList.add('success');
        errorElement.textContent = '';
        errorElement.style.display = 'none';
    }
    
    function validateForm() {
        const isNameValid = validateFullName();
        const isEmailValid = validateEmail();
        const isPasswordValid = validatePassword();
        const isConfirmPasswordValid = validateConfirmPassword();
        const isPhoneValid = validatePhone();
        const isGenderValid = validateGender();
        const isTermsValid = validateTerms();
        
        return isNameValid && isEmailValid && isPasswordValid && 
               isConfirmPasswordValid && isPhoneValid && isGenderValid && isTermsValid;
    }
    
    // Event listeners for real-time validation
    fullNameInput.addEventListener('blur', validateFullName);
    fullNameInput.addEventListener('input', function() {
        if (fullNameInput.classList.contains('error')) validateFullName();
    });
    
    emailInput.addEventListener('blur', validateEmail);
    emailInput.addEventListener('input', function() {
        if (emailInput.classList.contains('error')) validateEmail();
    });
    
    passwordInput.addEventListener('blur', validatePassword);
    passwordInput.addEventListener('input', function() {
        validatePassword();
        // Also validate confirm password if it has value
        if (confirmPasswordInput.value !== '') validateConfirmPassword();
    });
    
    confirmPasswordInput.addEventListener('blur', validateConfirmPassword);
    confirmPasswordInput.addEventListener('input', function() {
        if (confirmPasswordInput.classList.contains('error')) validateConfirmPassword();
    });
    
    phoneInput.addEventListener('blur', validatePhone);
    phoneInput.addEventListener('input', function() {
        if (phoneInput.classList.contains('error')) validatePhone();
    });
    
    genderInputs.forEach(input => {
        input.addEventListener('change', validateGender);
    });
    
    termsCheckbox.addEventListener('change', validateTerms);
    
    // Form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (validateForm()) {
            // Disable submit button to prevent multiple submissions
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
            
            // Simulate API call/processing delay
            setTimeout(() => {
                // Show success modal
                successModal.style.display = 'flex';
                
                // Reset form after successful submission
                form.reset();
                passwordStrength.style.width = '0';
                [reqLength, reqNumber, reqSpecial].forEach(el => el.classList.remove('valid'));
                
                // Re-enable submit button
                submitBtn.disabled = false;
                submitBtn.innerHTML = '<i class="fas fa-user-check"></i> Create Account';
            }, 1500);
        }
    });
    
    // Close modal button
    closeModalBtn.addEventListener('click', function() {
        successModal.style.display = 'none';
    });
    
    // Close modal when clicking outside of it
    window.addEventListener('click', function(e) {
        if (e.target === successModal) {
            successModal.style.display = 'none';
        }
    });
});