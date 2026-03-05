const API_KEY = "bwNqP402K6R8iy4HP3T4wPQbxK3u4DvwEglBo7rn";
const BASE_URL = "https://api.nasa.gov/planetary/apod";

document.addEventListener("DOMContentLoaded", () => {
    getCurrentImageOfTheDay();
    addSearchToHistory();

    document.getElementById("search-form")
        .addEventListener("submit", function (e) {
            e.preventDefault();
            getImageOfTheDay();
        });
});


// ===============================
// Get Current Image (Runs on load)
// ===============================
async function getCurrentImageOfTheDay() {
    const currentDate = new Date().toISOString().split("T")[0];

    try {
        const response = await fetch(`${BASE_URL}?api_key=${API_KEY}&date=${currentDate}`);
        if (!response.ok) throw new Error("Failed to fetch data");

        const data = await response.json();
        displayImage(data);

    } catch (error) {
        displayError(error.message);
    }
}


// ===============================
// Get Image of Selected Date
// ===============================
async function getImageOfTheDay() {
    const date = document.getElementById("search-input").value;

    if (!date) return;

    try {
        const response = await fetch(`${BASE_URL}?api_key=${API_KEY}&date=${date}`);
        if (!response.ok) throw new Error("Failed to fetch data");

        const data = await response.json();
        displayImage(data);

        saveSearch(date);
        addSearchToHistory();

    } catch (error) {
        displayError(error.message);
    }
}


// ===============================
// Display Image in UI
// ===============================
function displayImage(data) {
    const container = document.getElementById("current-image-container");

    container.innerHTML = `
        <h2>${data.title}</h2>
        ${data.media_type === "image"
            ? `<img src="${data.url}" alt="${data.title}">`
            : `<iframe src="${data.url}" frameborder="0" allowfullscreen></iframe>`
        }
        <p>${data.explanation}</p>
        <p><strong>Date:</strong> ${data.date}</p>
    `;
}


// ===============================
// Display Error
// ===============================
function displayError(message) {
    const container = document.getElementById("current-image-container");
    container.innerHTML = `<p style="color:red;">Error: ${message}</p>`;
}


// ===============================
// Save Search to Local Storage
// ===============================
function saveSearch(date) {
    let searches = JSON.parse(localStorage.getItem("searches")) || [];

    if (!searches.includes(date)) {
        searches.push(date);
        localStorage.setItem("searches", JSON.stringify(searches));
    }
}


// ===============================
// Add Search History to UI
// ===============================
function addSearchToHistory() {
    const historyList = document.getElementById("search-history");
    historyList.innerHTML = "";

    let searches = JSON.parse(localStorage.getItem("searches")) || [];

    searches.forEach(date => {
        const li = document.createElement("li");
        li.textContent = date;

        li.addEventListener("click", async () => {
            try {
                const response = await fetch(`${BASE_URL}?api_key=${API_KEY}&date=${date}`);
                if (!response.ok) throw new Error("Failed to fetch data");

                const data = await response.json();
                displayImage(data);

            } catch (error) {
                displayError(error.message);
            }
        });

        historyList.appendChild(li);
    });
}