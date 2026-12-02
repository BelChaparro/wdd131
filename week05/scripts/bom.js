// Declare 3 variables to hold references to the input, button, and list elements:
const input = document.querySelector("#favchap");
const addChapter = document.querySelector("button");
const chapterList = document.querySelector("#list");

//const books = ["1 Nephi", "2 Nephi", "Jacob", "Enos", "Jarom", "Onmi", "Words of Mormon",
//    "Mosiah", "Alma", "Helaman", "3 Nephi", "4 Nephi", "Mormon", "Moroni"];

let i = 1;

let chaptersArray = getChapterList() || []; // assigns empty array if the function call returns null or undefined.

// Populate the displayed list with the chapters stored in localStorage when the page loads:
chaptersArray.forEach( (chapter) => {
    displayList(chapter);
});

// Create a 'click' evento listener for the Add Chapter button with addEventListener:
addChapter.addEventListener('click', () => {
    // Check input to see if it is not blank:
    if (input.value.trim() != "" && i < 11) {
        displayList(input.value); // Call the displayList function to add the input value to the list
        chaptersArray.push(input.value); // Add the input value to the chaptersArray
        setChapterList(chaptersArray); // Call the setChapterList function to save the chaptersArray to localStorage
        input.value = ""; // Clear the input field
        input.focus(); // Set focus back to the input field
        i++;
    
    } else if (i >= 11) {
        window.alert("You've reached the top 10! Delete elements to continue adding to the list.");
    } else {
        input.focus();
        window.alert("The field is empty! Enter a Book and Chapter to add to the list!");
    }
});

// Define the displayList function to create and display a new list item in the chapterList:
function displayList(item) {
    // Create a 'li' element that will hold each entry's chapter title:
    const newChapter = document.createElement("li");

    // Create a delete button:
    const deleteButton = document.createElement("button");

    // Populate de 'li' element variable's textContent or innterHTML with the input value:
    newChapter.textContent = item;

    // Set the delete button's textContent to X:
    deleteButton.textContent = '❌';
    deleteButton.classList.add('delete'); // Add a class to the delete button for styling

    // Append the newChapter to the chapterList:
    chapterList.appendChild(newChapter);

    // Add event listener to delete button:
    deleteButton.addEventListener('click', () => {
        chapterList.removeChild(newChapter);
        deleteChapter(newChapter.textContent); // Call the deleteChapter function to remove the item from the chaptersArray and update localStorage
        input.focus();
        i--;
    });
    // Improve accessibility for screen readers by adding a label to the delete button:
    deleteButton.ariaLabel = `Remove ${item}`;
    
    // Append the delete button to the 'li' element:
    newChapter.append(deleteButton);

    // Append the 'li' element variable to the 'ul' in your HTML:
    chapterList.appendChild(newChapter);

    // Clear user input field:
    item = "";
    input.focus();
}

// Define setChapterList to save the chaptersArray to localStorage as a JSON string:
function setChapterList(chaptersArray) {
    // Save the chaptersArray to localStorage as a JSON string:
    localStorage.setItem("myfavBOMList", JSON.stringify(chaptersArray));
}

// Define getChapterList to retrieve the chaptersArray from localStorage and parse it back into an array:
function getChapterList() {
    // Retrieve the chaptersArray from localStorage and parse it back into an array:
    return JSON.parse(localStorage.getItem("myfavBOMList"));
}

// Define deteleChapter to remove an item from the chaptersArray and update localStorage:
function deleteChapter(chapter) {
    // Get rid of the delete button's ❌ from the chapter string:
    chapter = chapter.slice(0, chapter.length - 1); // Removes last character from the string (❌)
    
    // Redefine chaptersArray to be a new array that filters out the chapter to be deleted:
    chaptersArray = chaptersArray.filter((item) => item !== chapter);

    // Call setChapterList to update the localStorage item:
    setChapterList(chaptersArray);
}

// Ideas to increase the app's usability:
// Validate input to only accept BoM books,
// Prevent input duplicates
// Better UI feedback - Show warnings/confirmations
// Improbe accessibility - Ensure the app is usable with screen readers and keyboard navigation
// Format input - Standardize the format of the input for consistency