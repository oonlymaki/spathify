document.addEventListener("DOMContentLoaded", () => {
    const user = JSON.parse(localStorage.getItem("user_session"));

    if (user) {
        window.location.href = "menu.html";
    }
});
const loginForm = document.getElementById("loginForm");

const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");

const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");

// ===== CLEAR =====
function clearErrors() {
    [emailInput, passwordInput].forEach(i => i.classList.remove("error-input"));

    [emailError, passwordError].forEach(e => {
        e.textContent = "";
        e.classList.remove("show");
    });
}

// ===== SET ERROR =====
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

// ===== LOGIN =====
loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    clearErrors();

    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();

    let hasError = false;

    // ===== EMPTY CHECK (LIKE REGISTER STYLE) =====
    if (!email && !password) {
        setError(emailInput, emailError, "Email is required");
        setError(passwordInput, passwordError, "Password is required");
        return;
    }

    if (!email) {
        setError(emailInput, emailError, "Email is required");
        hasError = true;
    } else if (!isValidEmail(email)) {
        setError(emailInput, emailError, "Invalid email format: @gmail.com required.");
        hasError = true;
    }

    if (!password) {
        setError(passwordInput, passwordError, "Password is required");
        hasError = true;
    } else if (!isValidPassword(password)) {
        setError(passwordInput, passwordError, "Invalid password format: min 8 chars, 1 uppercase, 1 number required.");
        hasError = true;
    }

    if (hasError) return;

    // ===== REQUEST =====
    try {
        const res = await fetch("login.php", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password })
        });

        const data = await res.json();

        if (data.status === "success") {
            localStorage.setItem("user_session", JSON.stringify(data.user));
            window.location.href = "menu.html";
        } else {
            // REGISTER STYLE: BOTH FIELDS RED
            setError(emailInput, emailError, data.message);
            setError(passwordInput, passwordError, data.message);
        }

    } catch (err) {
        setError(emailInput, emailError, "Server error");
        setError(passwordInput, passwordError, "Server error");
    }
});

function guestLogin() {
    localStorage.setItem("user_session", JSON.stringify({
        role: "guest"
    }));
    window.location.href = "menu.html";
}

function togglePassword() {
    const input = document.getElementById("password");
    const icon = document.querySelector(".toggle-password i");

    if (input.type === "password") {
        input.type = "text";
        icon.classList.remove("fa-eye");
        icon.classList.add("fa-eye-slash");
    } else {
        input.type = "password";
        icon.classList.remove("fa-eye-slash");
        icon.classList.add("fa-eye");
    }
}