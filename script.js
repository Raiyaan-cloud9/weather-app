const API_KEY = "68d05c93511c02a3e878b8b7514b0638"; // Replace this with your OpenWeather API key
const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const weatherDiv = document.getElementById("weather");

searchBtn.addEventListener("click", getWeather);
cityInput.addEventListener("keydown", (e) => { if (e.key === 'Enter') getWeather(); });

async function getWeather() {
  const city = cityInput.value.trim();
  if (!city) {
    alert("Please enter a city name!");
    return;
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;

  weatherDiv.innerHTML = "Loading...";

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error("City not found!");
    const data = await response.json();

    const icon = data.weather[0].icon;
    const desc = data.weather[0].description;

    weatherDiv.innerHTML = `
      <div class="weather">
        <h3>${data.name}, ${data.sys.country}</h3>
        <img src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="${desc}">
        <p><strong>${Math.round(data.main.temp)}°C</strong></p>
        <p>${desc}</p>
        <p>Humidity: ${data.main.humidity}%</p>
        <p>Wind: ${data.wind.speed} m/s</p>
      </div>
    `;
  } catch (error) {
    weatherDiv.innerHTML = `<p style="color:red">${error.message}</p>`;
  }
}
