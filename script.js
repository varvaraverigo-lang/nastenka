const formatRubles = (value) =>
  `${Number(value).toLocaleString("ru-RU")}\u00A0₽`;

const formatHours = (value) => {
  const hours = value / 500;
  const rounded = Number.isInteger(hours) ? hours : Number(hours.toFixed(1));
  const integerPart = Math.floor(Math.abs(rounded));
  const lastTwo = integerPart % 100;
  const lastOne = integerPart % 10;
  let word = "часов";

  if (!Number.isInteger(rounded)) {
    word = "часа";
  } else if (lastOne === 1 && lastTwo !== 11) {
    word = "час";
  } else if (lastOne >= 2 && lastOne <= 4 && (lastTwo < 12 || lastTwo > 14)) {
    word = "часа";
  }

  return `${rounded.toLocaleString("ru-RU")}\u00A0${word}`;
};

const amountInput = document.querySelector("#amount");
const donorsInput = document.querySelector("#donors");
const amountOutput = document.querySelector("[data-amount-output]");
const donorsOutput = document.querySelector("[data-donors-output]");
const totalOutput = document.querySelector("[data-total-output]");
const yearOutput = document.querySelector("[data-year-output]");
const dialysisHoursOutput = document.querySelector("[data-dialysis-hours]");

const updateRangeProgress = (input) => {
  const min = Number(input.min);
  const max = Number(input.max);
  const value = Number(input.value);
  const progress = ((value - min) / (max - min)) * 100;
  input.style.setProperty("--progress", `${progress}%`);
};

const updateCalculator = () => {
  const amount = Number(amountInput.value);
  const donors = Number(donorsInput.value);
  const monthlyTotal = amount * donors;

  updateRangeProgress(amountInput);
  updateRangeProgress(donorsInput);
  amountOutput.textContent = formatRubles(amount);
  donorsOutput.textContent = donors;
  totalOutput.textContent = formatRubles(monthlyTotal);
  yearOutput.textContent = `За\u00A0год регулярная помощь составит ${formatRubles(monthlyTotal * 12)}`;
  dialysisHoursOutput.textContent = formatHours(monthlyTotal);
};

document.querySelectorAll(".flip-card").forEach((card) => {
  card.addEventListener("click", () => {
    const isFlipped = card.classList.toggle("is-flipped");
    card.setAttribute("aria-pressed", String(isFlipped));
  });
});

const donationButtons = document.querySelectorAll("[data-donation-amount]");
const customDonation = document.querySelector("[data-custom-donation]");
const donationSubmit = document.querySelector("[data-donation-submit]");
const donationForm = document.querySelector(".donation-form");

const updateDonationSubmit = (amount) => {
  donationSubmit.textContent = `Пожертвовать ${formatRubles(amount)}`;
};

donationButtons.forEach((button) => {
  button.addEventListener("click", () => {
    donationButtons.forEach((item) => item.classList.remove("is-active"));
    button.classList.add("is-active");
    updateDonationSubmit(button.dataset.donationAmount);
  });
});

customDonation.addEventListener("input", () => {
  donationButtons.forEach((item) => item.classList.remove("is-active"));
  updateDonationSubmit(customDonation.value || 0);
});

donationForm.addEventListener("submit", (event) => {
  event.preventDefault();
});

[amountInput, donorsInput].forEach((input) => {
  input.addEventListener("input", updateCalculator);
  input.addEventListener("change", updateCalculator);
});
updateCalculator();
