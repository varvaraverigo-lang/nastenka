const formatRubles = (value) =>
  `${Number(value).toLocaleString("ru-RU")}\u00A0₽`;

const amountInput = document.querySelector("#amount");
const donorsInput = document.querySelector("#donors");
const amountOutput = document.querySelector("[data-amount-output]");
const donorsOutput = document.querySelector("[data-donors-output]");
const totalOutput = document.querySelector("[data-total-output]");
const yearOutput = document.querySelector("[data-year-output]");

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
  yearOutput.textContent = `За год регулярная помощь составит ${formatRubles(monthlyTotal * 12)}`;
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

amountInput.addEventListener("input", updateCalculator);
donorsInput.addEventListener("input", updateCalculator);
updateCalculator();
