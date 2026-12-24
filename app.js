const loginForm = document.querySelector("#login-form");
const passwordInput = document.querySelector("#password");
const passwordToggle = document.querySelector("#password-toggle");
const formMessage = document.querySelector("#form-message");
const forgotLink = document.querySelector("#forgot-link");

passwordToggle.addEventListener("click", () => {
  const isPasswordVisible = passwordInput.type === "text";
  passwordInput.type = isPasswordVisible ? "password" : "text";
  passwordToggle.setAttribute("aria-label", isPasswordVisible ? "Show password" : "Hide password");
  passwordToggle.setAttribute("aria-pressed", String(!isPasswordVisible));
});

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formMessage.textContent = "Sign-in is not connected yet. Authentication will be available in a future update.";
});

forgotLink.addEventListener("click", (event) => {
  event.preventDefault();
  formMessage.textContent = "Password recovery will be available when authentication is set up.";
});

document.querySelector("#current-year").textContent = new Date().getFullYear();
