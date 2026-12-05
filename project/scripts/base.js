// Set Date object and set date on footer:
const today = new Date();
document.getElementById("current-year").textContent = today.getFullYear();
document.getElementById("last-modified").textContent = document.lastModified;


// Get menu and navigation elements and add toggle class:
const menuButton = document.querySelector("#menu");
const navigation = document.querySelector(".navigation");

menuButton.addEventListener("click", () => {
    navigation.classList.toggle("open");
    menuButton.classList.toggle("open");
});

// Change active class on any clicked links:
navigation.addEventListener("click", (event) => {
    const activeLink = event.target.closest("a");
    if (!activeLink || !navigation.contains(activeLink)) return;

    navigation.querySelector(".active")?.classList.remove("active");
    activeLink.classList.add("active");
})