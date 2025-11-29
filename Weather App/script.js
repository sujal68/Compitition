// STEP 1: Select city input
const cityInput = document.getElementById("city-input");

// STEP 2: Select search button
const searchBtn = document.getElementById("search-btn");

// STEP 3: Select weather result & child elements
const weatherBox = document.getElementById("weather-result");
const cityName = document.getElementById("city-name");
const temp = document.getElementById("temp");
const windspeed = document.getElementById("windspeed");

// STEP 4: Select toast container
const toastContainer = document.getElementById("toast-container");


// STEP 5: Toast Function
function showToast(message, type = "info") {
    const toast = document.createElement("div");
    toast.classList.add("toast", type);
    toast.textContent = message;

    toastContainer.appendChild(toast);

    // Auto hide
    setTimeout(() => {
        toast.style.opacity = "0";

        setTimeout(() => {
            toast.remove();
        }, 500);
    }, 2500);
}


// STEP 6: Get Location API (Open-Meteo Geocoding)
async function getLocation(city) {
    try {
        const url = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`;
        const res = await fetch(url);

        if (!res.ok) return null;

        const data = await res.json();

        if (!data.results || data.results.length === 0) {
            return null;
        }

        return data.results[0]; // name, country, latitude, longitude

    } catch (error) {
        return null;
    }
}


// STEP 7: Get Weather API (Open-Meteo Current Weather)
async function getWeather(lat, lon) {
    try {
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`;
        const res = await fetch(url);

        if (!res.ok) return null;

        const data = await res.json();
        return data.current_weather; // temperature, windspeed

    } catch (error) {
        return null;
    }
}


// STEP 8: Button Click → Full Workflow
searchBtn.addEventListener("click", async () => {
    const city = cityInput.value.trim();

    // 1. Empty input
    if (!city) {
        showToast("Enter a city!", "error");
        weatherBox.classList.add("hidden");
        return;
    }

    // 2. Info toast
    showToast("Fetching weather...", "info");

    // 3. Get location
    const location = await getLocation(city);

    if (!location) {
        showToast("City not found!", "error");
        weatherBox.classList.add("hidden");
        return;
    }

    // 4. Get weather
    const weather = await getWeather(location.latitude, location.longitude);

    if (!weather) {
        showToast("Error fetching weather!", "error");
        weatherBox.classList.add("hidden");
        return;
    }

    // 5. Update UI
    cityName.textContent = `${location.name}, ${location.country}`;
    temp.textContent = `Temperature: ${weather.temperature}°C`;
    windspeed.textContent = `Windspeed: ${weather.windspeed} km/h`;

    // 6. Show card
    weatherBox.classList.remove("hidden");

    // 7. Success toast
    showToast("Weather loaded successfully!", "success");
});
