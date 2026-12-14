
// Select the contact form
const contactForm = document.getElementById("contactForm");

// Add submit event
contactForm.addEventListener("submit", function(event) {

    // Prevent page refresh
    event.preventDefault();

    // Get form values
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    const formMessage = document.getElementById("formMessage");

    // Check empty fields
    if (name === "" || email === "" || message === "") {
        formMessage.style.color = "red";
        formMessage.textContent = "Please fill in all fields.";
        return;
    }

    // Validate email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        formMessage.style.color = "red";
        formMessage.textContent = "Please enter a valid email address.";
        return;
    }

    // Display success message using DOM manipulation
    formMessage.style.color = "green";
    formMessage.textContent =
        "Thank you, " + name + "! Your message has been received.";

    // Clear form
    contactForm.reset();

});

// Interactive welcome message
document.addEventListener("DOMContentLoaded", function() {
    console.log("Welcome to Food Fiesta Website!");
});
