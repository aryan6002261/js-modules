const searchForm = document.getElementById("searchForm");
const cityInput = document.getElementById("cityInput");
const statusText = document.getElementById("status");

const cityName = document.getElementById("cityName");
const weatherDescription = document.getElementById("weatherDescription");
const temperature = document.getElementById("temperature");
const weatherIcon = document.getElementById("weatherIcon");

const feelsLike = document.getElementById("feelsLike");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");

const forecastContainer = document.getElementById("forecast");


// Search event
searchForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const city = cityInput.value.trim();

    if (!city) {
        showError("Please enter a city name.");
        return;
    }

    try {
        showLoading();

        // 1. Find city coordinates
        const location = await getCoordinates(city);

        // 2. Get weather using coordinates
        const weather = await getWeather(
            location.latitude,
            location.longitude
        );

        // 3. Display the result
        displayWeather(location, weather);

        statusText.textContent = "";

    } catch (error) {
        showError(error.message);
    }
});


// Get latitude and longitude from city name
async function getCoordinates(city) {

    const url =
        `https://geocoding-api.open-meteo.com/v1/search?` +
        `name=${encodeURIComponent(city)}` +
        `&count=1&language=en&format=json`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Unable to find the city.");
    }

    const data = await response.json();

    if (!data.results || data.results.length === 0) {
        throw new Error("City not found.");
    }

    return data.results[0];
}


// Get weather data
async function getWeather(latitude, longitude) {

    const url =
        `https://api.open-meteo.com/v1/forecast?` +
        `latitude=${latitude}` +
        `&longitude=${longitude}` +
        `&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m,weather_code` +
        `&daily=weather_code,temperature_2m_max` +
        `&timezone=auto`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Unable to retrieve weather data.");
    }

    return await response.json();
}


// Display weather
function displayWeather(location, weather) {

    const current = weather.current;

    cityName.textContent = location.name;

    temperature.textContent =
        `${Math.round(current.temperature_2m)}°C`;

    feelsLike.textContent =
        Math.round(current.apparent_temperature);

    humidity.textContent =
        current.relative_humidity_2m;

    wind.textContent =
        Math.round(current.wind_speed_10m);

    weatherIcon.textContent =
        getWeatherIcon(current.weather_code);

    weatherDescription.textContent =
        getWeatherDescription(current.weather_code);

    displayForecast(weather.daily);
}


// Display 5-day forecast
function displayForecast(daily) {

    forecastContainer.innerHTML = "";

    for (let i = 0; i < 5; i++) {

        const date = new Date(daily.time[i]);

        const day = date.toLocaleDateString("en-US", {
            weekday: "short"
        });

        const card = document.createElement("div");

        card.className = "forecast-card";

        card.innerHTML = `
            <div class="day">${day}</div>

            <div class="icon">
                ${getWeatherIcon(daily.weather_code[i])}
            </div>

            <div class="temp">
                ${Math.round(daily.temperature_2m_max[i])}°C
            </div>
        `;

        forecastContainer.appendChild(card);
    }
}


// Weather icons
function getWeatherIcon(code) {

    if (code === 0) return "☀️";
    if (code <= 3) return "🌤️";
    if (code <= 48) return "🌫️";
    if (code <= 67) return "🌧️";
    if (code <= 77) return "❄️";
    if (code <= 82) return "🌦️";
    if (code <= 99) return "⛈️";

    return "🌡️";
}


// Weather description
function getWeatherDescription(code) {

    if (code === 0) return "Clear sky";
    if (code <= 3) return "Partly cloudy";
    if (code <= 48) return "Foggy";
    if (code <= 67) return "Rainy";
    if (code <= 77) return "Snowy";
    if (code <= 82) return "Rain showers";
    if (code <= 99) return "Thunderstorm";

    return "Unknown";
}


// Loading message
function showLoading() {
    statusText.textContent = "Loading weather...";
    statusText.style.color = "#1976d2";
}


// Error message
function showError(message) {
    statusText.textContent = message;
    statusText.style.color = "#d32f2f";
}