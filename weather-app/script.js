const cityDropdown = document.getElementById("location-selector");
const showWeatherBtn = document.getElementById("get-weather-btn");
const mainTemperature = document.getElementById("main-temperature");
const feelsLike = document.getElementById("feels-like");
const humidity = document.getElementById("humidity");
const windSpeed = document.getElementById("wind");
const gust = document.getElementById("wind-gust");
const icon = document.getElementById("weather-icon");
const mainWeather = document.getElementById("weather-main");
const locationCity = document.getElementById("location");
const results = document.getElementById("results");
const header = document.querySelector(".header");

async function getWeather(city) {
  try {
    const res = await fetch(
      `https://weather-proxy.freecodecamp.rocks/api/city/${city}`,
    );
    const data = await res.json();
    return data;
  } catch (error) {
    console.log(error);
  }
}

async function showWeather(city) {
  const data = await getWeather(city);

  if (!data) {
    alert("Something went wrong, please try again later");
    return;
  }
  console.log(data);
  renderWeather(data);
}

showWeatherBtn.addEventListener("click", () => {
  const selectedCity = cityDropdown.value;
  if (selectedCity) {
    showWeather(selectedCity);
  }
});

const renderWeather = (data) => {
  const { weather, main, wind, name } = data;
  const weatherMain = weather[0].main;
  const weatherIcon = weather[0].icon;

  locationCity.textContent = `${name ?? "N/A"}`;
  mainTemperature.textContent = `${Math.round(main.temp)}°C`;
  feelsLike.textContent = `Feels like ${main.feels_like ?? "N/A"}°C`;
  humidity.textContent = `Humidity: ${main.humidity ?? "N/A"}%`;
  windSpeed.textContent = `Wind: ${wind.speed ?? "N/A"} m/s`;
  gust.textContent = `Gust: ${wind.gust ?? "N/A"} m/s`;
  icon.src = `${weatherIcon}`;
  icon.alt = weatherMain;
  mainWeather.textContent = `${weatherMain ?? "N/A"}`;
  header.classList.remove("hidden");
  results.classList.remove("hidden");
};
