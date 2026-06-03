// @ts-nocheck

let balance = 0;
let transactions = [];

function showError(msg) {
  document.getElementById("errorMsg").textContent = msg;
  setTimeout(function () {
    document.getElementById("errorMsg").textContent = "";
  }, 3000);
}

function updateBalance() {
  document.getElementById("balance").textContent = "$" + balance.toFixed(2);
}

function updateHistory() {
  const list = document.getElementById("transactionList");

  if (transactions.length === 0) {
    list.innerHTML = '<li class="empty-state">No transactions yet.</li>';
    return;
  }

  list.innerHTML = "";

  for (let i = transactions.length - 1; i >= 0; i--) {
    const tx = transactions[i];
    const sign = tx.type === "deposit" ? "+" : "-";
    const label = tx.desc || (tx.type === "deposit" ? "Deposit" : "Withdrawal");

    const li = document.createElement("li");
    li.className = "transaction-item " + tx.type;
    li.innerHTML =
      '<div class="tx-info">' +
      '<div class="tx-desc">' +
      label +
      "</div>" +
      '<div class="tx-date">' +
      tx.date +
      "</div>" +
      "</div>" +
      '<span class="tx-amount ' +
      tx.type +
      '">' +
      sign +
      "$" +
      tx.amount.toFixed(2) +
      "</span>";

    list.appendChild(li);
  }
}

function deposit() {
  const amount = parseFloat(document.getElementById("amount").value);
  const desc = document.getElementById("description").value.trim();

  if (isNaN(amount) || amount <= 0) {
    showError("Enter a valid amount greater than $0.");
    return;
  }

  balance = balance + amount;
  transactions.push({
    type: "deposit",
    amount: amount,
    desc: desc,
    date: new Date().toLocaleString(),
  });

  document.getElementById("amount").value = "";
  document.getElementById("description").value = "";

  updateBalance();
  updateHistory();
}

function withdraw() {
  const amount = parseFloat(document.getElementById("amount").value);
  const desc = document.getElementById("description").value.trim();

  if (isNaN(amount) || amount <= 0) {
    showError("Enter a valid amount greater than $0.");
    return;
  }

  if (amount > balance) {
    showError("Insufficient funds.");
    return;
  }

  balance = balance - amount;
  transactions.push({
    type: "withdraw",
    amount: amount,
    desc: desc,
    date: new Date().toLocaleString(),
  });

  document.getElementById("amount").value = "";
  document.getElementById("description").value = "";

  updateBalance();
  updateHistory();
}

updateBalance();
