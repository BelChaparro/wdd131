// Get form and message element:
const contactForm = document.querySelector(".contact-form");
const submissionMsg = document.querySelector(".form-msg");

// Add eventListener to submit input:
contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    submissionMsg.innerHTML = `
        <img class="assess-svg" src="images/square-check.svg" alt="Square Check Icon" width="30" height="30">
        <p>Your request has been sent successfully. We'll be contacting you sortly. Thank you for caring one paw at a time!</p>
    `;
});