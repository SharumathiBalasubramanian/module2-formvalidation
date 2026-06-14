document.addEventListener("DOMContentLoaded", () => {
    // Password Show / Hide btn
    
    const toggleButtons = document.querySelectorAll(".password-toggle");

    toggleButtons.forEach(btn => {
        btn.addEventListener("click", function (e) {
            e.preventDefault();

            const input = this.previousElementSibling;

            if (input.type === "password") {
                input.type = "text";
                this.textContent = "Hide";
            } else {
                input.type = "password";
                this.textContent = "Show";
            }
        });
    });

    // Validation Patterns
    const patterns = {
        //for  Full Name
        name: /^[a-zA-Z.\s]{3,}$/,

        // for Email
        email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,

        // for Phone Number
        phone: /^\d{10}$/,

        // for City
        city: /^[a-zA-Z\s]+$/,

        // for Password
        password: /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@#$%^&*!]{8,}$/
    };
    // Single Field Validation
    function validateInput(field, regex, errorElement) {
        if (regex.test(field.value.trim())) {
            field.classList.remove("error");
            field.classList.add("success");

            if (errorElement) {
                errorElement.style.display = "none";
            }

            return true;
        } else {
            field.classList.remove("success");
            field.classList.add("error");

            if (errorElement) {
                errorElement.style.display = "block";
            }

            return false;
        }
    }
    // Signup Form
    const signupForm = document.getElementById("signupForm");

    if (signupForm) {

        // Real-Time Validation
        signupForm.addEventListener("input", (e) => {

            const field = e.target;
            const errorElement = document.getElementById(field.id + "Error");

            if (patterns[field.id] && errorElement) {
                validateInput(field, patterns[field.id], errorElement);
            }

            // Confirm Password Validation
            if (
                field.id === "password" ||
                field.id === "confirmPassword"
            ) {
                const password =
                    document.getElementById("password").value;

                const confirmPassword =
                    document.getElementById("confirmPassword");

                const confirmPasswordError =
                    document.getElementById("confirmPasswordError");

                if (confirmPassword.value.length > 0) {

                    if (password === confirmPassword.value) {
                        confirmPassword.classList.remove("error");
                        confirmPassword.classList.add("success");

                        if (confirmPasswordError) {
                            confirmPasswordError.style.display = "none";
                        }

                    } else {

                        confirmPassword.classList.remove("success");
                        confirmPassword.classList.add("error");

                        if (confirmPasswordError) {
                            confirmPasswordError.style.display = "block";
                        }
                    }
                }
            }
        });

        // Signup Submit
        signupForm.addEventListener("submit", (e) => {

            e.preventDefault();

            const name =
                document.getElementById("name").value.trim();

            const email =
                document.getElementById("email").value.trim();

            const phone =
                document.getElementById("phone").value.trim();

            const city =
                document.getElementById("city").value.trim();

            const password =
                document.getElementById("password").value;

            const confirmPassword =
                document.getElementById("confirmPassword").value;

            const isValid =
                patterns.name.test(name) &&
                patterns.email.test(email) &&
                patterns.phone.test(phone) &&
                patterns.city.test(city) &&
                patterns.password.test(password) &&
                password === confirmPassword;

            if (isValid) {

                let users =
                    JSON.parse(localStorage.getItem("users")) || [];

                const emailExists = users.some(
                    user => user.email === email
                );

                if (emailExists) {
                    alert("Email already registered! Please Sign In.");
                    return;
                }

                users.push({
                    name,
                    email,
                    phone,
                    city,
                    password
                });

                localStorage.setItem(
                    "users",
                    JSON.stringify(users)
                );

                alert("Signup Successful!");

                window.location.href = "index.html";

            } else {

                signupForm
                    .querySelectorAll("input")
                    .forEach(input => {
                        input.dispatchEvent(
                            new Event("input", {
                                bubbles: true
                            })
                        );
                    });

                alert("Please correct the errors in the form.");
            }
        });
    }
// Sign In Form

    const signinForm = document.getElementById("signinForm");

    if (signinForm) {

        signinForm.addEventListener("submit", (e) => {

            e.preventDefault();

            const email =
                document.getElementById("email").value.trim();

            const password =
                document.getElementById("password").value;

            const errorMsg =
                document.getElementById("loginError");

            if (!patterns.email.test(email)) {

                errorMsg.textContent =
                    "Please enter a valid email address.";

                errorMsg.style.display = "block";

                return;
            }

            const users =
                JSON.parse(localStorage.getItem("users")) || [];

            const validUser = users.find(
                user =>
                    user.email === email &&
                    user.password === password
            );

            if (validUser) {

                errorMsg.style.display = "none";

                alert(
                    `Login Successful! Welcome, ${validUser.name}`
                );

                window.location.href = "travel.html";

            } else {

                errorMsg.textContent =
                    "Invalid email or password. Please try again.";

                errorMsg.style.display = "block";
            }
        });
    }

});