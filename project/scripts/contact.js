// Get form and message element:
const contactForm = document.querySelector(".contact-form");
const submissionMsg = document.querySelector(".form-msg");

// Add eventListener to submit input:
contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    submissionMsg.textContent = "Your request has been sent successfully. We'll be contacting you sortly. Thank you for caring one paw at a time!";
});