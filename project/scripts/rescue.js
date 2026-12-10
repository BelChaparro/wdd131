// Get assessment data from localStorage to highlight relevant information from the page:
const storedAssessment = JSON.parse(localStorage.getItem("conditionAssessment"));
const behaviorSections = {
    "behavior-opt-1": "friendly-animal",
    "behavior-opt-2": "fearful-animal",
    "behavior-opt-3": "fearful-animal",
    "behavior-opt-4": "aggressive-animal",
    "behavior-opt-5": "injured-animal"
}

// Create function to highlight areas of interest depending on stored behavior:
function highlightBehavior() {
    if (!storedAssessment || !storedAssessment.behavior) return;

    storedAssessment.behavior.forEach(behavior => {
        const sectionId = behaviorSections[behavior];

        if (sectionId) {
            const section = document.getElementById(sectionId);

            section.insertAdjacentHTML("afterbegin", `<p class="recommended"> Recommended</p>`);
        }
    });
}

// Call highlighBehavior function:
highlightBehavior();


// Get rescue-items element from document:
const itemsList = document.querySelector("#items-list");

// Get user species selection:
const species = document.querySelector("#animal-type");

// Create a list of essential elements for rescue depending on species:
const basicElements = [
    // General items
    { id: 1, species: "any", name: "Disposable nitrile gloves" },
    { id: 2, species: "any", name: "Clean towels / blanket" },
    { id: 3, species: "any", name: "Flashlight" },
    { id: 4, species: "any", name: "Phone" },
    { id: 5, species: "any", name: "Waste bags" },
    { id: 6, species: "any", name: "Sterile gauze" },
    { id: 7, species: "any", name: "Sterile saline solution" },
    { id: 8, species: "any", name: "Medical tape" },
    { id: 9, species: "any", name: "Clean water" },
    { id: 10, species: "any", name: "Water bowl" },

    // Dog specific items
    { id: 11, species: "dog", name: "Leash or rope" },
    { id: 12, species: "dog", name: "Adjustable harness" },
    { id: 13, species: "dog", name: "Adjustable collar" },
    { id: 14, species: "dog", name: "Suitable transport crate" },
    { id: 15, species: "dog", name: "Dog food / treats" },

    // Cat specific items 
    { id: 16, species: "cat", name: "Rigid cat carrier" },
    { id: 17, species: "cat", name: "Gardening gloves" },
    { id: 18, species: "cat", name: "Net"},
    { id: 19, species: "cat", name: "Cat food"},

    // Other animals
    { id: 20, species: "other", name: "Suitable ventilated cardboard box" },
    { id: 21, species: "other", name: "Clean absorbent paper" },
]

// Add eventListener to select input to call the populateItemsList function:
species.addEventListener("change", populateItemsList);

// Create a function that lists the rescue items needed depending on user species selection:
function populateItemsList() {

    const selectedSpecies = species.value;
    itemsList.innerHTML = ""; // Clean previous list.

    // Create a new array of filtered items:
    const filteredItems = basicElements.filter(item => item.species == "any" || item.species === selectedSpecies)
        .sort((a, b) => a.name.localeCompare(b.name));

    // Create chackbox list with filtered items:
    filteredItems.forEach(item => {
        const marker = item.species === "any" ? "" : `<span class="marker">*</span>`;

        itemsList.innerHTML +=
            `<label>
            <input type="checkbox" id="${item.id}" name="items-list" value="${item.name}">${marker} ${item.name}
        </label>`;
    });

    // Change icon in next section depending on user selection of species:
    const rescueImg = document.querySelector("#animal-type-svg");
    rescueImg.src = "";
    rescueImg.alt = "";

    if (selectedSpecies == "other") {
        rescueImg.src = `images/bird.svg`;
        rescueImg.alt = "Bird Icon";
    } else if (selectedSpecies == "cat") {
        rescueImg.src = `images/cat.svg`;
        rescueImg.alt = "Cat Icon";
    } else {
        rescueImg.src = `images/dog.svg`;
        rescueImg.alt = "Dog Icon";
    }
}

// Rescue form //

// Add eventListener tu submit button:
const downloadRecord = document.querySelector(".rescue-form");
downloadRecord.addEventListener("submit", (event) => {
    event.preventDefault();
    if (downloadRecord.checkValidity()) {
        downloadRescueRecord();
    } else {
        downloadRecord.reportValidity();
    }
});

// Create function to download the record of rescue:
function downloadRescueRecord() {
    const record = {
        date: document.querySelector("#date").value,
        place: document.querySelector("#place").value,
        species: document.querySelector("#species").value,
        health: document.querySelector("#health-state").value,
        description: document.querySelector("#rescue-desc").value,
        vet: document.querySelector('input[name="care"]:checked')?.value,
        info: document.querySelector("#additional-info").value
    }

    const recordContent = `
    RESCUE RECORD - Date: ${record.date}
    
    Location: ${record.place}
    Species: ${record.species}
    Health State: ${record.health}
    Animal Description: ${record.description}
    Veterinary Care: ${record.vet}
    Additional Information: ${record.info}`;

    const file = new Blob([recordContent], {
        type: "text/plain;charset-utf-8"
    });

    const url = URL.createObjectURL(file);
    const link = document.createElement("a");

    link.href = url;
    link.download = "rescue-record.txt";
    link.click();
    link.remove();

    setTimeout(() => URL.revokeObjectURL(url), 1000);
}