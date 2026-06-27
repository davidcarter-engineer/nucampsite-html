// js/scripts.js
document.addEventListener('DOMContentLoaded', () => {

  /* ===============================
     CAROUSEL PLAY / PAUSE TOGGLE
  =============================== */
  try {
    const carousel = new bootstrap.Carousel('#homeCarousel', {
      interval: 5000,
      pause: false
    });

    const btn = document.getElementById('carouselButton');
    const icon = document.getElementById('faButton');

    if (btn && icon) {
      
      if (!icon.classList.contains('fa-pause')) {
        icon.classList.add('fa-pause');
      }

      btn.addEventListener('click', () => {
        if (icon.classList.contains('fa-pause')) {
          icon.classList.replace('fa-pause', 'fa-play');
          carousel.pause();
        } else {
          icon.classList.replace('fa-play', 'fa-pause');
          carousel.cycle();
        }
      });
    }
  } catch (e) {
    console.warn('Carousel init failed:', e);
  }


  /* ===============================
     WEATHER FETCH
  =============================== */
  async function fetchWeather() {

    const apiKey = 'c6aba8d8055f9b8765305f79761ca3d0'; //Used api key, kept getting errors when using .env

    const city = 'Phoenix,US';
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=imperial`;
    //const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`; For the Bonus, this would change the units to celsius

    const iconContainer = document.getElementById('weather-icon');
    const tempEl = document.getElementById('weather-temp');
    const descEl = document.getElementById('weather-description');
    const weatherBox = document.getElementById('weather');

    try {
      const response = await fetch(url);

      if (!response.ok) {
        console.error('Weather fetch failed:', response.status);
        if (descEl) descEl.textContent = 'Weather unavailable';
        return;
      }

      const data = await response.json();
      console.log('Weather data:', data);

      const iconCode = data.weather[0].icon;
      const temp = Math.round(data.main.temp);
      const description = data.weather[0].description;

    //   const humidity = data.main.humidity; This is for the Bonus.
    //   const windSpeed = data.wind.speed;   This is for the Bonus.

      // insert weather icon
      if (iconContainer) {
        iconContainer.innerHTML = `
          <img src="https://openweathermap.org/img/w/${iconCode}.png" 
               alt="${description}" width="28" height="28">
        `;
      }

      // temperature + description
      if (tempEl) tempEl.textContent = `${temp}\u00B0F`;
      //if (tempEl) tempEl.textContent = `${temp}\u00B0C`; For the Bonus, this would change the display
      if (descEl) descEl.textContent = description;

      if (weatherBox) weatherBox.classList.remove('d-none');

    } catch (error) {
      console.error('Weather fetch error:', error);
      if (descEl) descEl.textContent = 'Weather error';

      //if (descEl) {
  descEl.textContent = `${description} | Humidity: ${humidity}% | Wind: ${windSpeed} mph`;

//   if (descEl) {
//   descEl.textContent = `${description} | Humidity: ${humidity}% | Wind: ${windSpeed} mph`;  For Bonus if lines 69 and 70 were implemented.
// }

    }
  }

  fetchWeather();

});