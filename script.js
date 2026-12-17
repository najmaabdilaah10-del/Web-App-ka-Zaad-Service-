// Get balance from Local Storage
let balance = Number(localStorage.getItem("balance")) || 100;

document.getElementById("balance").innerText =
    "$" + balance.toFixed(2);

// Check Balance
function checkBalance() {
    document.getElementById("message").innerText =
        "Your balance is $" + balance.toFixed(2);
}

// Send Money
function sendMoney() {
    let number = prompt("Enter phone number:");

    if (number === null || number === "") {
        alert("Please enter phone number");
        return;
    }

    let amount = Number(prompt("Enter amount to send:"));

    if (amount <= 0 || isNaN(amount)) {
        alert("Invalid amount");
    }
    else if (amount > balance) {
        alert("Insufficient balance");
    }
    else {
        balance = balance - amount;

        localStorage.setItem("balance", balance);

        document.getElementById("balance").innerText =
            "$" + balance.toFixed(2);

        document.getElementById("message").innerText =
            "Money sent successfully to " + number;
    }
}

// Other Options
function otherOptions() {
    alert("1. Buy Airtime\n2. Pay Bill\n3. Change PIN");
}
