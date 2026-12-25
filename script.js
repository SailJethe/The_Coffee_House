// Café Enquiry Form Validation

const form = document.getElementById("enquiryForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    // Get Form Values
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();

    let message = document.getElementById("message");

    // Check Empty Fields
    if (name === "" || email === "" || phone === "") {

        message.innerText = "Please fill all fields!";
        message.style.color = "red";
        return;
    }

    // Email Validation
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        message.innerText = "Please enter a valid email!";
        message.style.color = "red";
        return;
    }

    // Mobile Number Validation
    let phonePattern = /^[6-9]\d{9}$/;

    if (!phonePattern.test(phone)) {

        message.innerText = "Enter a valid 10 digit mobile number!";
        message.style.color = "red";
        return;
    }

    // Success Message
    message.innerText =
        "Thank you " + name + "! Your enquiry is successful.";

    message.style.color = "green";

    // Clear Form
    form.reset();

});

// Table Booking Validation

const bookingForm = document.getElementById("bookingForm");

bookingForm.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("customerName").value.trim();
    let phone = document.getElementById("customerPhone").value.trim();
    let date = document.getElementById("bookingDate").value;
    let time = document.getElementById("bookingTime").value;
    let guests = document.getElementById("guests").value;

    let message = document.getElementById("bookingMessage");

    if (!/^[6-9]\d{9}$/.test(phone)) {
        message.innerText = "Enter a valid 10-digit mobile number!";
        message.style.color = "red";
        return;
    }

    let selectedDate = new Date(date + "T00:00:00");
    let today = new Date();
    today.setHours(0, 0, 0, 0);

    if (selectedDate < today) {
        message.innerText = "Please select today or a future date!";
        message.style.color = "red";
        return;
    }

    message.innerText =
        "Thank you " + name + "! Your demo booking request is ready.";

    message.style.color = "green";

    bookingForm.reset();

});
// Mobile Navigation Menu

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", function() {

    mainNav.classList.toggle("active");

    const isOpen = mainNav.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.innerText = isOpen ? "✕" : "☰";

});

// Close menu after clicking a link

document.querySelectorAll("#mainNav a").forEach(function(link) {

    link.addEventListener("click", function() {
        mainNav.classList.remove("active");
        menuToggle.innerText = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
    });

});
const revealElements = document.querySelectorAll(
    ".about, .menu, .reviews"
);

function revealOnScroll() {
    revealElements.forEach(function(element) {
        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;

        if (elementTop < windowHeight - 100) {
            element.classList.add("reveal", "active");
        }
    });
}

window.addEventListener("load", function() {
    setTimeout(function() {
        document.getElementById("loader").style.display = "none";
    }, 2000);
});