const cityDropdown = document.getElementById("location-selector");
const showWeatherBtn = document.getElementById("get-weather-btn");
const mainTemperature = document.getElementById("main-temperature");
const feelsLike = document.getElementById("feels-like");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const gust = document.getElementById("wind-gust");
const icon = document.getElementById("weather-icon");
const mainWeather = document.getElementById("weather-main");
const location = document.getElementById("location");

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

  location.textContent = `${name}`;
  mainTemperature.textContent = `${main.temp}`;
  feelsLike.textContent = `${main.feels_like}`;
  humidity.textContent = `${main.humidity}`;
  wind.textContent = `${wind.speed}`;
  gust.textContent = `${wind.gust}`;
  icon.src = `${weatherIcon}`;
  mainWeather.textContent = `${weatherMain}`;
};
