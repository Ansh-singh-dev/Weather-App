const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const weatherIcon = document.getElementById("weatherIcon");
const weatherText = document.getElementById("weatherText");

searchBtn.addEventListener(`click`, () => {
    const city = cityInput.value;
    const apiKey = "668ccec73e6d6182d4a15b64a6bf28ee";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    cityName.textContent = "";
    temperature.textContent = "";
    weatherIcon.textContent = "";
    weatherText.textContent = "Loading...";

    fetch(url)
    .then(response => response.json())
    .then(data => {
            if (data.cod === "404") {
                alert("City not found");
                return;
            }
            
            cityName.textContent = data.name;
            temperature.textContent = data.main.temp + "°C";
            
            const weatherType = data.weather[0].main;

            let icon = "";
            if (weatherType === "Clear") {
                icon = "☀️";
            } else if (weatherType === "Clouds") {
                icon = "☁️";
            } else if (weatherType === "Rain") {
                icon = "🌧️";
            }
            else if (weatherType === "Haze") {
                icon = "🌫️";
            } else {
                icon = "🌍";
            }

            const body = document.body;

            if (weatherType === "Clear") {
                body.style.background = "linear-gradient(to right, #fceabb, #f8b500)";
            }
            else if (weatherType === "Clouds") {
                body.style.background = "Linear-gradient(to right, #bdc3c7, #2c3e50)";
            }
            else if (weatherType === "Rain") {
                body.style.background = "linear-gradient(to right, #4b6cb7, #182848)";
            }
            else if (weatherType === "Haze") {
                body.style.background = "linear-gradient(to right, #757f9a, #d7dde8)";
            }
            else {
                body.style.background = "#e0e0e0"
            }


            weatherIcon.textContent = icon;
            weatherText.textContent = weatherType;
        });
});
