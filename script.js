document.addEventListener("DOMContentLoaded", function() {

    const toggleButton = document.getElementById("darkToggle");

    // 🔥 Check opgeslagen mode bij het laden
    const savedMode = localStorage.getItem("theme");

    if (savedMode === "light") {
        document.body.classList.add("light");
        toggleButton.innerText = "🌙 Dark Mode";
    }

    toggleButton.addEventListener("click", function() {

        // fade animatie
        document.body.classList.add("fade");

        setTimeout(() => {
            document.body.classList.remove("fade");
        }, 400);

        // toggle light mode
        document.body.classList.toggle("light");

        // 🔥 opslaan in browser
        if (document.body.classList.contains("light")) {
            localStorage.setItem("theme", "light");
            toggleButton.innerText = "🌙 Dark Mode";
        } else {
            localStorage.setItem("theme", "dark");
            toggleButton.innerText = "☀️ Light Mode";
        }
    });

});
function animateCounters() {
    const counters = document.querySelectorAll(".count");

    counters.forEach(counter => {
        counter.innerText = "0";

        const updateCounter = () => {
            const target = +counter.getAttribute("data-target");
            const current = +counter.innerText;

            const increment = target / 100;

            if (current < target) {
                counter.innerText = Math.ceil(current + increment);
                setTimeout(updateCounter, 20);
            } else {
                counter.innerText = target;
            }
        };

        updateCounter();
    });
}

animateCounters();
const likeButtons = document.querySelectorAll(".like-btn");

likeButtons.forEach(button => {
    let countSpan = button.querySelector(".like-count");
    let liked = false;

    button.addEventListener("click", () => {

        let count = parseInt(countSpan.innerText);

        if (!liked) {
            count++;
            button.style.color = "#ff4d6d";
            liked = true;
        } else {
            count--;
            button.style.color = "white";
            liked = false;
        }

        countSpan.innerText = count;
    });
});
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.querySelector(".nav-links");

// open/dicht menu
menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

// ✨ menu sluiten als je op een link klikt
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});
const API_KEY = "AIzaSyAwnlDJGHEATt7RcH-iSAu1YkaM7sA1CBA";
const CHANNEL_ID = "UCwJdwy2xHGtvwnxTXkeCc9w";

fetch(`https://www.googleapis.com/youtube/v3/search?AIzaSyDEzhfiwuz_igKe-pJeDw4yrm96zYDsMHw&channelId=${CHANNEL_ID}&part=snippet,id&order=date&maxResults=1`)
.then(res => res.json())
.then(data => {

    const videoId = data.items[0].id.videoId;

    const iframe = document.createElement("iframe");
    iframe.src = `https://www.youtube.com/embed/${videoId}`;
    iframe.width = "100%";
    iframe.height = "450";
    iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
    iframe.allowFullscreen = true;

    document.querySelector(".video-container").innerHTML = "";
    document.querySelector(".video-container").appendChild(iframe);

})
.catch(err => console.log("YouTube API fout:", err));