const toggleEl = document.querySelector("#pricing-option");
const monthlyEl = document.querySelectorAll(".monthly");
const annuallyEl = document.querySelectorAll(".annually");

// Setting toggler always to be unchecked on refresh of the page
toggleEl.checked = false;

toggleEl?.addEventListener("click", () => {
  // Poka yoke for missing elements
  if (monthlyEl?.length === 0 || annuallyEl?.length === 0) {
    toggleEl.checked = false;
    return;
  }

  // toggle function
  for (const monthText of monthlyEl) {
    monthText.classList.toggle("monthly-hidden");
  }

  for (const annuallText of annuallyEl) {
    annuallText.classList.toggle("annually-show");
  }
});
