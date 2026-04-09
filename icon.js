let topparent = document.getElementById("links");
let icon = document.getElementById("moon");

icon.addEventListener("click", toggleIcon);

function toggleIcon() {
    if (icon.textContent === "🌙") {
        icon.textContent = "☀️";
        document.body.style.backgroundColor = "#111";
        document.body.style.color = "white";
    } 
    else {
        icon.textContent = "🌙";
        document.body.style.backgroundColor = "white";
        document.body.style.color = "black";
    }
}