// Get stored value for the numReviews-ls key in localStorage if present:
let numReviews = Number(window.localStorage.getItem("numReviews-ls")) || 0;

// Increment the number of reviews each time the page is reached:
numReviews++;

// Store the total number of reviews in localStorage:
localStorage.setItem("numReviews-ls", numReviews);

// Get the form element that displays the number of reviews and display the new total:
const display = document.getElementById("num-reviews");
display.textContent = numReviews;