const navbar = document.getElementById("navElements");
const links = document.querySelectorAll("nav a")
const circle = document.querySelector(".circle");
const exploreBtn = document.getElementById("explore");

function openSidebar(){
    navbar.classList.add("show");
}

function closeSidebar(){
    navbar.classList.remove("show");
}

links.forEach(link => link.addEventListener("click", () => { 
    closeSidebar()
}));

exploreBtn.addEventListener("mouseover", () => {
    circle.classList.add("circle-active");
});
exploreBtn.addEventListener("mouseout", () => {
    circle.classList.remove("circle-active");
});