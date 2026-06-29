const menuBtn = document.getElementById("menu-btn");
const navMenu = document.getElementById("nav-menu");

if (menuBtn && navMenu) {
    menuBtn.addEventListener("click", () => {
        navMenu.classList.toggle("show");
    });
}

const helloBtn = document.getElementById("helloBtn");

if (helloBtn) {
    helloBtn.addEventListener("click", () => {
        alert("Thanks for visiting my website!");
    });
}

function updateClock() {
    const clock = document.getElementById("clock");
    if (clock) {
        clock.textContent = new Date().toLocaleTimeString();
    }
}

updateClock();
setInterval(updateClock, 1000);

const searchBtn = document.getElementById("searchBtn");

if (searchBtn) {
    searchBtn.addEventListener("click", () => {
        const searchBox = document.getElementById("searchBox");
        if (!searchBox) return;

        const text = searchBox.value.trim().toLowerCase();

        switch (text) {
            case "ai":
                window.location.href = "ai.html";
                break;
            case "cybersecurity":
                window.location.href = "cybersecurity.html";
                break;
            case "programming":
                window.location.href = "programming.html";
                break;
            case "data analytics":
                window.location.href = "data-analytics.html";
                break;
            case "tech news":
                window.location.href = "tech-news.html";
                break;
            default:
                alert("Topic not found!");
        }
    });
}

const text = "Future of Technology Starts Here";
let i = 0;

function typeEffect() {
    const typing = document.getElementById("typing");

    if (typing && i < text.length) {
        typing.textContent += text.charAt(i);
        i++;
        setTimeout(typeEffect, 80);
    }
}

typeEffect();