
function getWeatherIcon(code, isDay) {
  if (code === 0) return isDay ? "☀️" : "🌙";
  if ([1, 2].includes(code)) return "🌤️";
  if (code === 3) return "☁️";
  if ([45, 48].includes(code)) return "🌫️";
  if ([51, 53, 55, 61, 63, 65].includes(code)) return "🌧️";
  if ([71, 73, 75, 85, 86].includes(code)) return "❄️";
  if ([95, 96, 99].includes(code)) return "⛈️";
  return "🌦️";
}


function toggleTheme() {
  document.body.classList.toggle("dark");
  document.body.classList.toggle("light");
}

async function getWeather() {
  const city = document.getElementById("city").value.trim();

  if (!city) {
    alert("Please enter a city name");
    return;
  }

  try {
    const geoRes = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&country=IN`
    );
    const geoData = await geoRes.json();

    if (!geoData.results || geoData.results.length === 0) {
      alert("City not found");
      return;
    }

    const { latitude, longitude, name } = geoData.results[0];
    fetchWeather(latitude, longitude, name);

  } catch (err) {
    alert("Error fetching city location");
  }
}

function getLocation() {
  if (!navigator.geolocation) {
    alert("Geolocation not supported");
    return;
  }

  navigator.geolocation.getCurrentPosition(
    position => {
      fetchWeather(
        position.coords.latitude,
        position.coords.longitude,
        "Your Location"
      );
    },
    () => alert("Location permission denied")
  );
}

async function fetchWeather(lat, lon, locationName) {
  try {
    const url =
      `https://api.open-meteo.com/v1/forecast` +
      `?latitude=${lat}` +
      `&longitude=${lon}` +
      `&current_weather=true` +
      `&hourly=relativehumidity_2m,apparent_temperature` +
      `&daily=temperature_2m_max,weathercode` +
      `&timezone=auto`;

    const res = await fetch(url);
    const data = await res.json();

    const hour = new Date().getHours();

    /* CURRENT WEATHER */
    document.getElementById("location").innerText = locationName;
    document.getElementById("temperature").innerText =
      data.current_weather.temperature + "";

    document.getElementById("feels").innerText =
      data.hourly.apparent_temperature[hour] + "°C";

    document.getElementById("humidity").innerText =
      data.hourly.relativehumidity_2m[hour] + "%";

    document.getElementById("wind").innerText =
      data.current_weather.windspeed + " km/h";

    document.getElementById("condition").innerText =
      getWeatherIcon(
        data.current_weather.weathercode,
        data.current_weather.is_day
      ) + (data.current_weather.is_day ? " Day" : " Night");

    document.getElementById("weatherCard").classList.remove("hidden");

    /* 5 DAY FORECAST */
    const forecast = document.getElementById("forecast");
    forecast.innerHTML = "";

    for (let i = 0; i < 5; i++) {
      forecast.innerHTML += `
        <div class="day">
          <p>${data.daily.time[i]}</p>
          <div style="font-size: 1.6rem;">
            ${getWeatherIcon(data.daily.weathercode[i], true)}
          </div>
          <p>${data.daily.temperature_2m_max[i]}°C</p>
        </div>
      `;
    }

    forecast.classList.remove("hidden");

  } catch (error) {
    console.error(error);
    alert("Unable to fetch weather data");
  }
}
