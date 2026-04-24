document.addEventListener("DOMContentLoaded", () => {
    const user = JSON.parse(localStorage.getItem("user_session"));

    if (!user || user.role !== "admin") {
        window.location.href = "login.html";
    }
});

let users = [];
let selectedUserId = null;

window.addEventListener("load", async () => {
    const search = document.getElementById("searchInput");

    await loadAccounts();

    search.addEventListener("input", (e) => {
        const val = e.target.value.toLowerCase().trim();

        const filtered = users.filter(u => {
            return (
                u.first_name?.toLowerCase().startsWith(val) ||
                u.last_name?.toLowerCase().startsWith(val) ||
                u.email?.toLowerCase().startsWith(val)
            );
        });

        render(filtered);
    });
});

async function loadAccounts() {
    try {
        const res = await fetch("accounts.php");

        const text = await res.text(); 
        console.log("ACCOUNTS RAW:", text);

        users = JSON.parse(text);

        render(users);

    } catch (err) {
        console.error("Load error:", err);
    }
}

function render(data) {
    const table = document.getElementById("accountsTable");
    table.innerHTML = "";

    data.forEach((u) => {
        table.innerHTML += `
            <tr>
                <td>${u.first_name ?? ""}</td>
                <td>${u.last_name ?? ""}</td>
                <td>${u.email ?? ""}</td>
                <td>*************************************</td>
                <td>
                    <button onclick="openModal(${u.id})" class="edit-btn">
                        Update
                    </button>
                </td>
            </tr>
        `;
    });
}

function openModal(id) {
    const user = users.find(u => Number(u.id) === Number(id));

    if (!user) {
        console.error("User not found:", id);
        return;
    }

    selectedUserId = user.id;

    document.getElementById("modalEmail").innerText = user.email;
    document.getElementById("passwordModal").style.display = "flex";

    document.getElementById("newPassword").value = "";
    clearModalError();
}

function closeModal() {
    document.getElementById("passwordModal").style.display = "none";
}

function isValidPassword(password) {
    return /^(?=.*[A-Z])(?=.*\d).{8,}$/.test(password);
}

function showModalError(msg) {
    const err = document.getElementById("modalError");
    err.innerText = msg;
}

function clearModalError() {
    document.getElementById("modalError").innerText = "";
}

async function updatePassword() {
    const password = document.getElementById("newPassword").value.trim();

    clearModalError();

    if (!password) {
        return showModalError("Password required");
    }

    if (!isValidPassword(password)) {
        return showModalError("8+ chars, 1 uppercase, 1 number");
    }

    try {
        const res = await fetch("update_password.php", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                id: selectedUserId,
                password: password
            })
        });

        const text = await res.text();
        console.log("UPDATE RAW:", text);

        let data;
        try {
            data = JSON.parse(text);
        } catch (e) {
            console.error("Invalid JSON:", text);
            showModalError("Server response error");
            return;
        }

        if (data.status === "success") {
            closeModal();
            await loadAccounts();
            showToast("Password updated successfully!");
        } else {
            showModalError(data.message || "Update failed");
        }

    } catch (err) {
        console.error(err);
        showModalError("Server error");
    }
}

function showToast(msg) {
    const t = document.createElement("div");

    t.innerText = msg;
    t.style.position = "fixed";
    t.style.bottom = "20px";
    t.style.right = "20px";
    t.style.padding = "12px 18px";
    t.style.borderRadius = "40px";
    t.style.background = "linear-gradient(90deg,#18ffff,#42a5f5)";
    t.style.color = "black";
    t.style.fontWeight = "600";
    t.style.boxShadow = "0 0 15px rgba(24,255,255,0.4)";
    t.style.zIndex = "9999";

    document.body.appendChild(t);

    setTimeout(() => t.remove(), 2500);
}

function toggleModalPassword() {
    const input = document.getElementById("newPassword");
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