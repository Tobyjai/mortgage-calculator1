const form = document.getElementById("calc-form");
const errorEl = document.getElementById("error");
const resultsEl = document.getElementById("results");

function formatCurrency(value) {
  return new Intl.NumberFormat("zh-TW", {
    style: "currency",
    currency: "TWD",
    maximumFractionDigits: 0,
  }).format(value);
}

function calculateMortgage(principal, annualRate, years) {
  const monthlyRate = annualRate / 100 / 12;
  const numPayments = years * 12;

  if (monthlyRate === 0) {
    return principal / numPayments;
  }

  const factor = Math.pow(1 + monthlyRate, numPayments);
  return (principal * monthlyRate * factor) / (factor - 1);
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  errorEl.classList.remove("visible");
  resultsEl.classList.remove("visible");

  const homePrice = parseFloat(document.getElementById("home-price").value);
  const downPayment = parseFloat(document.getElementById("down-payment").value);
  const interestRate = parseFloat(document.getElementById("interest-rate").value);
  const loanTerm = parseInt(document.getElementById("loan-term").value, 10);

  if (downPayment >= homePrice) {
    errorEl.textContent = "頭期款必須低於房屋總價。";
    errorEl.classList.add("visible");
    return;
  }

  const loanAmount = homePrice - downPayment;
  const monthlyPayment = calculateMortgage(loanAmount, interestRate, loanTerm);
  const totalCost = monthlyPayment * loanTerm * 12;
  const totalInterest = totalCost - loanAmount;

  document.getElementById("monthly-payment").textContent = formatCurrency(monthlyPayment);
  document.getElementById("loan-amount").textContent = formatCurrency(loanAmount);
  document.getElementById("total-interest").textContent = formatCurrency(totalInterest);
  document.getElementById("total-cost").textContent = formatCurrency(totalCost);

  resultsEl.classList.add("visible");
});

form.dispatchEvent(new Event("submit"));
