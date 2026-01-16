const apiKey = "186939fc5f28e09d81618979a1e37d24";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchInput = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");


async function checkWeather(city) {
   const response = await fetch(apiUrl+city+ `&appid=${apiKey}`);

  if (response.status == 404) {
    document.querySelector(".error").style.display = "block";
    document.querySelector(".weather").style.display = "none";
  } else {
    const data = await response.json();

    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C";
    document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
    document.querySelector(".wind").innerHTML = data.wind.speed + " km/h";

    // 🌍 Determine if it is day or night in the searched city
    const sunrise = data.sys.sunrise;
    const sunset = data.sys.sunset;
    const timezoneOffset = data.timezone; // in seconds

    const currentUTC = Math.floor(Date.now() / 1000); // current UTC timestamp in seconds
    const cityLocalTime = currentUTC + timezoneOffset;

    const isDay = cityLocalTime >= sunrise && cityLocalTime < sunset;

    // ☀️🌙 Set weather icons based on both weather condition and day/night
    if (isDay) {
      // DAY Icons
      if (data.weather[0].main == "Clouds") {
         weatherIcon.src="cloud icon.png";
      } else if (data.weather[0].main == "Clear") {
         weatherIcon.src="clear icon.png";
      } else if (data.weather[0].main == "Rain") {
       weatherIcon.src="rain icon.webp";
      } else if (data.weather[0].main == "Drizzle") {
         weatherIcon.src="6142570.png";
      } else if(data.weather[0].main == "Mist" || data.weather[0].main == "Fog"  || data.weather[0].main == "Foggy"){
          weatherIcon.src="mist.png";
      } else if (data.weather[0].main == "Haze" || data.weather[0].main == "Hazy") {
        weatherIcon.src="haze icon.png";
      } else if(data.weather[0].main == "Snow" || data.weather[0].main == "Snowy"){
          weatherIcon.src="snow icon.png";
      } else if(data.weather[0].main == "Sunny"){
          weatherIcon.src="sunny icon.png";
      }else if(data.weather[0].main == "Storm" || data.weather[0].main == "Stormy"){
          weatherIcon.src="storm icon.png";
     } else if(data.weather[0].main == "Hot" || data.weather[0].main == "Warm"){
          weatherIcon.src="hot icon.png";
     }else if(data.weather[0].main == "Chilly" || data.weather[0].main == "Cool" || data.weather[0].main == "Cold"){
          weatherIcon.src="cold icon.png";
     }else {
        weatherIcon.src = "default day.png"; // fallback icon
      }
    } else {
      // NIGHT Icons
      if (data.weather[0].main == "Clouds") {
         weatherIcon.src="cloud icon.png";
      } else if (data.weather[0].main == "Clear") {
        weatherIcon.src = "clear  night icon.webp";
      } else if (data.weather[0].main == "Rain") {
        weatherIcon.src = "rain night icon.png";
      } else if (data.weather[0].main == "Drizzle") {
        weatherIcon.src = "drizzle night icon.png";
      } else if (data.weather[0].main == "Mist" || data.weather[0].main == "Fog"  || data.weather[0].main == "Foggy") {
        weatherIcon.src = "mist.png";
      } else if (data.weather[0].main == "Haze" || data.weather[0].main == "Hazy") {
        weatherIcon.src = "haze nigh icon.png";
      } else if (data.weather[0].main == "Snow" || data.weather[0].main == "Snowy") {
        weatherIcon.src = "snow icon.png";
      } else if(data.weather[0].main == "Storm" || data.weather[0].main == "Stormy"){
          weatherIcon.src="storm icon.png";
      }
      else {
        weatherIcon.src = "default night.png"; // fallback icon
      }
    }

    document.querySelector(".weather").style.display = "block";
    document.querySelector(".error").style.display = "none";
  }
}

searchBtn.addEventListener("click", () => {
  checkWeather(searchInput.value);
});
