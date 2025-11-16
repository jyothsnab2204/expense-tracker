const BASE_URL = "http://127.0.0.1:5000";

// ---------------------------
// LOGIN
// ---------------------------
async function login() {
    let username = document.getElementById("login-username").value;
    let password = document.getElementById("login-password").value;

    let res = await fetch(`${BASE_URL}/auth/login`, {
        method: "POST",
        credentials: "include",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({username, password})
    });

    let data = await res.json();

    if (res.ok) {
        alert("Login Successful!");
        window.location = "home.html";
    } else {
        alert(data.error);
    }
}

// ---------------------------
// SIGNUP
// ---------------------------
async function signup() {
    let username = document.getElementById("signup-username").value;
    let email = document.getElementById("signup-email").value;
    let password = document.getElementById("signup-password").value;

    let res = await fetch(`${BASE_URL}/auth/signup`, {
        method: "POST",
        credentials: "include",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({username, email, password})
    });

    let data = await res.json();

    if (res.ok) {
        alert("Signup Successful! Now login.");
        window.location = "login.html";
    } else {
        alert(data.error);
    }
}

// ---------------------------
// FORGOT PASSWORD (UI only)
// ---------------------------
function forgotPassword() {
    let email = document.getElementById("forgot-email").value;

    if (!email) {
        alert("Enter your email!");
        return;
    }

    alert("Password reset link sent to: " + email + " (demo)");
}

// ---------------------------
// LOGOUT
// ---------------------------
async function logout() {
    await fetch(`${BASE_URL}/auth/logout`, {
        method: "POST",
        credentials: "include"
    });

    alert("Logged out!");
    window.location = "login.html";
}

// ---------------------------
// ADD EXPENSE
// ---------------------------
async function addExpense() {
    let amount = document.getElementById("amount").value;
    let category = document.getElementById("category").value;
    let note = document.getElementById("note").value;

    let res = await fetch(`${BASE_URL}/expenses/add`, {
        method: "POST",
        credentials: "include",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({amount, category, note})
    });

    let data = await res.json();

    if (res.ok) {
        alert("Expense Added!");
        window.location = "home.html";
    } else {
        alert(data.error);
    }
}

// ---------------------------
// LOAD CURRENT MONTH SUMMARY
// ---------------------------
async function loadMonthSummary() {
    let res = await fetch(`${BASE_URL}/expenses/month`, {
        credentials: "include"
    });

    let data = await res.json();

    if (!res.ok) {
        document.getElementById("month-total").innerHTML = "Please login.";
        return;
    }

    let total = 0;
    data.forEach(e => total += e.amount);

    document.getElementById("month-total").innerHTML = 
        `<h3>Total Spent This Month: ₹${total}</h3>`;
}

// ---------------------------
// LOAD HISTORY
// ---------------------------
async function loadHistory() {
    let res = await fetch(`${BASE_URL}/expenses/month`, {
        credentials: "include"
    });

    let data = await res.json();

    let container = document.getElementById("history-container");

    if (!res.ok) {
        container.innerHTML = "Please login.";
        return;
    }

    container.innerHTML = "";

    data.forEach(item => {
        container.innerHTML += `
            <div class="box">
                <b>₹${item.amount}</b> - ${item.category} <br>
                ${item.note} <br>
                <small>${item.date}</small>
            </div>
        `;
    });
}

// ---------------------------
// LOAD CHARTS
// ---------------------------
async function loadCharts() {
    let res = await fetch(`${BASE_URL}/expenses/month`, {
        credentials: "include"
    });
    let data = await res.json();

    let categories = {};
    data.forEach(e => {
        categories[e.category] = (categories[e.category] || 0) + e.amount;
    });

    new Chart(document.getElementById("categoryChart"), {
        type: "pie",
        data: {
            labels: Object.keys(categories),
            datasets: [{
                data: Object.values(categories),
                backgroundColor: [
                    "#4a67ff", "#ff6384", "#36a2eb", "#ff9f40",
                    "#4bc0c0", "#9966ff", "#ffcd56", "#8bc34a"
                ]
            }]
        }
    });
}

// AUTO LOAD FUNCTIONS
if (window.location.href.includes("home.html")) loadMonthSummary();
if (window.location.href.includes("history.html")) loadHistory();
if (window.location.href.includes("charts.html")) loadCharts();
