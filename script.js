let transactions = JSON.parse(localStorage.getItem("transactions") || "[]");

// Save to localStorage
function save() {
    localStorage.setItem("transactions", JSON.stringify(transactions));
}

// Calculate and update balance
function updateBalance() {
    let balance = 0;

    transactions.forEach(t => {
        if (t.type === "income") balance += t.amount;
        else balance -= t.amount;
    });

    document.getElementById("balance").textContent = "₹" + balance.toFixed(2);
}

// Refresh table
function loadTable() {
    const tbody = document.querySelector("#transactionTable tbody");
    tbody.innerHTML = "";

    transactions.forEach(t => {
        let row = `<tr>
            <td>${t.type}</td>
            <td>${t.amount}</td>
            <td>${t.category}</td>
            <td>${t.date}</td>
            <td>${t.time}</td>
            <td>${t.merchant}</td>
        </tr>`;
        tbody.innerHTML += row;
    });
}

// Add new transaction
function addTransaction() {
    let type = document.getElementById("type").value;
    let amount = parseFloat(document.getElementById("amount").value);
    let category = document.getElementById("category").value;
    let date = document.getElementById("date").value;
    let time = document.getElementById("time").value;
    let merchant = document.getElementById("merchant").value;

    // balance check for expenses
    let currentBalance = 0;
    transactions.forEach(t => {
        currentBalance += t.type === "income" ? t.amount : -t.amount;
    });

    if (type === "expense" && amount > currentBalance) {
        alert("Insufficient balance for this expense!");
        return;
    }

    if (!amount || !date || !time) {
        alert("Please fill required fields!");
        return;
    }

    transactions.push({
        type, amount, category, date, time, merchant
    });

    save();
    updateBalance();
    loadTable();

    alert("Transaction Added!");
}

// Monthly report generator
function generateReport() {
    const monthYear = document.getElementById("reportMonth").value; // yyyy-mm

    if (!monthYear) {
        alert("Please select a month!");
        return;
    }

    const [year, month] = monthYear.split("-").map(Number);

    let income = 0, expense = 0;

    let reportHTML = `<h3>Report for ${month}/${year}</h3>`;

    transactions.forEach(t => {
        const tDate = new Date(t.date);
        if (tDate.getMonth() + 1 === month && tDate.getFullYear() === year) {

            reportHTML += `
                <p>${t.type} - ₹${t.amount} (${t.category}) - ${t.date} ${t.time}</p>
            `;

            if (t.type === "income") income += t.amount;
            else expense += t.amount;
        }
    });

    reportHTML += `
        <p><b>Total Income:</b> ₹${income}</p>
        <p><b>Total Expense:</b> ₹${expense}</p>
        <p><b>Savings:</b> ₹${income - expense}</p>
    `;

    if (expense > income * 0.75) {
        reportHTML += `<p style="color:red;"><b>⚠ High Spending Alert:</b> You exceeded 75% of income!</p>`;
    }

    document.getElementById("monthlyReport").innerHTML = reportHTML;
}

// Initialize
updateBalance();
loadTable();
