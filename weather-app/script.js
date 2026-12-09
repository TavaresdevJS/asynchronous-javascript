async function getWeather(city) {
  try {
    const res = await fetch(
      `https://weather-proxy.freecodecamp.rocks/api/city/${city}`,
    );
    const data = await res.json();
  } catch (error) {
    console.log(error);
  }
}
