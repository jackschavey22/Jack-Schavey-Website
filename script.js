
// Compound Growth Calculator

const form = document.getElementById("growth-form");
const result = document.getElementById("result");

// Format results as US currency

const currency = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD"
});

// Calculate compound investment growth

function calculateGrowth(event) {
    if (event) {
        event.preventDefault();
    }

    if (!form.checkValidity()) {
        return;
    }

    const principal = document.getElementById("principal").valueAsNumber;
    const rate = document.getElementById("rate").valueAsNumber / 100;
    const years = document.getElementById("years").valueAsNumber;

    const futureValue = principal * Math.pow(1 + rate, years);

    result.textContent = `Estimated Future Value: ${currency.format(futureValue)}`;
}

// Calculate when the user clicks the Calculate button

form.addEventListener("submit", calculateGrowth);

// Display the initial calculation when the website loads

calculateGrowth();

// Automatically update the copyright year

document.getElementById("year").textContent = new Date().getFullYear();
