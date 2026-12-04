// 1. Mobile Navigation Menu

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {
navLinks.classList.toggle("active");

```
if (navLinks.classList.contains("active")) {
    menuBtn.textContent = "✕";
} else {
    menuBtn.textContent = "☰";
}
```

});

// 2. Close Menu After Clicking a Navigation Link

const navigationLinks = document.querySelectorAll(".nav-links a");

navigationLinks.forEach(function (link) {
link.addEventListener("click", function () {
navLinks.classList.remove("active");
menuBtn.textContent = "☰";
});
});

// 3. Contact Form Validation

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function (event) {

```
event.preventDefault();

const name = document.getElementById("name").value.trim();
const email = document.getElementById("email").value.trim();
const message = document.getElementById("message").value.trim();

if (name === "" || email === "" || message === "") {

    formMessage.textContent = "Please fill in all the fields.";
    formMessage.style.color = "#ff6b6b";

    return;
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if (!emailPattern.test(email)) {

    formMessage.textContent = "Please enter a valid email address.";
    formMessage.style.color = "#ff6b6b";

    return;
}

formMessage.textContent =
    "Thank you, " + name + "! Your form has been submitted successfully.";

formMessage.style.color = "#4ade80";

contactForm.reset();
```

});

// 4. Automatic Copyright Year

const footer = document.querySelector("footer");

if (footer) {
footer.innerHTML = `         <p>© ${new Date().getFullYear()} Sandiyakshini Appu. All Rights Reserved.</p>         <p>Designed with HTML, CSS and JavaScript.</p>     `;
}
