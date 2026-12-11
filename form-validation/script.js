const form = document.querySelector(".form");
const login = document.getElementById("login");
const email = document.getElementById("email");
const inputs = form.querySelectorAll("input");

function validateLogin() {
  if (login.validity.valueMissing) {
    login.setCustomValidity("You have to type the login jack!");
  } else if (login.validity.tooShort) {
    login.setCustomValidity("Login must have at least 8 characters!");
  } else {
    login.setCustomValidity("");
  }
}

function validateEmail() {
  if (email.validity.typeMismatch) {
    email.setCustomValidity("I am expecting an email address!");
  } else {
    email.setCustomValidity("");
  }
}

// Create an error message element for each input
inputs.forEach((input) => {
  const error = document.createElement("span");

  error.id = `${input.id}-error`;
  error.style.color = "red";
  error.style.fontSize = "12px";
  error.style.display = "block";

  input.insertAdjacentElement("afterend", error);
  input.setAttribute("aria-describedby", error.id);
});

function validateForm() {
  validateLogin();
  validateEmail();

  inputs.forEach((input) => {
    const error = document.getElementById(`${input.id}-error`);
    error.textContent = input.validationMessage;
  });

  return form.checkValidity();
}

form.addEventListener("input", (e) => {
  e.target.setCustomValidity("");

  const error = document.getElementById(`${e.target.id}-error`);
  error.textContent = "";
});

form.addEventListener("submit", (e) => {
  e.preventDefault();

  if (validateForm()) {
    console.log("Success");
  }
});
