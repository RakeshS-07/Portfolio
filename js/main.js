// 1. Show the current year in the footer
document.getElementById("year").textContent = new Date().getFullYear();

// 2. Mobile menu: open and close the nav links
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", function () {
  const isOpen = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", isOpen);
});

// 3. Contact form validation (runs only on the contact page)
const form = document.getElementById("contactForm");

if (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault(); // stop the browser from reloading the page

    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const message = document.getElementById("message");
    let allValid = true;

    allValid = check(name, "nameError", name.value.trim().length >= 2, "Enter your name (at least 2 letters).") && allValid;
    allValid = check(email, "emailError", /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()), "Enter a valid email, like name@example.com.") && allValid;
    allValid = check(message, "messageError", message.value.trim().length >= 10, "Write a message of at least 10 characters.") && allValid;

    const status = document.getElementById("formStatus");
    if (allValid) {
      status.textContent = "Thank you! Your message is ready to send.";
      form.reset();
    } else {
      status.textContent = "";
    }
  });
}

// Helper: shows or clears the error text for one field, returns true when valid
function check(field, errorId, isValid, errorText) {
  document.getElementById(errorId).textContent = isValid ? "" : errorText;
  field.classList.toggle("invalid", !isValid);
  return isValid;
}
