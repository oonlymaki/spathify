const registerForm = document.getElementById("registerForm");

const firstNameInput = document.getElementById("firstname");
const lastNameInput = document.getElementById("lastname");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");

const firstNameError = document.getElementById("firstNameError");
const lastNameError = document.getElementById("lastNameError");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");

// ===== CLEAR =====
function clearErrors() {
    [firstNameInput, lastNameInput, emailInput, passwordInput]
        .forEach(i => i.classList.remove("error-input"));

    [firstNameError, lastNameError, emailError, passwordError]
        .forEach(e => {
            e.textContent = "";
            e.classList.remove("show");
        });
}

// ===== ERROR =====
function setError(input, box, message) {
    input.classList.add("error-input");
    box.textContent = message;
    box.classList.add("show");
}

// ===== VALIDATION =====
function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidPassword(password) {
    return /^(?=.*[A-Z])(?=.*\d).{8,}$/.test(password);
}

// ===== REGISTER =====
registerForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    clearErrors();

    const first_name = firstNameInput.value.trim();
    const last_name = lastNameInput.value.trim();
    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();

    let hasError = false;

    if (!first_name) {
        setError(firstNameInput, firstNameError, "First name required");
        hasError = true;
    }

    if (!last_name) {
        setError(lastNameInput, lastNameError, "Last name required");
        hasError = true;
    }

    if (!email) {
        setError(emailInput, emailError, "Email required");
        hasError = true;
    } else if (!isValidEmail(email)) {
        setError(emailInput, emailError, "Invalid email format: sample@gmail.com");
        hasError = true;
    }

    if (!password) {
        setError(passwordInput, passwordError, "Password required");
        hasError = true;
    } else if (!isValidPassword(password)) {
        setError(passwordInput, passwordError, "Invalid password format: min 8 chars, 1 uppercase, 1 number required.");
        hasError = true;
    }

    if (hasError) return;

    try {
        const res = await fetch("register.php", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                first_name,
                last_name,
                email,
                password
            })
        });

        const data = await res.json();

        if (data.status === "success") {
    const box = document.getElementById("registerSuccess");
    box.style.display = "block";

    setTimeout(() => {
        window.location.href = "login.html";
    }, 2000);
}

    } catch (err) {
        alert("Server error, try again later");
    }
});

function togglePassword() {
    const input = document.getElementById("password");
    const icon = document.querySelector(".toggle-password i");

    if (input.type === "password") {
        input.type = "text";
        icon.classList.replace("fa-eye", "fa-eye-slash");
    } else {
        input.type = "password";
        icon.classList.replace("fa-eye-slash", "fa-eye");
    }
}