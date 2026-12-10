// Get urgency display element
const urgencyCont = document.querySelector(".urgency");

// Add eventListener for changes in input:
const assessmentInputs = document.querySelectorAll('.assess-situation input');
assessmentInputs.forEach(input => input.addEventListener("change", urgencyAssessment));

// Get information from user input and set it on localStorage:
function getAssessmentData() {
    const placeSelection = document.querySelector('input[name="place-radio-group"]:checked')?.id;
    const dangersSelection = [...document.querySelectorAll('input[name="danger-chbx-group"]:checked')].map(danger => danger.id);
    const physicalStateSelection = [...document.querySelectorAll('input[name="state-chbx-group"]:checked')].map(state => state.id);
    const behaviorSelection = [...document.querySelectorAll('input[name="behavior-chbx-group"]:checked')].map(mood => mood.id);

    return {
        place: placeSelection,
        dangers: dangersSelection,
        physicalState: physicalStateSelection,
        behavior: behaviorSelection,
    }
}

// Create a function that calculates the urgency according to user input:
function calculateUrgency(data) {
    const medicalEmergency = [
        "state-opt-1", // Open Wounds / Active bleeding
        "state-opt-2", // Dificulty breathing
        "state-opt-7", // Unconscious
        "state-opt-8", // Seizures / Neurological damage
    ];
    const environmentalEmergency = "danger-opt-1"; // Vehicles or close transit
    

    const medicalPriority = [
        "state-opt-3", // Weakness
        "state-opt-4", // Unable to move
        "state-opt-5", // Has dried blood on fur
    ];
    const environmentalPriority = [
        "danger-opt-2", // Other animals
        "danger-opt-3", // Extreme weather
        "danger-opt-4", // People or dangerous Objects
    ];

    const medicalNormal = "state-opt-6"; // Seems okay
    const environmentalNormal = "danger-opt-5"; // No danger nearby


    // Check user input data against medical signs:
    const emergencyCare = data.physicalState.some(id => medicalEmergency.includes(id)); 
    const priorityCare = data.physicalState.some(id => medicalPriority.includes(id));
    const normalCare = data.physicalState.includes(medicalNormal);

    // Check user input data against location urgency:
    const emergencyRelocation = data.dangers.includes(environmentalEmergency);
    const prioritaryRelocation = data.dangers.some(id => environmentalPriority.includes(id));
    const nonUrgentRelocation = data.dangers.includes(environmentalNormal);
    
    // Display in HTML:
    let medicalData = {
        level: "Pending...",
        message: "Complete assessment to get a recommendation.",
        style: ""
    };

    let environmentalData = {
        level: "Pending...",
        message: "Complete assessment to get a recommendation.",
        style: ""
    }

    if (emergencyCare) {
        medicalData = {
            level: "EMERGENCY",
            message: "Take animal to get veterinary care immediately.",
            style: "emergency-title"
        };
    } else if (priorityCare) {
        medicalData = {
            level: "Priority Assistance",
            message: "Contact a veterinarian or rescuer and arrange prompt help.",
            style: "urgent-title"
        };
    } else if (normalCare) {
        medicalData = {
            level: "No sign of Emergency",
            message: "Catch the animal and bring it to a secure place so you can begin initial care.",
            style: "safe-title"
        };
    }

    if (emergencyRelocation) {
        environmentalData = {
            level: "EMERGENCY",
            message: "The animal is exposed to immediate danger. Arrange safe intervention and contact a rescuer if necessary.",
            style: "emergency-title"
        };
    } else if (prioritaryRelocation) {
        environmentalData = {
            level: "Priority Assistance",
            message: "Arrange prompt assistance to move the animal to a safer location.",
            style: "urgent-title"
        };
    } else if (nonUrgentRelocation) {
        environmentalData = {
            level: "Non-urgent",
            message: "There are no significant environmental dangers. Assess other conditions to decide how promptly to relocate the animal.",
            style: "safe-title"
        };
    }

    return [medicalData, environmentalData];
}

// Create function do display urgency assessment in HTML:
function urgencyAssessment() {
    const data = getAssessmentData();
    const urgency = calculateUrgency(data);

    // Get display element:
    const displayUrgency = document.querySelector(".urgency");
    displayUrgency.innerHTML = ""; // Clear placeholder message

    displayUrgency.innerHTML =
        `<img class="assess-svg" src="images/warning-sign.svg" alt="Triangle Warning Icon" width="30" height="30" loading="lazy">
        <p>
            <strong>Medical urgency:</strong>
            <span class="${urgency[0].style}">${urgency[0].level}</span>. 
            ${urgency[0].message}
        </p>
        <p>
            <strong>Environmental urgency:</strong>
            <span class="${urgency[1].style}">${urgency[1].level}</span>. 
            ${urgency[1].message}
        </p>`;

    // Save assessment in localStorage:
    const assessment = {
        ...data,
        medicalUrgency: urgency[0],
        environmentalUrgency: urgency[1]
    };

    localStorage.setItem("conditionAssessment", JSON.stringify(assessment));
}