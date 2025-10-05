document.getElementById('signup-form').addEventListener('submit', function(event) {
    event.preventDefault();

    let isvalid = true;

    const username = document.getElementById('username').value;
    const usernamePattern = /^[A-Za-z]{1,30}$/;
    const usernameError = document.getElementById('username-error');
   
    if (!usernamePattern.test(username)) {
        usernameError.textContent = "Firstname is not valid";
        isvalid = false;
    } else {
        usernameError.textContent = "";
    }

    const lastname = document.getElementById('lastname').value;
    const lastnamePattern = /^[a-zA-Z]+$/;
    const lastnameError = document.getElementById('lastname-error');
    if (!lastnamePattern.test(lastname)) {
        lastnameError.textContent = "Lastname is not valid";
        isvalid = false;
    } else {
        lastnameError.textContent = "";
    }

    const email = document.getElementById('email').value;
    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const emailError = document.getElementById('email-error');
    if (!emailPattern.test(email)) {
        emailError.textContent = "This is not an email";
        isvalid = false;
    } else {
        emailError.textContent = "";
    }

    const password = document.getElementById('password').value;
    const passwordPattern = /^[a-zA-Z0-9]{6,}$/;
    const passwordError = document.getElementById('password-error');
    if (password === "") {
        passwordError.textContent = "Password is required";
        isvalid = false;
    } else if (!passwordPattern.test(password)) {
        passwordError.textContent = "Pasword is too weak";
        isvalid = false;
    } else {
        passwordError.textContent = "";
    }

    const confirmPassword = document.getElementById('confirm-password').value;
    const confirmPasswordError = document.getElementById('confirm-password-error');
    if (confirmPassword === "") {
        confirmPasswordError.textContent = "Repeat password";
        isvalid = false;
    } else if (password !== confirmPassword) {
        confirmPasswordError.textContent = "Passwords do not match";
        isvalid = false;
    } else {
        confirmPasswordError.textContent = "";
    }


    if (isvalid) {
        alert("Successfully submitted");
        document.getElementById('signup-form').submit(); 
    }
});