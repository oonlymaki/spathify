window.addEventListener("load", () => {
    const session = JSON.parse(localStorage.getItem("user_session"));

    const userStatus = document.getElementById("user-status");

    const startBtn = document.getElementById("startBtn");
    const viewRecordsBtn = document.getElementById("viewRecordsBtn");
    const accountsBtn = document.getElementById("accountsBtn");
    const exitBtn = document.getElementById("exitBtn");

    if (!session) {
        window.location.href = "dashboard.html";
        return;
    }

    startBtn.style.display = "none";
    viewRecordsBtn.style.display = "none";
    accountsBtn.style.display = "none";

    const role = session.role;

    if (role === "guest") {
        userStatus.textContent = "Guest Mode";

        startBtn.style.display = "block";

        exitBtn.textContent = "Back to Dashboard";
        exitBtn.onclick = logout;
    }

    else if (role === "user") {
        userStatus.textContent = "User: " + session.email;

        startBtn.style.display = "block";
        viewRecordsBtn.style.display = "block";

        exitBtn.textContent = "Logout";
        exitBtn.onclick = logout;
    }

    else if (role === "admin") {
        userStatus.textContent = "Admin: " + session.email;

        accountsBtn.style.display = "block";

        exitBtn.textContent = "Logout";
        exitBtn.onclick = logout;
    }

    startBtn.onclick = () => window.location.href = "assessment.html";
    viewRecordsBtn.onclick = () => window.location.href = "records.html";
    accountsBtn.onclick = () => window.location.href = "accounts.html";
});

function logout() {
    localStorage.removeItem("user_session");
    window.location.href = "dashboard.html";
}

document.addEventListener("DOMContentLoaded", () => {
    const user = JSON.parse(localStorage.getItem("user_session"));

    if (!user) {
        window.location.href = "dashboard.html";
        return;
    }
    console.log("Logged in as:", user.email);
});