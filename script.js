const form =  document.getElementById('myForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const phoneInput = document.getElementById('phone');
const passwordInput = document.getElementById('password');
const confirmPasswordInput = document.getElementById('confirmPassword');
const strengthBar = document.getElementById('strengthIndicator');


const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const phoneError = document.getElementById('phoneError');
const passwordError = document.getElementById('passwordError');
const confirmPasswordError = document.getElementById('confirmPasswordError');

function validateName() {
    if (nameInput.value.trim() === "") {
        nameError.textContent = "Name is required";
        return false;
    } 
    nameError.textContent = "";
    return true;
}

function validateEmail() {
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!pattern.test(emailInput.value.trim())){
        emailError.textContent = "Enter a valid email";
        return false;
    }
    emailError.textContent = "";
    return true;
}

function validatePhone(){
    const pattern = /^[0-9]{10}$/;
    if(!pattern.test(phoneInput.value.trim())) {
        phoneError.textContent = "Phone must be 10 digits";
        return false;
    }
    phoneError.textContent = "";
    return true;
}

function validatePassword(){
    const pwd = passwordInput.value;
    if(pwd.length < 6){
        passwordError.textContent = "Password must be al least 6 characters";
        return false;
    }
    passwordError.textContent = "";
    return true;
}

function validateConfirmPassword(){
    if(confirmPasswordInput.value !== passwordInput.value){
        confirmPasswordError.textContent = "Password do notmatch";
        return false;
    }
    confirmPasswordError.textContent = "";
    return true;
}

function checkPasswordStrength(){
    const pwd = passwordInput.value;
    let strength = 0;

    if(pwd.length >= 6) strength++;
    if(/[A-Z]/.test(pwd)) strength++;
     if(/[0-9]/.test(pwd)) strength++;
      if(/[^A-Za-z0-9]/.test(pwd)) strength++;

let width = "0%";
let color = "danger";

if (strength === 1) {
    width = "25%";
    color = "danger";
} else if(strength === 2) { 
     width = "50%";
    color = "warning";     
} else if(strength === 3) {
     width = "75%";
    color = "info";
} else if(strength >= 4) {
     width = "100%";
    color = "sucess";
}

  strengthBar.style.width = width;
  strengthBar.className = `progress-bar bg-${color}`;
}


nameInput.addEventListener("input", validateName);
emailInput.addEventListener("input", validateEmail);
phoneInput.addEventListener("input", validatePhone);
passwordInput.addEventListener("input", () => {
    validatePassword();
    checkPasswordStrength();

});
confirmPasswordInput.addEventListener("input",validateConfirmPassword);
form.addEventListener("submit", function(e) {
    e.preventDefault();

    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isPhoneValid = validatePhone();
     const isPasswordValid = validatePassword();
      const isConfirmValid = validateConfirmPassword();

      if (isNameValid && isEmailValid && isPhoneValid && isPasswordValid && isConfirmValid){
    alert("Form Submitted Successfully!");
    form.requestFullscreen();
    strengthBar.style.width = "0%";
}

});



